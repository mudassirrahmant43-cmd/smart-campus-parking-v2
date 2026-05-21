const cron = require('node-cron');
const { ParkingSlot, ParkingZone, Infrastructure, SecurityLog } = require('../models');
const { getIO } = require('../socket/socketServer');
const logger = require('../config/logger');

const startSimulation = () => {
  // 1. Parking Churn Simulation (Every 30 seconds)
  cron.schedule('*/30 * * * * *', async () => {
    try {
      const slots = await ParkingSlot.findAll();
      const randomSlot = slots[Math.floor(Math.random() * slots.length)];
      
      if (randomSlot.status === 'reserved') return; // Don't churn reserved slots

      const newStatus = randomSlot.status === 'available' ? 'occupied' : 'available';
      
      await randomSlot.update({ status: newStatus });
      
      // Update Zone Occupancy
      const zone = await ParkingZone.findByPk(randomSlot.zoneId);
      if (zone) {
        if (newStatus === 'occupied') {
          await zone.increment('currentOccupancy', { by: 1 });
        } else {
          await zone.decrement('currentOccupancy', { by: 1 });
        }
        
        const io = getIO();
        io.emit('slot_update', { slotId: randomSlot.id, status: newStatus });
        io.emit('zone_update', { zoneId: zone.id, currentOccupancy: zone.currentOccupancy });
      }
      
    } catch (error) {
      logger.error('Parking simulation error:', error);
    }
  });

  // 2. Power Grid Fluctuation Simulation (Every 2 minutes)
  cron.schedule('*/2 * * * *', async () => {
    try {
      const mainGrid = await Infrastructure.findOne({ where: { systemType: 'Main Server' } });
      const io = getIO();

      if (Math.random() > 0.8) { // 20% chance of failure
        await mainGrid.update({ status: 'offline', voltage: 0 });
        await Infrastructure.update({ status: 'active', backupStatus: 'Battery 85%' }, { where: { systemType: 'UPS' } });
        
        io.emit('infrastructure_alert', { 
          type: 'power_outage', 
          message: 'Main power grid failure detected. UPS engaged.',
          timestamp: new Date()
        });
        
        logger.warn('Simulated Power Outage triggered.');

        // Auto-restore after 1 minute
        setTimeout(async () => {
          await mainGrid.update({ status: 'active', voltage: 220 });
          await Infrastructure.update({ status: 'standby', backupStatus: '100%' }, { where: { systemType: 'UPS' } });
          io.emit('infrastructure_alert', { type: 'power_restored', message: 'Main power grid restored.' });
        }, 60000);
      }
    } catch (error) {
      logger.error('Infrastructure simulation error:', error);
    }
  });

  // 3. Illegal Parking Simulation (Security Incident)
  cron.schedule('*/5 * * * *', async () => {
    try {
      if (Math.random() > 0.7) {
        const incident = {
          type: 'UNAUTHORIZED_ZONE_ENTRY',
          severity: 'HIGH',
          location: 'Faculty Premium Zone',
          description: 'Non-faculty vehicle ID STU-2045 detected entering Faculty Zone.',
          timestamp: new Date()
        };
        
        await SecurityLog.create(incident);
        const io = getIO();
        io.emit('security_incident', incident);
        logger.warn('Security Incident Simulated: Unauthorized Zone Entry');
      }
    } catch (error) {
      logger.error('Security simulation error:', error);
    }
  });

  logger.info('Simulation Engine Started with Zone-Aware Logic.');
};

module.exports = { startSimulation };
