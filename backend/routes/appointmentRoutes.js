const express = require("express");
const Appointment = require("../models/Appointment");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Book Appointment
router.post("/", auth, async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.json({ msg: "Appointment booked successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Appointments
router.get("/", auth, async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;