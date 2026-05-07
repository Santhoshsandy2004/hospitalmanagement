const express = require("express");
const Doctor = require("../models/Doctor");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Add Doctor
router.post("/", auth, async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.json({ msg: "Doctor added successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Delete Doctor
router.delete("/:id", auth, async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ msg: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;