module.exports = (sequelize, DataTypes) => {
  const Vehicle = sequelize.define('Vehicle', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    vehicleType: { type: DataTypes.STRING, allowNull: false },
    vehicleNumber: { type: DataTypes.STRING, allowNull: false, unique: true },
    vehicleColor: { type: DataTypes.STRING, allowNull: true },
    RFIDCode: { type: DataTypes.STRING, allowNull: true, unique: true }
  }, { timestamps: true });

  Vehicle.associate = (models) => {
    Vehicle.belongsTo(models.User, { foreignKey: 'userId', as: 'owner' });
    Vehicle.hasMany(models.EntryExitLog, { foreignKey: 'vehicleId', as: 'logs' });
  };

  return Vehicle;
};
