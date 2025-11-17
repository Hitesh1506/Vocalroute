// Enhanced train search with IRCTC integration
const { getIRCTCTrainInfo, searchTrains, getAllTrainNumbers, getTrainsByType } = require('./irctc_train_database');

// Add new API endpoint for train search
function addTrainSearchRoutes(app) {
  
  // Search trains by name, number, or route
  app.get('/api/trains/search/:query', (req, res) => {
    const { query } = req.params;
    const results = searchTrains(query);
    
    res.json({
      query,
      totalResults: results.length,
      trains: results.slice(0, 20), // Limit to 20 results
      categories: {
        rajdhani: results.filter(t => t.type === 'Rajdhani').length,
        shatabdi: results.filter(t => t.type === 'Shatabdi').length,
        express: results.filter(t => t.type === 'Express').length,
        vandeBharat: results.filter(t => t.type === 'Vande Bharat').length
      }
    });
  });
  
  // Get trains by type
  app.get('/api/trains/type/:type', (req, res) => {
    const { type } = req.params;
    const trains = getTrainsByType(type);
    
    res.json({
      type,
      count: trains.length,
      trains: trains
    });
  });
  
  // Get all train numbers
  app.get('/api/trains/all', (req, res) => {
    const allNumbers = getAllTrainNumbers();
    
    res.json({
      totalTrains: allNumbers.length,
      trainNumbers: allNumbers,
      categories: {
        'Rajdhani Express': getTrainsByType('Rajdhani').length,
        'Shatabdi Express': getTrainsByType('Shatabdi').length,
        'Vande Bharat Express': getTrainsByType('Vande Bharat').length,
        'Duronto Express': getTrainsByType('Duronto').length,
        'Express Trains': getTrainsByType('Express').length,
        'Mail Trains': getTrainsByType('Mail').length
      }
    });
  });
  
  // Get specific train details
  app.get('/api/trains/:trainNumber', (req, res) => {
    const { trainNumber } = req.params;
    const trainInfo = getIRCTCTrainInfo(trainNumber);
    
    if (trainInfo) {
      // Add live simulation data
      const now = new Date();
      const hour = now.getHours();
      const stations = trainInfo.stations || [];
      
      let currentLocation = 'Departed';
      let status = 'On Time';
      let delay = '0';
      
      if (stations.length > 0) {
        const progress = (hour % 24) / 24;
        const stationIndex = Math.floor(progress * stations.length);
        currentLocation = stations[Math.min(stationIndex, stations.length - 1)];
        
        if (Math.random() > 0.7) {
          delay = Math.floor(Math.random() * 45) + ' min';
          status = 'Running Late';
        }
        
        if (Math.random() > 0.6 && stationIndex < stations.length - 1) {
          currentLocation = `Between ${stations[stationIndex]} and ${stations[stationIndex + 1]}`;
        } else {
          currentLocation = `At ${currentLocation}`;
        }
      }
      
      res.json({
        trainNumber,
        ...trainInfo,
        liveStatus: {
          currentLocation,
          status,
          delay,
          lastUpdated: now.toISOString(),
          nextStation: stations[Math.min(Math.floor((hour % 24) / 24 * stations.length) + 1, stations.length - 1)]
        }
      });
    } else {
      res.status(404).json({
        error: 'Train not found',
        trainNumber,
        suggestion: 'Try searching with train name or route'
      });
    }
  });
  
  // Popular trains endpoint
  app.get('/api/trains/popular', (req, res) => {
    const popularTrains = [
      '12001', '12002', // Shatabdi
      '12301', '12302', // Rajdhani
      '22439', '22440', // Vande Bharat
      '12621', '12622', // Tamil Nadu Express
      '12049', '12050', // Gatimaan
      '12445', '12446'  // Goa Express
    ];
    
    const trains = popularTrains.map(num => ({
      number: num,
      ...getIRCTCTrainInfo(num)
    })).filter(t => t.name);
    
    res.json({
      title: 'Popular Trains',
      count: trains.length,
      trains
    });
  });
}

module.exports = { addTrainSearchRoutes };