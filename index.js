require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. LINK YOUR ROUTES
const vehicleRoutes = require('./routes/vehicleRoutes');
app.use('/api/vehicles', vehicleRoutes);

// Basic Test Route
app.get('/', (req, res) => res.send("Motorcare API is live!"));

// Port Config
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// 2. IN-MEMORY DATABASE ROUTER KICKSTART
async function startDatabase() {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const localUri = mongoServer.getUri();

    await mongoose.connect(localUri);
    console.log("✅ Motorcare Local-Memory DB Connected Successfully!");
  } catch (err) {
    console.error("❌ Database Boot Error:", err);
  }
}

startDatabase();