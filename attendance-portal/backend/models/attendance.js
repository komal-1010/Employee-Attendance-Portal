// models/attendance.js
module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Attendance", {
    userId: DataTypes.INTEGER,
    date: DataTypes.DATEONLY,
    checkIn: DataTypes.DATE,
    checkOut: DataTypes.DATE
  });
};