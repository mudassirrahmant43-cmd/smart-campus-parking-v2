module.exports = (sequelize, DataTypes) => {
  const ParkingSlot = sequelize.define('ParkingSlot', {
    id: { type: DataTypes.STRING, primaryKey: true }, // e.g. A-01
    zoneId: { type: DataTypes.STRING, allowNull: false },
    slotNumber: { type: DataTypes.INTEGER, allowNull: false },
    slotType: { type: DataTypes.STRING, allowNull: false }, // Standard, Handicapped, EV
    status: { type: DataTypes.ENUM('available', 'occupied', 'reserved', 'maintenance'), defaultValue: 'available' },
    sensorId: { type: DataTypes.STRING, allowNull: false, unique: true },
    floor: { type: DataTypes.INTEGER, defaultValue: 1 }
  }, { timestamps: true });

  ParkingSlot.associate = (models) => {
    ParkingSlot.belongsTo(models.ParkingZone, { foreignKey: 'zoneId', as: 'zone' });
    ParkingSlot.hasMany(models.Reservation, { foreignKey: 'slotId', as: 'reservations' });
    ParkingSlot.hasMany(models.EntryExitLog, { foreignKey: 'slotId', as: 'logs' });
  };

  return ParkingSlot;
};
