const express = require("express");
const Patient = require("../models/Patient");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Add Patient Details
router.post("/", auth, async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.json({ msg: "Patient details added successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Patients
router.get("/", auth, async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;