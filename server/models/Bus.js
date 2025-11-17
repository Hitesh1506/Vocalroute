const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  busNumber: { type: String, required: true, unique: true },
  routeName: { type: String, required: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },
  duration: { type: String, required: true },
  busType: { type: String, required: true }, // Ordinary, Deluxe, AC, Volvo
  fare: { type: String, required: true },
  availableSeats: { type: Number, default: 40 },
  totalSeats: { type: Number, default: 40 },
  stops: [{
    stopName: { type: String, required: true },
    arrivalTime: { type: String },
    departureTime: { type: String },
    distance: { type: Number } // in km
  }],
  frequency: { type: String }, // Daily, Weekly, etc.
  status: { type: String, default: 'Active' }, // Active, Cancelled, Delayed
  currentDelay: { type: Number, default: 0 }, // in minutes
  currentLocation: { type: String },
  nextStop: { type: String },
  operator: { type: String, required: true },
  amenities: [{ type: String }], // AC, WiFi, Charging, etc.
  make: { type: String }, // Bus manufacturer (e.g., Tata, Ashok Leyland, Volvo)
  model: { type: String }, // Bus model (e.g., Starbus, Viking, 9400)
  chassisNumber: { type: String }, // Chassis number
  engineType: { type: String } // Engine type (e.g., BS6, CNG, Electric)
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);