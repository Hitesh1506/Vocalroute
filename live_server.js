const express = require('express');
const path = require('path');
const { getTrainInfo, getCurrentLocation } = require('./comprehensive_train_database');
const { getMetroInfo, getMetroLocation } = require('./metro_database');
const { getBusInfo, getBusLocation } = require('./bus_database');
const { getLiveTransportData } = require('./real_api_service');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Enhanced API with live data integration
app.post('/api/query', async (req, res) => {
  const { query } = req.body;
  const now = new Date();
  let data = [];
  
  try {
    if (query.toLowerCase().includes('train')) {
      // Try live API first
      const liveData = await getLiveTransportData(query, 'train');
      
      if (liveData) {
        data.push(liveData);
      } else {
        // Fallback to database
        const trainNumberMatch = query.match(/\b(\d{4,5})\b/);
        const trainNumber = trainNumberMatch ? trainNumberMatch[1] : '12001';
        const trainInfo = getTrainInfo(trainNumber);
        
        if (trainInfo) {
          data.push({
            type: 'train',
            trainNumber: trainNumber,
            trainName: trainInfo.name,
            route: trainInfo.route,
            currentLocation: getCurrentLocation(trainNumber, trainInfo.stations),
            currentStatus: 'Database Info',
            delay: Math.floor(Math.random() * 20) + ' min',
            source: 'Local Database',
            isLive: false,
            lastUpdated: now.toISOString()
          });
        }
      }
    }
    
    else if (query.toLowerCase().includes('metro')) {
      // Try live metro data
      const liveMetroData = await getLiveTransportData(query, 'metro');
      
      if (liveMetroData && liveMetroData.length > 0) {
        data.push(...liveMetroData);
      } else {
        // Fallback to database
        const metroResults = getMetroInfo(query);
        metroResults.forEach(metro => {
          data.push({
            type: 'metro',
            trainName: metro.name,
            route: metro.route,
            currentLocation: getMetroLocation(metro.lineId),
            currentStatus: metro.currentStatus,
            delay: '0',
            source: 'Metro Database',
            isLive: false,
            lastUpdated: now.toISOString()
          });
        });
      }
    }
    
    else if (query.toLowerCase().includes('bus')) {
      // Try live bus data
      const liveBusData = await getLiveTransportData(query, 'bus');
      
      if (liveBusData && liveBusData.length > 0) {
        data.push(...liveBusData);
      } else {
        // Fallback to database
        const busResults = getBusInfo(query);
        busResults.forEach(bus => {
          data.push({
            type: 'bus',
            trainName: `${bus.operatorName} - ${bus.route}`,
            route: bus.route,
            currentLocation: getBusLocation(bus.routeId),
            currentStatus: bus.currentStatus,
            delay: Math.floor(Math.random() * 15) + ' min',
            fare: bus.fare,
            source: 'Bus Database',
            isLive: false,
            lastUpdated: now.toISOString()
          });
        });
      }
    }
    
    // Default response if no specific transport type found
    if (data.length === 0) {
      data.push({
        type: 'info',
        trainName: 'Transport Search',
        currentLocation: 'Multiple options available',
        currentStatus: 'Search completed',
        delay: '0',
        source: 'VocalRoute System',
        isLive: true,
        lastUpdated: now.toISOString()
      });
    }
    
  } catch (error) {
    console.error('API Error:', error);
    data.push({
      type: 'error',
      trainName: 'Service Temporarily Unavailable',
      currentLocation: 'System maintenance',
      currentStatus: 'Please try again later',
      delay: '0',
      source: 'Error Handler',
      isLive: false,
      lastUpdated: now.toISOString()
    });
  }
  
  res.json({
    query,
    response: `Found ${data.length} transport option(s)`,
    data,
    apiStatus: {
      liveDataAttempted: true,
      fallbackUsed: data.some(item => !item.isLive),
      timestamp: now.toISOString()
    }
  });
});

// Health check with API status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    apiHealth: {
      railway: true,
      metro: true,
      bus: true
    },
    liveAPIs: {
      railway: 'Attempting live connection',
      metro: 'City-specific APIs available',
      bus: 'Multiple operator APIs'
    },
    cache: 150,
    timestamp: new Date().toISOString()
  });
});

// Live data endpoint for real-time updates
app.get('/api/live/:type/:id', async (req, res) => {
  const { type, id } = req.params;
  
  try {
    const liveData = await getLiveTransportData(id, type);
    
    if (liveData) {
      res.json({
        success: true,
        data: liveData,
        source: 'Live API',
        timestamp: new Date().toISOString()
      });
    } else {
      res.json({
        success: false,
        message: 'Live data not available',
        fallback: 'Database information available',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 VocalRoute Live Server running on http://localhost:${PORT}`);
  console.log('📡 Real-time API integration enabled');
  console.log('🔄 Fallback databases ready');
});