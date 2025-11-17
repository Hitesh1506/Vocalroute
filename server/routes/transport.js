const express = require('express');
const Train = require('../models/Train');
const Bus = require('../models/Bus');
const router = express.Router();

// Get all trains
router.get('/trains', async (req, res) => {
  try {
    const { source, destination, limit = 10, page = 1 } = req.query;
    const query = {};
    
    if (source) {
      query.source = new RegExp(source, 'i');
    }
    if (destination) {
      query.destination = new RegExp(destination, 'i');
    }
    
    const trains = await Train.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ departureTime: 1 });
    
    const total = await Train.countDocuments(query);
    
    res.json({
      trains,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get trains error:', error);
    res.status(500).json({ error: 'Failed to fetch trains' });
  }
});

// Get train by number
router.get('/trains/:trainNumber', async (req, res) => {
  try {
    const train = await Train.findOne({ trainNumber: req.params.trainNumber });
    
    if (!train) {
      return res.status(404).json({ error: 'Train not found' });
    }
    
    res.json(train);
  } catch (error) {
    console.error('Get train error:', error);
    res.status(500).json({ error: 'Failed to fetch train' });
  }
});

// Search trains by route
router.get('/trains/search/:source/:destination', async (req, res) => {
  try {
    const { source, destination } = req.params;
    const { date, class: trainClass } = req.query;
    
    const trains = await Train.find({
      source: new RegExp(source, 'i'),
      destination: new RegExp(destination, 'i'),
      status: 'Active'
    }).sort({ departureTime: 1 });
    
    // Filter by class if specified
    let filteredTrains = trains;
    if (trainClass) {
      filteredTrains = trains.filter(train => 
        train.classes.some(cls => cls.type.toLowerCase() === trainClass.toLowerCase())
      );
    }
    
    res.json({
      route: `${source} → ${destination}`,
      trains: filteredTrains,
      count: filteredTrains.length
    });
  } catch (error) {
    console.error('Search trains error:', error);
    res.status(500).json({ error: 'Failed to search trains' });
  }
});

// Get all buses
router.get('/buses', async (req, res) => {
  try {
    const { source, destination, limit = 10, page = 1 } = req.query;
    const query = {};
    
    if (source) {
      query.source = new RegExp(source, 'i');
    }
    if (destination) {
      query.destination = new RegExp(destination, 'i');
    }
    
    const buses = await Bus.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ departureTime: 1 });
    
    const total = await Bus.countDocuments(query);
    
    res.json({
      buses,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get buses error:', error);
    res.status(500).json({ error: 'Failed to fetch buses' });
  }
});

// Get bus by number
router.get('/buses/:busNumber', async (req, res) => {
  try {
    const bus = await Bus.findOne({ busNumber: req.params.busNumber });
    
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    
    res.json(bus);
  } catch (error) {
    console.error('Get bus error:', error);
    res.status(500).json({ error: 'Failed to fetch bus' });
  }
});

// Search buses by route
router.get('/buses/search/:source/:destination', async (req, res) => {
  try {
    const { source, destination } = req.params;
    const { date, type: busType } = req.query;
    
    const buses = await Bus.find({
      source: new RegExp(source, 'i'),
      destination: new RegExp(destination, 'i'),
      status: 'Active'
    }).sort({ departureTime: 1 });
    
    // Filter by bus type if specified
    let filteredBuses = buses;
    if (busType) {
      filteredBuses = buses.filter(bus => 
        bus.busType.toLowerCase() === busType.toLowerCase()
      );
    }
    
    res.json({
      route: `${source} → ${destination}`,
      buses: filteredBuses,
      count: filteredBuses.length
    });
  } catch (error) {
    console.error('Search buses error:', error);
    res.status(500).json({ error: 'Failed to search buses' });
  }
});

