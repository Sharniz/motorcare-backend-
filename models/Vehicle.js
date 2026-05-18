const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  plateNumber: { type: String, required: true, unique: true },
  currentMileage: { type: Number, default: 0 },
  lastServiceMileage: { type: Number, default: 0 },
  status: { type: String, default: 'Active' },
  location: {
    lat: { type: Number, default: -0.3689 }, // Default to Kericho
    lng: { type: Number, default: 35.2863 }
  },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);