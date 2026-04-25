"use strict";
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    role: DataTypes.STRING,
    managerId: DataTypes.INTEGER,
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
  });

  User.associate = (models) => {
    User.hasMany(models.Attendance, { foreignKey: "userId" });
    User.hasMany(models.LeaveRequest, { foreignKey: "userId" });
  };

  return User;
};