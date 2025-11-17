const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  trainNumber: { type: String, required: true, unique: true },
  trainName: { type: String, required: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },
  duration: { type: String, required: true },
  classes: [{
    type: { type: String, required: true }, // Sleeper, 3AC, 2AC, 1AC
    fare: { type: String, required: true },
    availableSeats: { type: Number, default: 50 }
  }],
  stations: [{
    stationName: { type: String, required: true },
    arrivalTime: { type: String },
    departureTime: { type: String },
    platform: { type: String },
    distance: { type: Number } // in km
  }],
  frequency: { type: String }, // Daily, Weekly, etc.
  status: { type: String, default: 'Active' }, // Active, Cancelled, Delayed
  currentDelay: { type: Number, default: 0 }, // in minutes
  currentStation: { type: String },
  nextStation: { type: String },
  platform: { type: String },
  operator: { type: String, default: 'Indian Railways' },
  make: { type: String }, // Train manufacturer (e.g., ICF, LHB)
  model: { type: String }, // Train model/type (e.g., WAP-7, WAG-9)
  coachType: { type: String }, // Coach type (e.g., LHB, ICF)
  engineType: { type: String } // Engine type (e.g., Electric, Diesel)
}, { timestamps: true });

module.exports = mongoose.model('Train', trainSchema);