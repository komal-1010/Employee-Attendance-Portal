// routes/attendance.js
const router = require("express").Router();
const auth = require("../middleware/auth");
const { Attendance } = require("../models");

router.post("/check-in", auth(["EMPLOYEE", "MANAGER"]), async (req, res) => {
  const today = new Date().toISOString().split("T")[0];

  const exists = await Attendance.findOne({
    where: { userId: req.user.id, date: today }
  });

  if (exists) return res.status(400).json({ message: "Already checked in" });

  const data = await Attendance.create({
    userId: req.user.id,
    date: today,
    checkIn: new Date()
  });

  res.json(data);
});

router.post("/check-out", auth(["EMPLOYEE", "MANAGER"]), async (req, res) => {
  const today = new Date().toISOString().split("T")[0];

  const record = await Attendance.findOne({
    where: { userId: req.user.id, date: today }
  });

  record.checkOut = new Date();
  await record.save();

  res.json(record);
});

module.exports = router;