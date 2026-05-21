const bcrypt = require('bcryptjs');
const { User, ParkingSlot, ParkingZone, Infrastructure, sequelize } = require('../models');
const logger = require('../config/logger');

const seedDatabase = async () => {
  try {
    const userCount = await User.count();
    if (userCount > 0) {
      // Clear existing slots/zones if we want to re-seed with the new system
      // But for this simulation, we'll just skip if data exists.
      // Actually, since we changed the schema, we might need to force re-seed.
      // Let's just check if zones exist.
      const zoneCount = await ParkingZone.count();
      if (zoneCount > 0) {
        logger.info('Database already seeded with zones. Skipping.');
        return;
      }
    }

    logger.info('Starting intelligent zone-based seeding process...');

    const salt = await bcrypt.genSalt(10);
    const defaultPassword = await bcrypt.hash('password123', salt);

    // Seed Users
    if (userCount === 0) {
      const usersData = [];
      usersData.push({ fullName: 'System Admin', email: 'admin@smartcampus.edu', passwordHash: defaultPassword, role: 'Admin' });
      usersData.push({ fullName: 'John Security', email: 'security1@smartcampus.edu', passwordHash: defaultPassword, role: 'Security' });
      
      for (let i = 1; i <= 5; i++) {
        usersData.push({ fullName: `Faculty Member ${i}`, email: `faculty${i}@smartcampus.edu`, passwordHash: defaultPassword, role: 'Faculty', facultyId: `FAC-${1000 + i}` });
      }
      for (let i = 1; i <= 10; i++) {
        usersData.push({ fullName: `Student User ${i}`, email: `student${i}@smartcampus.edu`, passwordHash: defaultPassword, role: 'Student', studentId: `STU-${2000 + i}` });
      }
      await User.bulkCreate(usersData);
    }

    // Seed Zones
    const zonesData = [
      { id: 'FACULTY', zoneName: 'Faculty Premium Zone', zoneType: 'FACULTY', capacity: 50, priorityLevel: 1, colorCode: '#FF1493' },
      { id: 'STAFF', zoneName: 'Staff Parking Zone', zoneType: 'STAFF', capacity: 50, priorityLevel: 2, colorCode: '#1E90FF' },
      { id: 'STUDENT_PRIMARY', zoneName: 'Student Parking Hub', zoneType: 'STUDENT', capacity: 100, priorityLevel: 3, colorCode: '#FFFFFF' },
      { id: 'STUDENT_OVERFLOW', zoneName: 'Overflow Student Zone', zoneType: 'STUDENT', capacity: 40, priorityLevel: 3, colorCode: '#800080' },
      { id: 'SERVICE', zoneName: 'Transport & Service Zone', zoneType: 'SERVICE', capacity: 5, priorityLevel: 4, colorCode: '#FFA500' }
    ];
    await ParkingZone.bulkCreate(zonesData);

    // Seed Infrastructure (if not exists)
    const infraCount = await Infrastructure.count();
    if (infraCount === 0) {
      const infraData = [
        { systemType: 'UPS', status: 'active', powerConsumption: 50, voltage: 220, backupStatus: '100%' },
        { systemType: 'Generator', status: 'standby', powerConsumption: 0, voltage: 0, backupStatus: 'Fuel 90%' },
        { systemType: 'Network', status: 'active', powerConsumption: 10, voltage: 110, backupStatus: null },
        { systemType: 'Main Server', status: 'active', powerConsumption: 300, voltage: 220, backupStatus: null },
        { systemType: 'Gate System', status: 'active', powerConsumption: 25, voltage: 110, backupStatus: null }
      ];
      await Infrastructure.bulkCreate(infraData);
    }

    // Seed Slots distributed across zones
    const slotsData = [];
    
    // Faculty Slots (10 for demo)
    for (let i = 1; i <= 10; i++) {
      slotsData.push({
        id: `F-${String(i).padStart(2, '0')}`,
        slotNumber: i,
        zoneId: 'FACULTY',
        slotType: 'Premium',
        status: 'available',
        sensorId: `SENS-F-${i}`,
        floor: 1
      });
    }

    // Staff Slots (10 for demo)
    for (let i = 1; i <= 10; i++) {
      slotsData.push({
        id: `ST-${String(i).padStart(2, '0')}`,
        slotNumber: 10 + i,
        zoneId: 'STAFF',
        slotType: 'Standard',
        status: 'available',
        sensorId: `SENS-ST-${i}`,
        floor: 1
      });
    }

    // Student Primary (20 for demo)
    for (let i = 1; i <= 20; i++) {
      slotsData.push({
        id: `S-${String(i).padStart(2, '0')}`,
        slotNumber: 20 + i,
        zoneId: 'STUDENT_PRIMARY',
        slotType: i < 5 ? 'Bike' : 'Car',
        status: 'available',
        sensorId: `SENS-S-${i}`,
        floor: 1
      });
    }

    // Student Overflow (5 for demo)
    for (let i = 1; i <= 5; i++) {
      slotsData.push({
        id: `OV-${String(i).padStart(2, '0')}`,
        slotNumber: 40 + i,
        zoneId: 'STUDENT_OVERFLOW',
        slotType: 'Car',
        status: 'available',
        sensorId: `SENS-OV-${i}`,
        floor: 1
      });
    }

    // Service Zone (2 for demo)
    for (let i = 1; i <= 2; i++) {
      slotsData.push({
        id: `B-${String(i).padStart(2, '0')}`,
        slotNumber: 50 + i,
        zoneId: 'SERVICE',
        slotType: 'Bus Bay',
        status: 'available',
        sensorId: `SENS-B-${i}`,
        floor: 1
      });
    }

    await ParkingSlot.bulkCreate(slotsData);

    logger.info('Intelligent zones and slots seeded successfully.');
  } catch (error) {
    logger.error('Error seeding database:', error);
  }
};

module.exports = seedDatabase;
