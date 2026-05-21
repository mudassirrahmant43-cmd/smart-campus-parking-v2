module.exports = (sequelize, DataTypes) => {
  const ParkingZone = sequelize.define('ParkingZone', {
    id: { type: DataTypes.STRING, primaryKey: true }, 
    zoneName: { type: DataTypes.STRING, allowNull: false },
    zoneType: { 
      type: DataTypes.ENUM('FACULTY', 'STAFF', 'STUDENT', 'SERVICE'), 
      allowNull: false 
    },
    capacity: { type: DataTypes.INTEGER, allowNull: false },
    currentOccupancy: { type: DataTypes.INTEGER, defaultValue: 0 },
    allowedVehicleTypes: { type: DataTypes.STRING, defaultValue: 'Cars' },
    priorityLevel: { type: DataTypes.INTEGER, defaultValue: 3 },
    colorCode: { type: DataTypes.STRING, allowNull: false }, 
    status: { type: DataTypes.ENUM('Active', 'Full', 'Maintenance'), defaultValue: 'Active' }
  }, { timestamps: true });

  ParkingZone.associate = (models) => {
    ParkingZone.hasMany(models.ParkingSlot, { foreignKey: 'zoneId', as: 'slots' });
  };

  return ParkingZone;
};
