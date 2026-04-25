// models/leaverequest.js
module.exports = (sequelize, DataTypes) => {
  return sequelize.define("LeaveRequest", {
    userId: DataTypes.INTEGER,
    leaveType: DataTypes.STRING,
    startDate: DataTypes.DATEONLY,
    endDate: DataTypes.DATEONLY,
    reason: DataTypes.TEXT,
    status: { type: DataTypes.STRING, defaultValue: "PENDING" },
    remark: DataTypes.TEXT
  });
};