// Get live status for train
router.get('/trains/:trainNumber/status', async (req, res) => {
  try {
    const train = await Train.findOne({ trainNumber: req.params.trainNumber });
    
    if (!train) {
      return res.status(404).json({ error: 'Train not found' });
    }
    
    const liveStatus = {
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      currentStation: train.currentStation,
      nextStation: train.nextStation,
      status: train.status,
      delay: `${train.currentDelay} min`,
      platform: train.platform,
      departureTime: train.departureTime,
      arrivalTime: train.arrivalTime,
      route: `${train.source} - ${train.destination}`,
      make: train.make,
      model: train.model,
      coachType: train.coachType,
      engineType: train.engineType,
      lastUpdated: new Date().toLocaleTimeString()
    };
    
    res.json(liveStatus);
  } catch (error) {
    console.error('Get train status error:', error);
    res.status(500).json({ error: 'Failed to fetch train status' });
  }
});

// Get live status for bus
router.get('/buses/:busNumber/status', async (req, res) => {
  try {
    const bus = await Bus.findOne({ busNumber: req.params.busNumber });
    
    if (!bus) {
      return res.status(404).json({ error: 'Bus not found' });
    }
    
    const liveStatus = {
      busNumber: bus.busNumber,
      route: bus.routeName,
      operator: bus.operator,
      currentLocation: bus.currentLocation,
      nextStop: bus.nextStop,
      status: bus.status,
      delay: `${bus.currentDelay} min`,
      estimatedArrival: bus.arrivalTime,
      make: bus.make,
      model: bus.model,
      chassisNumber: bus.chassisNumber,
      engineType: bus.engineType,
      lastUpdated: new Date().toLocaleTimeString()
    };
    
    res.json(liveStatus);
  } catch (error) {
    console.error('Get bus status error:', error);
    res.status(500).json({ error: 'Failed to fetch bus status' });
  }
});

// Get fare information
router.get('/fare/:source/:destination', async (req, res) => {
  try {
    const { source, destination } = req.params;
    const { type = 'both' } = req.query; // train, bus, or both
    
    const result = {};
    
    if (type === 'train' || type === 'both') {
      const trains = await Train.find({
        source: new RegExp(source, 'i'),
        destination: new RegExp(destination, 'i'),
        status: 'Active'
      }).limit(5);
      
      if (trains.length > 0) {
        result.trains = trains.map(train => ({
          trainNumber: train.trainNumber,
          trainName: train.trainName,
          classes: train.classes,
          duration: train.duration,
          departureTime: train.departureTime
        }));
      }
    }
    
    if (type === 'bus' || type === 'both') {
      const buses = await Bus.find({
        source: new RegExp(source, 'i'),
        destination: new RegExp(destination, 'i'),
        status: 'Active'
      }).limit(5);
      
      if (buses.length > 0) {
        result.buses = buses.map(bus => ({
          busNumber: bus.busNumber,
          busType: bus.busType,
          fare: bus.fare,
          duration: bus.duration,
          departureTime: bus.departureTime,
          operator: bus.operator
        }));
      }
    }
    
    if (Object.keys(result).length === 0) {
      return res.status(404).json({ 
        error: 'No routes found',
        message: `No ${type} routes available from ${source} to ${destination}`
      });
    }
    
    res.json({
      route: `${source} → ${destination}`,
      ...result
    });
  } catch (error) {
    console.error('Get fare error:', error);
    res.status(500).json({ error: 'Failed to fetch fare information' });
  }
});

// Get nearby stations/stops
router.get('/nearby/:lat/:lon', async (req, res) => {
  try {
    const { lat, lon } = req.params;
    const { type = 'both', radius = 10 } = req.query; // radius in km
    
    // This is a simplified version - in production you'd use geospatial queries
    const result = {};
    
    if (type === 'train' || type === 'both') {
      const trains = await Train.find({ status: 'Active' }).limit(10);
      result.trainStations = trains.map(train => ({
        stationName: train.source,
        trains: [{ trainNumber: train.trainNumber, trainName: train.trainName }]
      }));
    }
    
    if (type === 'bus' || type === 'both') {
      const buses = await Bus.find({ status: 'Active' }).limit(10);
      result.busStops = buses.map(bus => ({
        stopName: bus.source,
        buses: [{ busNumber: bus.busNumber, routeName: bus.routeName }]
      }));
    }
    
    res.json({
      coordinates: { lat: parseFloat(lat), lon: parseFloat(lon) },
      radius: `${radius} km`,
      ...result
    });
  } catch (error) {
    console.error('Get nearby error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby stations' });
  }
});

module.exports = router;