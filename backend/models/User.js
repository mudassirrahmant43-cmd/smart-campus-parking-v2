module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('Student', 'Faculty', 'Security', 'Parking Staff', 'Admin'), allowNull: false },
    studentId: { type: DataTypes.STRING, allowNull: true },
    facultyId: { type: DataTypes.STRING, allowNull: true },
    phone: { type: DataTypes.STRING, allowNull: true },
    profileImage: { type: DataTypes.STRING, allowNull: true }
  }, { timestamps: true });

  User.associate = (models) => {
    User.hasMany(models.Vehicle, { foreignKey: 'userId', as: 'vehicles' });
    User.hasMany(models.Reservation, { foreignKey: 'userId', as: 'reservations' });
    User.hasMany(models.EntryExitLog, { foreignKey: 'userId', as: 'logs' });
  };

  return User;
};
