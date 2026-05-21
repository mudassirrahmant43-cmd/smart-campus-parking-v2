module.exports = (sequelize, DataTypes) => {
  const Infrastructure = sequelize.define('Infrastructure', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    systemType: { type: DataTypes.STRING, allowNull: false }, 
    status: { type: DataTypes.STRING, allowNull: false },
    powerConsumption: { type: DataTypes.FLOAT, defaultValue: 0 },
    voltage: { type: DataTypes.FLOAT, defaultValue: 0 },
    backupStatus: { type: DataTypes.STRING, allowNull: true }
  }, { timestamps: true });

  return Infrastructure;
};
