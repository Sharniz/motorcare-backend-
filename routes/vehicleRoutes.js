const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');

// 1. GET ALL VEHICLES
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. REGISTER NEW VEHICLE
router.post('/register', async (req, res) => {
  const vehicle = new Vehicle({
    plateNumber: req.body.plateNumber,
    currentKm: req.body.currentKm,
    lastServiceKm: req.body.lastServiceKm
  });

  try {
    const newVehicle = await vehicle.save();
    res.status(201).json(newVehicle);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. UPDATE LOCATION (For the Driver's Phone)
router.patch('/location/:id', async (req, res) => {
  try {
    const updated = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { lat: req.body.lat, lng: req.body.lng, updatedAt: Date.now() },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;