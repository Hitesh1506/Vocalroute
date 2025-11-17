const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Simple IRCTC train database
const trains = {
  '12001': { name: 'New Delhi Shatabdi Express', route: 'New Delhi → Bhubaneswar', type: 'Shatabdi' },
  '12002': { name: 'Bhubaneswar Shatabdi Express', route: 'Bhubaneswar → New Delhi', type: 'Shatabdi' },
  '12301': { name: 'Howrah Rajdhani Express', route: 'Howrah → New Delhi', type: 'Rajdhani' },
  '12302': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Howrah', type: 'Rajdhani' },
  '22439': { name: 'Vande Bharat Express', route: 'New Delhi → Katra', type: 'Vande Bharat' },
  '22440': { name: 'Vande Bharat Express', route: 'Katra → New Delhi', type: 'Vande Bharat' },
  '12049': { name: 'Gatimaan Express', route: 'Delhi → Agra', type: 'Gatimaan' },
  '12050': { name: 'Gatimaan Express', route: 'Agra → Delhi', type: 'Gatimaan' },
  '12621': { name: 'Tamil Nadu Express', route: 'New Delhi → Chennai', type: 'Express' },
  '12622': { name: 'Tamil Nadu Express', route: 'Chennai → New Delhi', type: 'Express' },
  '12951': { name: 'Mumbai Rajdhani Express', route: 'Mumbai → New Delhi', type: 'Rajdhani' },
  '12952': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Mumbai', type: 'Rajdhani' },
  '12445': { name: 'Goa Express', route: 'Delhi → Goa', type: 'Express' },
  '12446': { name: 'Goa Express', route: 'Goa → Delhi', type: 'Express' },
  '12627': { name: 'Karnataka Express', route: 'New Delhi → Bangalore', type: 'Express' },
  '12628': { name: 'Karnataka Express', route: 'Bangalore → New Delhi', type: 'Express' }
};

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/query', (req, res) => {
  const { query } = req.body;
  const now = new Date();
  let data = [];
  
  if (query.toLowerCase().includes('train')) {
    const trainMatch = query.match(/\b(\d{4,5})\b/);
    const trainNumber = trainMatch ? trainMatch[1] : '12001';
    const train = trains[trainNumber];
    
    if (train) {
      const locations = ['At Station', 'En Route', 'Approaching Destination', 'Departed'];
      const statuses = ['On Time', 'Running Late', 'Delayed'];
      
      data.push({
        type: 'train',
        trainNumber: trainNumber,
        trainName: train.name,
        route: train.route,
        currentLocation: locations[Math.floor(Math.random() * locations.length)],
        currentStatus: statuses[Math.floor(Math.random() * statuses.length)],
        delay: Math.floor(Math.random() * 30) + ' min',
        source: 'IRCTC Database',
        isLive: true,
        lastUpdated: now.toISOString()
      });
    }
  }
  
  else if (query.toLowerCase().includes('metro')) {
    data.push({
      type: 'metro',
      trainName: 'Delhi Metro Yellow Line',
      route: 'Samaypur Badli ↔ HUDA City Centre',
      currentLocation: 'Rajiv Chowk Station',
      currentStatus: 'Normal Service',
      delay: '0',
      source: 'Metro System',
      isLive: true,
      lastUpdated: now.toISOString()
    });
  }
  
  else if (query.toLowerCase().includes('bus')) {
    data.push({
      type: 'bus',
      trainName: 'DTC Bus Route 605',
      route: 'ISBT → Connaught Place',
      currentLocation: 'India Gate',
      currentStatus: 'On Route',
      delay: '5 min',
      source: 'Bus Tracking',
      isLive: true,
      lastUpdated: now.toISOString()
    });
  }
  
  if (data.length === 0) {
    data.push({
      type: 'info',
      trainName: 'Transport Search',
      currentLocation: 'Multiple options available',
      currentStatus: 'Ready to help',
      delay: '0',
      source: 'VocalRoute',
      isLive: true,
      lastUpdated: now.toISOString()
    });
  }
  
  res.json({
    query,
    response: `Found ${data.length} transport option(s)`,
    data
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    trains: Object.keys(trains).length,
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 VocalRoute Simple Server: http://localhost:${PORT}`);
  console.log(`✅ ${Object.keys(trains).length} trains loaded`);
  console.log('🎤 Voice recognition ready');
});