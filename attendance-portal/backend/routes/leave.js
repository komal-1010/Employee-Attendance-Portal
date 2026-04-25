// routes/leave.js
const router = require("express").Router();
const auth = require("../middleware/auth");
const { LeaveRequest } = require("../models");

router.post("/", auth(["EMPLOYEE", "MANAGER"]), async (req, res) => {
  const data = await LeaveRequest.create({
    ...req.body,
    userId: req.user.id
  });
  res.json(data);
});

router.get("/pending", auth(["MANAGER"]), async (req, res) => {
  const data = await LeaveRequest.findAll({ where: { status: "PENDING" } });
  res.json(data);
});

router.post("/action/:id", auth(["MANAGER"]), async (req, res) => {
  const leave = await LeaveRequest.findByPk(req.params.id);

  if (leave.userId === req.user.id)
    return res.status(400).json({ message: "Cannot approve own leave" });

  leave.status = req.body.status;
  leave.remark = req.body.remark;
  await leave.save();

  res.json(leave);
});

module.exports = router;