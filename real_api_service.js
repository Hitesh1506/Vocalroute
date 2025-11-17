const https = require('https');
const http = require('http');

// Real API endpoints for Indian transport
const API_ENDPOINTS = {
  // Indian Railway APIs
  railway: {
    trainStatus: 'https://indianrailapi.com/api/v2/TrainInformation/apikey/{API_KEY}/TrainNumber/{TRAIN_NUMBER}',
    liveStatus: 'https://indianrailapi.com/api/v2/livetrainstatus/apikey/{API_KEY}/trainnumber/{TRAIN_NUMBER}',
    pnrStatus: 'https://indianrailapi.com/api/v2/PNRStatus/apikey/{API_KEY}/PNRNumber/{PNR_NUMBER}',
    backup: 'https://railwayapi.com/api/v2/live/train/{TRAIN_NUMBER}/date/{DATE}/apikey/{API_KEY}'
  },
  
  // Metro APIs
  metro: {
    delhi: 'https://otd.delhi.gov.in/api/realtime/VehiclePositions.pb',
    mumbai: 'https://m-indicator.herokuapp.com/api/metro/mumbai',
    bangalore: 'https://www.bmrcl.com/api/train-status',
    chennai: 'https://www.chennaimetrorail.org/api/live-status'
  },
  
  // Bus APIs
  bus: {
    redbus: 'https://www.redbus.in/api/search',
    ksrtc: 'https://www.ksrtc.in/oprs-web/services/getBusDetails.do',
    msrtc: 'https://msrtcors.maharashtra.gov.in/api/getBusInfo',
    dtc: 'https://otd.delhi.gov.in/api/realtime/VehiclePositions.pb'
  },
  
  // Alternative free APIs
  fallback: {
    railway: 'https://api.railwayapi.site/api/v1/trains/{TRAIN_NUMBER}',
    irctc: 'https://www.irctc.co.in/eticketing/protected/mapps01/altAvlEnq/{TRAIN_NUMBER}',
    confirmtkt: 'https://www.confirmtkt.com/api/platform/trainStatus?trainNo={TRAIN_NUMBER}'
  }
};

// API Keys (replace with real keys)
const API_KEYS = {
  railway: process.env.RAILWAY_API_KEY || 'demo_key',
  redbus: process.env.REDBUS_API_KEY || 'demo_key',
  metro: process.env.METRO_API_KEY || 'demo_key'
};

// Fetch real train data
async function fetchRealTrainData(trainNumber) {
  const endpoints = [
    `https://indianrailapi.com/api/v2/TrainInformation/apikey/${API_KEYS.railway}/TrainNumber/${trainNumber}`,
    `https://api.railwayapi.site/api/v1/trains/${trainNumber}`,
    `https://www.confirmtkt.com/api/platform/trainStatus?trainNo=${trainNumber}`
  ];
  
  for (const endpoint of endpoints) {
    try {
      const data = await makeHttpRequest(endpoint);
      if (data && data.train) {
        return {
          trainNumber: trainNumber,
          trainName: data.train.name || `Train ${trainNumber}`,
          route: `${data.train.source} → ${data.train.destination}`,
          currentLocation: data.currentStation || 'En Route',
          currentStatus: data.status || 'Running',
          delay: data.delayMinutes ? `${data.delayMinutes} min` : '0',
          source: 'Live Railway API',
          isLive: true,
          lastUpdated: new Date().toISOString()
        };
      }
    } catch (error) {
      console.log(`API ${endpoint} failed:`, error.message);
      continue;
    }
  }
  
  return null;
}

// Fetch real metro data
async function fetchRealMetroData(city) {
  const endpoints = {
    delhi: 'https://otd.delhi.gov.in/api/realtime/VehiclePositions.pb',
    mumbai: 'https://m-indicator.herokuapp.com/api/metro/mumbai',
    bangalore: 'https://www.bmrcl.com/api/train-status'
  };
  
  try {
    const endpoint = endpoints[city.toLowerCase()];
    if (!endpoint) return null;
    
    const data = await makeHttpRequest(endpoint);
    if (data && data.vehicles) {
      return data.vehicles.map(vehicle => ({
        type: 'metro',
        trainName: `${city} Metro ${vehicle.line}`,
        route: vehicle.route,
        currentLocation: vehicle.currentStation,
        currentStatus: vehicle.status || 'Normal Service',
        delay: '0',
        source: 'Live Metro API',
        isLive: true,
        lastUpdated: new Date().toISOString()
      }));
    }
  } catch (error) {
    console.log(`Metro API failed for ${city}:`, error.message);
  }
  
  return null;
}

