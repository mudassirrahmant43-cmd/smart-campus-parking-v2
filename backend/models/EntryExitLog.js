module.exports = (sequelize, DataTypes) => {
  const EntryExitLog = sequelize.define('EntryExitLog', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    entryTime: { type: DataTypes.DATE, allowNull: false },
    exitTime: { type: DataTypes.DATE, allowNull: true },
    gateNumber: { type: DataTypes.STRING, allowNull: false },
    verificationMethod: { type: DataTypes.STRING, allowNull: false }
  }, { timestamps: false });

  EntryExitLog.associate = (models) => {
    EntryExitLog.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    EntryExitLog.belongsTo(models.Vehicle, { foreignKey: 'vehicleId', as: 'vehicle', constraints: false });
    EntryExitLog.belongsTo(models.ParkingSlot, { foreignKey: 'slotId', as: 'slot', constraints: false });
  };

  return EntryExitLog;
};
