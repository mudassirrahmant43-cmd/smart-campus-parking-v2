const { ParkingSlot, ParkingZone, Reservation, User, sequelize } = require('../models');
const logger = require('../config/logger');
const { getIO } = require('../socket/socketServer');

exports.getAllSlots = async (req, res) => {
  try {
    const slots = await ParkingSlot.findAll({
      include: [{ model: ParkingZone, as: 'zone' }]
    });
    res.json({ success: true, data: slots });
  } catch (error) {
    logger.error('Error fetching slots:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
};

exports.getZones = async (req, res) => {
  try {
    const zones = await ParkingZone.findAll();
    res.json({ success: true, data: zones });
  } catch (error) {
    logger.error('Error fetching zones:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
};

exports.bookSlot = async (req, res) => {
  const { slotId } = req.body;
  const userId = req.user.id;

  const t = await sequelize.transaction();

  try {
    const slot = await ParkingSlot.findByPk(slotId, {
      include: [{ model: ParkingZone, as: 'zone' }],
      transaction: t
    });

    if (!slot) {
      await t.rollback();
      return res.status(404).json({ success: false, error: 'Slot not found' });
    }

    if (slot.status !== 'available') {
      await t.rollback();
      return res.status(400).json({ success: false, error: 'Slot is already occupied or reserved' });
    }

    // --- Intelligent Zone Allocation Logic ---
    const user = await User.findByPk(userId);
    const userRole = user.role.toUpperCase();
    const zoneType = slot.zone.zoneType;

    // Rule: Faculty Zone strictly for Faculty/Admin
    if (zoneType === 'FACULTY' && userRole !== 'FACULTY' && userRole !== 'ADMIN') {
      await t.rollback();
      return res.status(403).json({ success: false, error: 'Unauthorized: Faculty Premium Zone is strictly reserved for faculty members.' });
    }

    // Rule: Staff Zone for Staff/Faculty/Admin
    if (zoneType === 'STAFF' && !['STAFF', 'FACULTY', 'ADMIN'].includes(userRole)) {
      await t.rollback();
      return res.status(403).json({ success: false, error: 'Unauthorized: Staff Zone is restricted to university employees.' });
    }

    // Rule: Service Zone strictly for Service vehicles (Buses)
    if (zoneType === 'SERVICE' && userRole !== 'ADMIN' && userRole !== 'SECURITY') {
      await t.rollback();
      return res.status(403).json({ success: false, error: 'Unauthorized: Service Zone is for university transport only.' });
    }

    // Rule: Student Zone for Everyone (as fallback) but primarily Students
    if (zoneType === 'STUDENT' && userRole === 'SERVICE') {
       await t.rollback();
       return res.status(403).json({ success: false, error: 'Buses are not allowed in Student Hub.' });
    }

    // Check Capacity
    if (slot.zone.currentOccupancy >= slot.zone.capacity) {
      await t.rollback();
      return res.status(400).json({ success: false, error: `Zone ${slot.zone.zoneName} is currently full.` });
    }

    // Create Reservation
    const reservation = await Reservation.create({
      userId,
      slotId,
      startTime: new Date(),
      status: 'active',
      QRCode: `QR-PK-${userId}-${slotId}-${Date.now()}`
    }, { transaction: t });

    // Update Slot
    await slot.update({ status: 'reserved' }, { transaction: t });

    // Update Zone Occupancy
    await slot.zone.increment('currentOccupancy', { by: 1, transaction: t });

    await t.commit();

    // Broadcast update
    const io = getIO();
    io.emit('slot_update', { slotId, status: 'reserved' });
    io.emit('zone_update', { zoneId: slot.zoneId, currentOccupancy: slot.zone.currentOccupancy + 1 });

    res.json({ success: true, message: 'Reservation successful', data: reservation });
  } catch (error) {
    await t.rollback();
    logger.error('Error booking slot:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
};
