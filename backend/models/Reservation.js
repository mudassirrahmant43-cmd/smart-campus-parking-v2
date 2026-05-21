module.exports = (sequelize, DataTypes) => {
  const Reservation = sequelize.define('Reservation', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    reservationTime: { type: DataTypes.DATE, allowNull: false },
    expiryTime: { type: DataTypes.DATE, allowNull: false },
    QRCode: { type: DataTypes.STRING, allowNull: false, unique: true },
    status: { type: DataTypes.ENUM('active', 'expired', 'completed', 'cancelled'), defaultValue: 'active' }
  }, { timestamps: true });

  Reservation.associate = (models) => {
    Reservation.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    Reservation.belongsTo(models.ParkingSlot, { foreignKey: 'slotId', as: 'slot' });
  };

  return Reservation;
};