// Fetch real bus data
async function fetchRealBusData(route) {
  const endpoints = [
    `https://www.redbus.in/api/search?source=${route.from}&destination=${route.to}`,
    `https://otd.delhi.gov.in/api/realtime/VehiclePositions.pb`
  ];
  
  for (const endpoint of endpoints) {
    try {
      const data = await makeHttpRequest(endpoint);
      if (data && data.buses) {
        return data.buses.map(bus => ({
          type: 'bus',
          trainName: `${bus.operator} - ${bus.route}`,
          route: `${bus.source} → ${bus.destination}`,
          currentLocation: bus.currentLocation || 'En Route',
          currentStatus: bus.status || 'On Schedule',
          delay: bus.delay || '0',
          fare: bus.fare,
          source: 'Live Bus API',
          isLive: true,
          lastUpdated: new Date().toISOString()
        }));
      }
    } catch (error) {
      console.log(`Bus API ${endpoint} failed:`, error.message);
      continue;
    }
  }
  
  return null;
}

// Generic HTTP request function
function makeHttpRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.get(url, {
      headers: {
        'User-Agent': 'VocalRoute/1.0',
        'Accept': 'application/json',
        ...options.headers
      }
    }, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve(jsonData);
        } catch (error) {
          reject(new Error('Invalid JSON response'));
        }
      });
    });
    
    req.on('error', (error) => {
      reject(error);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
  });
}

// Scrape IRCTC data (fallback)
async function scrapeIRCTCData(trainNumber) {
  try {
    const url = `https://www.irctc.co.in/eticketing/protected/mapps01/altAvlEnq/${trainNumber}`;
    const data = await makeHttpRequest(url);
    
    if (data && data.trainBtwnStnsList) {
      const train = data.trainBtwnStnsList[0];
      return {
        trainNumber: trainNumber,
        trainName: train.trainName,
        route: `${train.fromStnCode} → ${train.toStnCode}`,
        currentLocation: 'Live tracking available',
        currentStatus: 'IRCTC Data',
        delay: '0',
        source: 'IRCTC Official',
        isLive: true,
        lastUpdated: new Date().toISOString()
      };
    }
  } catch (error) {
    console.log('IRCTC scraping failed:', error.message);
  }
  
  return null;
}

// Main function to get live transport data
async function getLiveTransportData(query, type) {
  try {
    switch (type) {
      case 'train':
        const trainNumber = query.match(/\b(\d{4,5})\b/)?.[1];
        if (trainNumber) {
          // Try real APIs first
          let liveData = await fetchRealTrainData(trainNumber);
          if (!liveData) {
            // Fallback to IRCTC scraping
            liveData = await scrapeIRCTCData(trainNumber);
          }
          return liveData;
        }
        break;
        
      case 'metro':
        const city = extractCity(query);
        if (city) {
          return await fetchRealMetroData(city);
        }
        break;
        
      case 'bus':
        const route = extractRoute(query);
        if (route) {
          return await fetchRealBusData(route);
        }
        break;
    }
  } catch (error) {
    console.log('Live API error:', error.message);
  }
  
  return null;
}

// Helper functions
function extractCity(query) {
  const cities = ['delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'hyderabad'];
  return cities.find(city => query.toLowerCase().includes(city));
}

function extractRoute(query) {
  const routeMatch = query.match(/(\w+)\s+to\s+(\w+)/i);
  if (routeMatch) {
    return { from: routeMatch[1], to: routeMatch[2] };
  }
  return null;
}

module.exports = {
  getLiveTransportData,
  fetchRealTrainData,
  fetchRealMetroData,
  fetchRealBusData
};