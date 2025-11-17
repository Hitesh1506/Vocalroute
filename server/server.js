const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('./config/passport');
const authRoutes = require('./routes/auth');
const transportRoutes = require('./routes/transport');
const Train = require('./models/Train');
const Bus = require('./models/Bus');
const apiService = require('./services/apiService');
const locationService = require('./services/locationService');
const nlpService = require('./services/nlpService');
const routeRecommendationService = require('./services/routeRecommendationService');
const emailService = require('./services/emailService');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB connection with better error handling
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vocalroute')
  .then(() => console.log('📊 MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    console.log('⚠️  Running in fallback mode without database');
  });

// Middleware
app.use(helmet());
app.use(cors({ credentials: true, origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'vocalroute-secret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Auth routes
app.use('/api/auth', authRoutes);

// Transport routes
app.use('/api/transport', transportRoutes);

// Favicon route to prevent 404 errors
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

// Routes
app.get('/api/health', (req, res) => {
  console.log('🏥 Health check requested');
  res.status(200).json({
    status: 'online',
    message: 'VocalRoute API Server is running',
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Mock transport data
const mockTransportData = {
  fares: {
    train: {
      'delhi-mumbai': {
        sleeper: '₹1,850',
        '3ac': '₹2,540',
        '2ac': '₹3,650',
        '1ac': '₹6,150',
        classes: ['Sleeper', '3AC', '2AC', '1AC']
      },
      'bangalore-chennai': {
        sleeper: '₹450',
        '3ac': '₹680',
        '2ac': '₹950',
        '1ac': '₹1,580',
        classes: ['Sleeper', '3AC', '2AC', '1AC']
      },
      'delhi-kolkata': {
        sleeper: '₹1,200',
        '3ac': '₹1,850',
        '2ac': '₹2,650',
        '1ac': '₹4,200',
        classes: ['Sleeper', '3AC', '2AC', '1AC']
      }
    },
    bus: {
      'jaipur-delhi': {
        ordinary: '₹380',
        deluxe: '₹450',
        ac: '₹520',
        volvo: '₹600',
        types: ['Ordinary', 'Deluxe', 'AC', 'Volvo']
      },
      'mumbai-pune': {
        ordinary: '₹220',
        deluxe: '₹250',
        ac: '₹300',
        volvo: '₹350',
        types: ['Ordinary', 'Deluxe', 'AC', 'Volvo']
      },
      'delhi-agra': {
        ordinary: '₹180',
        deluxe: '₹220',
        ac: '₹280',
        volvo: '₹320',
        types: ['Ordinary', 'Deluxe', 'AC', 'Volvo']
      }
    },
    metro: {
      'delhi': {
        minimum: '₹10',
        maximum: '₹60',
        card: '₹150 (deposit)',
        zones: '6 zones',
        info: 'Distance-based pricing'
      },
      'mumbai': {
        minimum: '₹10',
        maximum: '₹110',
        card: '₹50 (deposit)',
        zones: '12 zones',
        info: 'Distance-based pricing'
      },
      'bangalore': {
        minimum: '₹10',
        maximum: '₹60',
        card: '₹50 (deposit)',
        zones: '4 zones',
        info: 'Distance-based pricing'
      }
    }
  },
  routes: {
    bus: [
      {
        from: 'jaipur',
        to: 'delhi',
        schedules: [
          { time: '06:00', duration: '5h 30m', fare: '₹450', operator: 'Rajasthan Roadways' },
          { time: '09:30', duration: '5h 15m', fare: '₹520', operator: 'Volvo AC' },
          { time: '14:00', duration: '5h 45m', fare: '₹380', operator: 'State Transport' },
          { time: '20:30', duration: '6h 00m', fare: '₹600', operator: 'Sleeper Coach' }
        ]
      },
      {
        from: 'mumbai',
        to: 'pune',
        schedules: [
          { time: '07:00', duration: '3h 30m', fare: '₹250', operator: 'MSRTC' },
          { time: '11:00', duration: '3h 15m', fare: '₹300', operator: 'Shivneri AC' },
          { time: '16:30', duration: '3h 45m', fare: '₹220', operator: 'State Transport' }
        ]
      }
    ],
    train: [
      {
        from: 'delhi',
        to: 'mumbai',
        schedules: [
          { time: '16:55', duration: '15h 40m', fare: '₹2540', trainName: 'Rajdhani Express', trainNumber: '12951' },
          { time: '19:15', duration: '17h 30m', fare: '₹1850', trainName: 'August Kranti', trainNumber: '12979' },
          { time: '21:35', duration: '16h 25m', fare: '₹2100', trainName: 'Mumbai Rajdhani', trainNumber: '12953' }
        ]
      },
      {
        from: 'bangalore',
        to: 'chennai',
        schedules: [
          { time: '06:00', duration: '4h 45m', fare: '₹680', trainName: 'Shatabdi Express', trainNumber: '12007' },
          { time: '15:30', duration: '5h 30m', fare: '₹450', trainName: 'Brindavan Express', trainNumber: '12639' }
        ]
      }
    ]
  }
};

// Parse status queries with Hindi support
const parseStatusQuery = (queryText) => {
  const lowerQuery = queryText.toLowerCase();
  
  // Check if it's a status query (English + Hindi)
  const statusKeywords = [
    'status', 'running', 'live', 'current', 'where', 'location', 'delay', 'platform',
    'स्टेटस', 'चल रहा', 'लाइव', 'वर्तमान', 'कहाँ', 'कहां', 'स्थान', 'देरी', 'प्लेटफार्म'
  ];
  const isStatusQuery = statusKeywords.some(keyword => lowerQuery.includes(keyword));
  
  if (!isStatusQuery) return null;
  
  // Extract transport type (English + Hindi)
  let transportType = null;
  if (lowerQuery.includes('train') || lowerQuery.includes('railway') || 
      lowerQuery.includes('ट्रेन') || lowerQuery.includes('रेलवे')) {
    transportType = 'train';
  } else if (lowerQuery.includes('bus') || lowerQuery.includes('बस')) {
    transportType = 'bus';
  }
  
  // Extract train/bus number
  const trainNumberMatch = lowerQuery.match(/\b(\d{4,5})\b/);
  const busNumberMatch = lowerQuery.match(/bus\s+(\w+\d+|\d+\w*)/i);
  
  let vehicleNumber = null;
  if (trainNumberMatch) {
    vehicleNumber = trainNumberMatch[1];
    transportType = transportType || 'train';
  } else if (busNumberMatch) {
    vehicleNumber = busNumberMatch[1];
    transportType = transportType || 'bus';
  }
  
  return { transportType, vehicleNumber };
};

// Mock live status data
const mockLiveStatus = {
  train: {
    '12001': {
      trainName: 'Shatabdi Express',
      trainNumber: '12001',
      currentStation: 'Mathura Junction',
      nextStation: 'Agra Cantt',
      status: 'Running',
      delay: '15 min',
      platform: '3',
      departureTime: '14:25',
      arrivalTime: '15:10',
      route: 'New Delhi - Bhopal',
      make: 'ICF',
      model: 'Shatabdi Rake',
      coachType: 'LHB',
      engineType: 'WAP-5 Electric',
      lastUpdated: new Date().toLocaleTimeString()
    },
    '12951': {
      trainName: 'Mumbai Rajdhani',
      trainNumber: '12951',
      currentStation: 'Vadodara Junction',
      nextStation: 'Surat',
      status: 'Running on time',
      delay: '0 min',
      platform: '1',
      departureTime: '16:55',
      arrivalTime: '08:35+1',
      route: 'New Delhi - Mumbai Central',
      make: 'ICF',
      model: 'LHB Rake',
      coachType: 'LHB',
      engineType: 'WAP-7 Electric',
      lastUpdated: new Date().toLocaleTimeString()
    },
    '12002': {
      trainName: 'Shatabdi Express',
      trainNumber: '12002',
      currentStation: 'Agra Cantt',
      nextStation: 'Gwalior',
      status: 'Delayed',
      delay: '45 min',
      platform: '2',
      departureTime: '17:50',
      arrivalTime: '06:05+1',
      route: 'Bhopal - New Delhi',
      make: 'ICF',
      model: 'Shatabdi Rake',
      coachType: 'LHB',
      engineType: 'WAP-5 Electric',
      lastUpdated: new Date().toLocaleTimeString()
    }
  },
  bus: {
    'DL1PC1234': {
      busNumber: 'DL1PC1234',
      route: 'ISBT Kashmere Gate - Nehru Place',
      operator: 'DTC',
      currentLocation: 'ITO',
      nextStop: 'India Gate',
      status: 'On route',
      delay: '5 min',
      estimatedArrival: '18:25',
      make: 'Tata Motors',
      model: 'Starbus Ultra',
      chassisNumber: 'DL1PC1234CH001',
      engineType: 'BS6 CNG',
      lastUpdated: new Date().toLocaleTimeString()
    },
    '543': {
      busNumber: '543',
      route: 'Anand Vihar - CP',
      operator: 'DTC',
      currentLocation: 'Laxmi Nagar',
      nextStop: 'Preet Vihar',
      status: 'Running on time',
      delay: '0 min',
      estimatedArrival: '19:15',
      make: 'Ashok Leyland',
      model: 'Viking 222',
      chassisNumber: '543CH002',
      engineType: 'BS6 Diesel',
      lastUpdated: new Date().toLocaleTimeString()
    }
  }
};

// Fetch live status using database
const fetchLiveStatus = async (transportType, vehicleNumber) => {
  try {
    if (transportType === 'train') {
      const train = await Train.findOne({ trainNumber: vehicleNumber });
      if (train) {
        return {
          trainName: train.trainName,
          trainNumber: train.trainNumber,
          currentStation: train.currentStation,
          nextStation: train.nextStation,
          status: train.status === 'Active' ? (train.currentDelay > 0 ? 'Delayed' : 'Running on time') : train.status,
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
      }
    } else if (transportType === 'bus') {
      const bus = await Bus.findOne({ busNumber: vehicleNumber });
      if (bus) {
        return {
          busNumber: bus.busNumber,
          route: bus.routeName,
          operator: bus.operator,
          currentLocation: bus.currentLocation,
          nextStop: bus.nextStop,
          status: bus.status === 'Active' ? (bus.currentDelay > 0 ? 'Delayed' : 'On route') : bus.status,
          delay: `${bus.currentDelay} min`,
          estimatedArrival: bus.arrivalTime,
          make: bus.make,
          model: bus.model,
          chassisNumber: bus.chassisNumber,
          engineType: bus.engineType,
          lastUpdated: new Date().toLocaleTimeString()
        };
      }
    }
    
    // Fallback to API service if not found in database
    if (transportType === 'train') {
      return await apiService.getTrainStatus(vehicleNumber);
    }
  } catch (error) {
    console.error('Database status fetch error:', error.message);
    // Fallback to mock data
    const statusData = mockLiveStatus[transportType];
    return statusData && statusData[vehicleNumber] ? statusData[vehicleNumber] : null;
  }
  
  return null;
};

// Parse fare queries with Hindi support
const parseFareQuery = (queryText) => {
  const lowerQuery = queryText.toLowerCase();
  
  // Check if it's a fare query (English + Hindi)
  const fareKeywords = [
    'fare', 'cost', 'price', 'ticket', 'charge', 'fee', 'rate',
    'किराया', 'दाम', 'कीमत', 'टिकट', 'शुल्क', 'फीस', 'दर'
  ];
  const isFareQuery = fareKeywords.some(keyword => lowerQuery.includes(keyword));
  
  if (!isFareQuery) return null;
  
  // Extract route information
  const routeInfo = parseRouteQuery(queryText);
  
  // Extract transport type (English + Hindi)
  let transportType = 'bus'; // default
  if (lowerQuery.includes('train') || lowerQuery.includes('railway') ||
      lowerQuery.includes('ट्रेन') || lowerQuery.includes('रेलवे')) {
    transportType = 'train';
  } else if (lowerQuery.includes('metro') || lowerQuery.includes('मेट्रो')) {
    transportType = 'metro';
  } else if (lowerQuery.includes('bus') || lowerQuery.includes('बस')) {
    transportType = 'bus';
  }
  
  // Extract class/type preferences
  let classType = null;
  if (transportType === 'train') {
    if (lowerQuery.includes('sleeper')) classType = 'sleeper';
    else if (lowerQuery.includes('3ac') || lowerQuery.includes('3 ac')) classType = '3ac';
    else if (lowerQuery.includes('2ac') || lowerQuery.includes('2 ac')) classType = '2ac';
    else if (lowerQuery.includes('1ac') || lowerQuery.includes('1 ac')) classType = '1ac';
  } else if (transportType === 'bus') {
    if (lowerQuery.includes('ordinary')) classType = 'ordinary';
    else if (lowerQuery.includes('deluxe')) classType = 'deluxe';
    else if (lowerQuery.includes('ac')) classType = 'ac';
    else if (lowerQuery.includes('volvo')) classType = 'volvo';
  }
  
  return { transportType, source: routeInfo?.source, destination: routeInfo?.destination, classType };
};

// Find fare information from database
const findFareInfo = async (source, destination, transportType, classType) => {
  try {
    if (transportType === 'metro') {
      // Keep metro data as mock since it's city-specific
      const fareData = mockTransportData.fares[transportType];
      const routeKey = source?.toLowerCase() || destination?.toLowerCase();
      if (routeKey && fareData[routeKey]) {
        return { routeKey, fareInfo: fareData[routeKey] };
      }
      return null;
    }
    
    if (transportType === 'train') {
      const trains = await Train.find({
        source: new RegExp(source, 'i'),
        destination: new RegExp(destination, 'i'),
        status: 'Active'
      }).limit(3);
      
      if (trains.length > 0) {
        const fareInfo = {};
        trains.forEach(train => {
          train.classes.forEach(cls => {
            fareInfo[cls.type.toLowerCase()] = cls.fare;
          });
        });
        fareInfo.classes = trains[0].classes.map(cls => cls.type);
        
        return { routeKey: `${source}-${destination}`, fareInfo };
      }
    } else if (transportType === 'bus') {
      const buses = await Bus.find({
        source: new RegExp(source, 'i'),
        destination: new RegExp(destination, 'i'),
        status: 'Active'
      }).limit(3);
      
      if (buses.length > 0) {
        const fareInfo = {};
        const busTypes = [...new Set(buses.map(bus => bus.busType))];
        
        busTypes.forEach(type => {
          const bus = buses.find(b => b.busType === type);
          if (bus) {
            fareInfo[type.toLowerCase()] = bus.fare;
          }
        });
        fareInfo.types = busTypes;
        
        return { routeKey: `${source}-${destination}`, fareInfo };
      }
    }
    
    // Fallback to mock data
    const fareData = mockTransportData.fares[transportType];
    if (!fareData) return null;
    
    let routeKey = null;
    if (source && destination) {
      routeKey = `${source.toLowerCase()}-${destination.toLowerCase()}`;
      if (!fareData[routeKey]) {
        routeKey = `${destination.toLowerCase()}-${source.toLowerCase()}`;
      }
    }
    
    if (routeKey && fareData[routeKey]) {
      return { routeKey, fareInfo: fareData[routeKey] };
    }
    
    return null;
  } catch (error) {
    console.error('Database fare search error:', error);
    return null;
  }
};

// Parse query for route information with Hindi support
const parseRouteQuery = (queryText) => {
  const lowerQuery = queryText.toLowerCase();
  
  // Extract source and destination (English + Hindi)
  const fromMatch = lowerQuery.match(/from\s+(\w+)/) || lowerQuery.match(/से\s+(\w+)/);
  const toMatch = lowerQuery.match(/to\s+(\w+)/) || lowerQuery.match(/तक\s+(\w+)/);
  
  // Alternative patterns
  const betweenMatch = lowerQuery.match(/(\w+)\s+to\s+(\w+)/);
  
  let source = null, destination = null;
  
  if (fromMatch && toMatch) {
    source = fromMatch[1];
    destination = toMatch[1];
  } else if (betweenMatch) {
    source = betweenMatch[1];
    destination = betweenMatch[2];
  }
  
  // Extract time preferences (English + Hindi)
  const timeKeywords = {
    morning: ['morning', 'early', 'dawn', 'सुबह', 'प्रातः', 'सवेरे'],
    afternoon: ['afternoon', 'noon', 'day', 'दोपहर', 'दिन', 'मध्याह्न'],
    evening: ['evening', 'night', 'late', 'शाम', 'रात', 'देर से'],
    next: ['next', 'upcoming', 'soon', 'अगला', 'आने वाला', 'जल्दी']
  };
  
  let timePreference = 'any';
  for (const [time, keywords] of Object.entries(timeKeywords)) {
    if (keywords.some(keyword => lowerQuery.includes(keyword))) {
      timePreference = time;
      break;
    }
  }
  
  return { source, destination, timePreference };
};

// Find matching routes from database
const findRoutes = async (source, destination, transportType) => {
  if (!source || !destination) return [];
  
  try {
    let routes = [];
    
    if (transportType === 'train') {
      const trains = await Train.find({
        source: new RegExp(source, 'i'),
        destination: new RegExp(destination, 'i'),
        status: 'Active'
      }).limit(5);
      
      routes = trains.map(train => ({
        from: train.source,
        to: train.destination,
        schedules: [{
          time: train.departureTime,
          duration: train.duration,
          fare: train.classes[0]?.fare || '₹500',
          trainName: train.trainName,
          trainNumber: train.trainNumber,
          operator: train.operator
        }]
      }));
    } else if (transportType === 'bus') {
      const buses = await Bus.find({
        source: new RegExp(source, 'i'),
        destination: new RegExp(destination, 'i'),
        status: 'Active'
      }).limit(5);
      
      routes = buses.map(bus => ({
        from: bus.source,
        to: bus.destination,
        schedules: [{
          time: bus.departureTime,
          duration: bus.duration,
          fare: bus.fare,
          operator: bus.operator,
          busType: bus.busType
        }]
      }));
    }
    
    return routes;
  } catch (error) {
    console.error('Database route search error:', error);
    // Fallback to mock data if database fails
    const routes = mockTransportData.routes[transportType] || [];
    return routes.filter(route => 
      route.from.toLowerCase() === source.toLowerCase() && 
      route.to.toLowerCase() === destination.toLowerCase()
    );
  }
};

// Voice query processing endpoint
app.post('/api/query', async (req, res) => {
  const { query, context } = req.body;
  
  if (!query) {
    return res.status(400).json({
      error: 'Query is required',
      message: 'Please provide a voice query'
    });
  }

  // Check for quick commands
  const isQuickCommand = (queryText) => {
    const quickCommands = [
      'repeat', 'repeat that', 'say again', 'दोहराएं', 'फिर से कहें',
      'clear', 'clear screen', 'clean', 'साफ करें', 'क्लियर',
      'new search', 'fresh start', 'start over', 'नई खोज', 'नया खोज'
    ];
    return quickCommands.some(command => queryText.toLowerCase().includes(command));
  };

  // Process quick commands
  const processQuickCommand = (queryText) => {
    const lowerQuery = queryText.toLowerCase();
    
    if (lowerQuery.includes('repeat') || lowerQuery.includes('दोहराएं')) {
      return {
        type: 'command',
        data: {
          type: 'command',
          command: 'repeat',
          message: 'Repeat command executed',
          action: 'replay_audio'
        },
        response: 'Repeating last response'
      };
    }
    
    if (lowerQuery.includes('clear') || lowerQuery.includes('साफ करें')) {
      return {
        type: 'command',
        data: {
          type: 'command',
          command: 'clear',
          message: 'Screen cleared',
          action: 'clear_screen'
        },
        response: 'Screen cleared'
      };
    }
    
    if (lowerQuery.includes('new search') || lowerQuery.includes('नई खोज')) {
      return {
        type: 'command',
        data: {
          type: 'command',
          command: 'new_search',
          message: 'Starting new search',
          action: 'reset_all'
        },
        response: 'Starting fresh search'
      };
    }
    
    return null;
  };

  // Check for contextual queries
  const isContextualQuery = (queryText) => {
    const contextKeywords = [
      'what about', 'how about', 'at night', 'in morning', 'evening', 'afternoon',
      'same route', 'same destination', 'that route', 'there',
      'क्या होगा', 'रात में', 'सुबह', 'शाम', 'वही रूट', 'वहाँ'
    ];
    return contextKeywords.some(keyword => queryText.toLowerCase().includes(keyword));
  };

  // Process contextual query
  const processContextualQuery = (queryText, previousContext) => {
    if (!previousContext) return null;
    
    const lowerQuery = queryText.toLowerCase();
    let newTimePreference = 'any';
    
    if (lowerQuery.includes('night') || lowerQuery.includes('रात')) {
      newTimePreference = 'evening';
    } else if (lowerQuery.includes('morning') || lowerQuery.includes('सुबह')) {
      newTimePreference = 'morning';
    } else if (lowerQuery.includes('afternoon') || lowerQuery.includes('दोपहर')) {
      newTimePreference = 'afternoon';
    } else if (lowerQuery.includes('evening') || lowerQuery.includes('शाम')) {
      newTimePreference = 'evening';
    }
    
    return {
      source: previousContext.source,
      destination: previousContext.destination,
      transportType: previousContext.transportType,
      timePreference: newTimePreference,
      isContextual: true
    };
  };

  // Process query and determine transport type
  const processQuery = async (queryText) => {
    const lowerQuery = queryText.toLowerCase();
    
    // Use NLP service for complex query understanding
    const parsedQuery = await nlpService.parseQuery(queryText);
    console.log('🤖 NLP Parsed Query:', parsedQuery);
    
    // Check for quick commands first
    if (isQuickCommand(queryText)) {
      return processQuickCommand(queryText);
    }
    
    // Check if this is a contextual query
    if (context && isContextualQuery(queryText)) {
      const contextualInfo = processContextualQuery(queryText, context);
      if (contextualInfo && contextualInfo.source && contextualInfo.destination) {
        const routes = await findRoutes(contextualInfo.source, contextualInfo.destination, contextualInfo.transportType);
        
        if (routes.length > 0) {
          const route = routes[0];
          let schedules = route.schedules;
          
          if (contextualInfo.timePreference === 'morning') {
            schedules = schedules.filter(s => parseInt(s.time.split(':')[0]) < 12);
          } else if (contextualInfo.timePreference === 'afternoon') {
            schedules = schedules.filter(s => {
              const hour = parseInt(s.time.split(':')[0]);
              return hour >= 12 && hour < 18;
            });
          } else if (contextualInfo.timePreference === 'evening') {
            schedules = schedules.filter(s => parseInt(s.time.split(':')[0]) >= 18);
          }
          
          const selectedSchedule = schedules[0] || route.schedules[0];
          
          return {
            type: 'route',
            data: {
              type: 'route',
              transportType: contextualInfo.transportType,
              source: contextualInfo.source,
              destination: contextualInfo.destination,
              route: `${contextualInfo.source.charAt(0).toUpperCase() + contextualInfo.source.slice(1)} → ${contextualInfo.destination.charAt(0).toUpperCase() + contextualInfo.destination.slice(1)}`,
              schedule: selectedSchedule,
              allSchedules: schedules.length > 1 ? schedules.slice(0, 3) : [selectedSchedule],
              timePreference: contextualInfo.timePreference,
              isLive: false,
              isContextual: true
            },
            response: `Found ${contextualInfo.timePreference !== 'any' ? contextualInfo.timePreference + ' ' : ''}${contextualInfo.transportType} schedule using previous context`,
            context: {
              source: contextualInfo.source,
              destination: contextualInfo.destination,
              transportType: contextualInfo.transportType,
              lastQuery: queryText
            }
          };
        }
      }
    }
    
    // Parse route information
    const routeInfo = parseRouteQuery(queryText);
    
    // Check if it's a status query first
    const statusQuery = parseStatusQuery(queryText);
    if (statusQuery && statusQuery.vehicleNumber) {
      try {
        const statusData = await fetchLiveStatus(statusQuery.transportType, statusQuery.vehicleNumber);
        
        if (statusData) {
          return {
            type: 'status',
            data: {
              type: 'status',
              transportType: statusQuery.transportType,
              ...statusData,
              isLive: true
            },
            response: `Found live ${statusQuery.transportType} status for ${statusQuery.vehicleNumber}`
          };
        } else {
          return {
            type: 'no-status',
            data: {
              type: 'no-status',
              message: `No live status available for ${statusQuery.transportType} ${statusQuery.vehicleNumber}`,
              suggestions: [
                'Check the vehicle number',
                'Try a different train/bus number',
                'Ensure the service is currently running'
              ]
            },
            response: 'Sorry, no live status found'
          };
        }
      } catch (error) {
        return {
          type: 'status-error',
          data: {
            type: 'status-error',
            message: 'Unable to fetch live status at the moment',
            suggestions: ['Please try again later', 'Check your internet connection']
          },
          response: 'Status service temporarily unavailable'
        };
      }
    }
    
    // Check if it's a fare query
    const fareQuery = parseFareQuery(queryText);
    if (fareQuery) {
      const fareResult = await findFareInfo(fareQuery.source, fareQuery.destination, fareQuery.transportType, fareQuery.classType);
      
      if (fareResult) {
        const { routeKey, fareInfo } = fareResult;
        
        if (fareQuery.transportType === 'metro') {
          return {
            type: 'fare',
            data: {
              type: 'fare',
              transportType: fareQuery.transportType,
              city: fareQuery.source || fareQuery.destination,
              fareInfo,
              route: `${fareQuery.source || fareQuery.destination} Metro`
            },
            response: `Found metro fare information for ${fareQuery.source || fareQuery.destination}`
          };
        } else {
          const route = `${fareQuery.source} → ${fareQuery.destination}`;
          let specificFare = null;
          
          if (fareQuery.classType && fareInfo[fareQuery.classType]) {
            specificFare = {
              class: fareQuery.classType,
              fare: fareInfo[fareQuery.classType]
            };
          }
          
          return {
            type: 'fare',
            data: {
              type: 'fare',
              transportType: fareQuery.transportType,
              route,
              fareInfo,
              specificFare,
              source: fareQuery.source,
              destination: fareQuery.destination
            },
            response: `Found ${fareQuery.transportType} fare information from ${fareQuery.source} to ${fareQuery.destination}`
          };
        }
      } else {
        return {
          type: 'no-fare',
          data: {
            type: 'no-fare',
            message: `No fare information available for ${fareQuery.transportType} ${fareQuery.source ? `from ${fareQuery.source}` : ''} ${fareQuery.destination ? `to ${fareQuery.destination}` : ''}`,
            suggestions: ['Try different cities', 'Check available routes', 'Ask for general fare information']
          },
          response: 'Sorry, no fare information found'
        };
      }
    }
    
    // Handle intelligent route queries using NLP
    if (parsedQuery.queryType === 'route' && parsedQuery.destination) {
      let transportType = parsedQuery.transportType === 'any' ? 'bus' : parsedQuery.transportType;
      let source = parsedQuery.source === 'current_location' ? 'current' : parsedQuery.source;
      let destination = parsedQuery.destination;
      
      // Find and rank routes using recommendation service
      let routes = await findRoutes(source, destination, transportType);
      
      // If no direct routes found, generate multi-modal options
      if (routes.length === 0) {
        routes = routeRecommendationService.generateMultiModalRoutes(source, destination);
      }
      
      if (routes.length > 0) {
        // Use recommendation service to rank routes
        const rankedRoutes = routeRecommendationService.rankRoutes(routes, parsedQuery.priority);
        console.log('🎯 Route Rankings:', rankedRoutes.map(r => ({ 
          id: r.id || 'route', 
          score: r.score?.toFixed(1), 
          recommendation: r.recommendation 
        })));
        
        const route = rankedRoutes[0];
        let schedules = route.schedules;
        
        // Filter by time preference
        if (parsedQuery.timePreference === 'morning') {
          schedules = schedules.filter(s => parseInt(s.time.split(':')[0]) < 12);
        } else if (parsedQuery.timePreference === 'afternoon') {
          schedules = schedules.filter(s => {
            const hour = parseInt(s.time.split(':')[0]);
            return hour >= 12 && hour < 18;
          });
        } else if (parsedQuery.timePreference === 'evening' || parsedQuery.timePreference === 'night') {
          schedules = schedules.filter(s => parseInt(s.time.split(':')[0]) >= 18);
        }
        
        const selectedSchedule = schedules[0] || route.schedules[0];
        
        return {
          type: 'route',
          data: {
            type: 'route',
            transportType,
            source: source,
            destination: destination,
            route: `${source.charAt(0).toUpperCase() + source.slice(1)} → ${destination.charAt(0).toUpperCase() + destination.slice(1)}`,
            schedule: selectedSchedule,
            allSchedules: schedules.length > 1 ? schedules.slice(0, 3) : [selectedSchedule],
            timePreference: parsedQuery.timePreference,
            priority: parsedQuery.priority,
            isLive: false,
            aiParsed: true,
            recommendation: route.recommendation,
            score: route.score?.toFixed(1),
            rankedRoutes: rankedRoutes.slice(0, 3).map(r => ({
              type: r.type,
              duration: r.schedules[0]?.duration,
              fare: r.schedules[0]?.fare,
              recommendation: r.recommendation,
              score: r.score?.toFixed(1)
            }))
          },
          response: nlpService.generateResponse(parsedQuery, selectedSchedule),
          context: {
            source: source,
            destination: destination,
            transportType,
            lastQuery: queryText
          }
        };
      }
    }
    
    // Check if it's a route search query (fallback)
    if (routeInfo.source && routeInfo.destination) {
      let transportType = 'bus'; // default
      
      if (lowerQuery.includes('train') || lowerQuery.includes('railway')) {
        transportType = 'train';
      } else if (lowerQuery.includes('bus')) {
        transportType = 'bus';
      }
      
      // Try to get live route data first
      let liveRouteData = null;
      try {
        if (transportType === 'bus') {
          liveRouteData = await apiService.getBusRoutes(routeInfo.source, routeInfo.destination);
        } else if (transportType === 'train') {
          liveRouteData = await apiService.getTransitDirections(routeInfo.source, routeInfo.destination);
        }
      } catch (error) {
        console.error('Live route data error:', error.message);
      }
      
      // Use live data if available
      if (liveRouteData && liveRouteData.length > 0) {
        const liveRoute = Array.isArray(liveRouteData) ? liveRouteData[0] : liveRouteData;
        
        return {
          type: 'route',
          data: {
            type: 'route',
            transportType,
            source: routeInfo.source,
            destination: routeInfo.destination,
            route: `${routeInfo.source.charAt(0).toUpperCase() + routeInfo.source.slice(1)} → ${routeInfo.destination.charAt(0).toUpperCase() + routeInfo.destination.slice(1)}`,
            schedule: {
              time: liveRoute.departure || '14:30',
              duration: liveRoute.duration || '2h 30m',
              fare: liveRoute.fare || '₹450',
              operator: liveRoute.operator || 'Live Service'
            },
            allSchedules: Array.isArray(liveRouteData) ? liveRouteData.slice(0, 3).map(route => ({
              time: route.departure || '14:30',
              duration: route.duration || '2h 30m',
              fare: route.fare || '₹450',
              operator: route.operator || 'Live Service'
            })) : [{
              time: liveRoute.departure || '14:30',
              duration: liveRoute.duration || '2h 30m',
              fare: liveRoute.fare || '₹450',
              operator: liveRoute.operator || 'Live Service'
            }],
            timePreference: routeInfo.timePreference,
            isLive: true
          },
          response: `Found live ${transportType} schedule from ${routeInfo.source} to ${routeInfo.destination}`,
          context: {
            source: routeInfo.source,
            destination: routeInfo.destination,
            transportType,
            lastQuery: queryText
          }
        };
      }
      
      // Fallback to mock data
      const routes = await findRoutes(routeInfo.source, routeInfo.destination, transportType);
      
      if (routes.length > 0) {
        const route = routes[0];
        let schedules = route.schedules;
        
        // Filter by time preference
        if (routeInfo.timePreference === 'morning') {
          schedules = schedules.filter(s => parseInt(s.time.split(':')[0]) < 12);
        } else if (routeInfo.timePreference === 'afternoon') {
          schedules = schedules.filter(s => {
            const hour = parseInt(s.time.split(':')[0]);
            return hour >= 12 && hour < 18;
          });
        } else if (routeInfo.timePreference === 'evening') {
          schedules = schedules.filter(s => parseInt(s.time.split(':')[0]) >= 18);
        }
        
        // Get next available or first schedule
        const selectedSchedule = schedules[0] || route.schedules[0];
        
        return {
          type: 'route',
          data: {
            type: 'route',
            transportType,
            source: routeInfo.source,
            destination: routeInfo.destination,
            route: `${routeInfo.source.charAt(0).toUpperCase() + routeInfo.source.slice(1)} → ${routeInfo.destination.charAt(0).toUpperCase() + routeInfo.destination.slice(1)}`,
            schedule: selectedSchedule,
            allSchedules: schedules.length > 1 ? schedules.slice(0, 3) : [selectedSchedule],
            timePreference: routeInfo.timePreference,
            isLive: false
          },
          response: `Found ${transportType} schedule from ${routeInfo.source} to ${routeInfo.destination} (cached data)`,
          context: {
            source: routeInfo.source,
            destination: routeInfo.destination,
            transportType,
            lastQuery: queryText
          }
        };
      } else {
        return {
          type: 'no-route',
          data: {
            type: 'no-route',
            message: `No ${transportType} routes found from ${routeInfo.source} to ${routeInfo.destination}`,
            suggestions: ['Try different cities', 'Check spelling of city names', 'Try bus or train alternatives']
          },
          response: `Sorry, no routes found for your search`
        };
      }
    }
    
    if (lowerQuery.includes('train') || lowerQuery.includes('railway') || /\d{5}/.test(lowerQuery)) {
      return {
        type: 'train',
        data: {
          type: 'train',
          trainName: 'Rajdhani Express',
          trainNumber: '12001',
          route: 'New Delhi - Mumbai Central',
          currentLocation: 'Kota Junction',
          currentStatus: 'Running on time',
          delay: '0 min',
          departureTime: '16:55',
          arrivalTime: '08:35',
          fare: '₹2,540'
        },
        response: 'Found train information'
      };
    }
    
    if (lowerQuery.includes('metro') || lowerQuery.includes('delhi metro')) {
      return {
        type: 'metro',
        data: {
          type: 'metro',
          lineName: 'Blue Line',
          route: 'Dwarka Sector 21 - Noida Electronic City',
          nextTrain: '3 minutes',
          currentStatus: 'Normal service',
          stations: ['Rajiv Chowk', 'Connaught Place', 'Barakhamba Road'],
          timing: '05:30 - 23:00',
          fare: '₹10 - ₹60'
        },
        response: 'Found Delhi Metro information'
      };
    }
    
    if (lowerQuery.includes('bus') || lowerQuery.includes('dtc')) {
      return {
        type: 'bus',
        data: {
          type: 'bus',
          busNumber: '543',
          route: 'ISBT Kashmere Gate - Nehru Place',
          nextBus: '8 minutes',
          currentStatus: 'On route',
          stops: ['Red Fort', 'ITO', 'India Gate'],
          timing: '05:00 - 23:30',
          fare: '₹5 - ₹25'
        },
        response: 'Found bus route information'
      };
    }
    
    // Default response
    return {
      type: 'general',
      data: {
        type: 'general',
        message: 'Transport information available',
        suggestions: [
          'Try: "Train status 12001" or "ट्रेन स्टेटस 12001"',
          'Try: "Bus status DL1PC1234" or "बस स्टेटस DL1PC1234"',
          'Ask: "Where is train 12951" or "ट्रेन 12951 कहाँ है"',
          'Ask about live running status in English or Hindi'
        ]
      },
      response: 'General transport assistance available'
    };
  };

  const result = await processQuery(query);
  
  res.json({
    query,
    response: result.response,
    data: [result.data],
    timestamp: new Date().toISOString(),
    source: 'VocalRoute API'
  });
});

// Location detection endpoint
app.get('/api/location', async (req, res) => {
  try {
    const clientIP = req.ip || req.connection.remoteAddress || '127.0.0.1';
    console.log('🌍 Location request from IP:', clientIP);
    
    const location = await locationService.getLocationFromIP(clientIP);
    const nearbyStations = await locationService.getNearestStations(location.lat, location.lon);
    
    res.json({
      location,
      nearbyStations,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Location detection error:', error);
    
    // Always return a valid response with default location
    const defaultLocation = {
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      lat: 28.6139,
      lon: 77.2090,
      source: 'default'
    };
    
    const nearbyStations = await locationService.getNearestStations(28.6139, 77.2090);
    
    res.json({
      location: defaultLocation,
      nearbyStations,
      timestamp: new Date().toISOString()
    });
  }
});

// Nearby stations endpoint
app.post('/api/nearby', async (req, res) => {
  try {
    const { lat, lon, type } = req.body;
    console.log('📍 Nearby stations request:', { lat, lon, type });
    
    if (!lat || !lon) {
      return res.status(400).json({
        error: 'Coordinates required',
        message: 'Please provide latitude and longitude'
      });
    }
    
    const nearbyStations = await locationService.getNearestStations(lat, lon, type);
    const city = await locationService.getCityFromCoordinates(lat, lon);
    
    res.json({
      city,
      coordinates: { lat, lon },
      nearbyStations,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Nearby stations error:', error);
    
    // Return mock data instead of error
    const mockStations = locationService.getMockNearbyStations(lat, lon, type);
    
    res.json({
      city: 'Delhi',
      coordinates: { lat, lon },
      nearbyStations: mockStations,
      timestamp: new Date().toISOString()
    });
  }
});

// Notification endpoints
app.post('/api/notifications/email', async (req, res) => {
  const { type, data } = req.body;
  
  if (!type || !data) {
    return res.status(400).json({
      error: 'Missing required fields',
      message: 'Type and data are required'
    });
  }
  
  try {
    let success = false;
    
    switch (type) {
      case 'delay':
        success = await emailService.sendDelayAlert(data.email, data.transport, data.delay);
        break;
      case 'route-available':
        success = await emailService.sendRouteAlert(data.email, data.route);
        break;
      case 'search-update':
        success = await emailService.sendSearchUpdateAlert(data.email, data.search, data.updates);
        break;
      default:
        return res.status(400).json({ error: 'Invalid notification type' });
    }
    
    res.json({ success, message: success ? 'Email sent' : 'Email failed' });
  } catch (error) {
    console.error('Email notification error:', error);
    res.status(500).json({ error: 'Email service error' });
  }
});

// Subscribe to notifications
app.post('/api/notifications/subscribe', (req, res) => {
  const { email, preferences } = req.body;
  
  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }
  
  // Store subscription (in production, save to database)
  const subscription = {
    email,
    preferences: preferences || { delays: true, routes: true, updates: true },
    timestamp: new Date().toISOString()
  };
  
  console.log('📧 New notification subscription:', subscription);
  
  res.json({ success: true, message: 'Subscribed to notifications' });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'Missing required fields',
      message: 'Name, email, and message are required'
    });
  }
  
  // Save contact message (in production, save to database)
  const contactData = {
    name,
    email,
    message,
    timestamp: new Date().toISOString(),
    id: Date.now().toString()
  };
  
  console.log('📧 New contact message:', contactData);
  
  // In production, you would save to database here
  // await saveContactMessage(contactData);
  
  res.json({
    success: true,
    message: 'Contact message received successfully',
    id: contactData.id
  });
});

app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to VocalRoute API',
    version: '1.0.0',
    endpoints: [
      'GET /api/health - Health check',
      'POST /api/query - Voice query processing',
      'GET /api/location - Auto-detect location',
      'POST /api/nearby - Find nearby stations',
      'POST /api/contact - Submit contact form',
      'POST /api/notifications/email - Send email notifications',
      'POST /api/notifications/subscribe - Subscribe to notifications',
      'POST /api/auth/register - User registration',
      'POST /api/auth/login - User login',
      'GET /api/auth/google - Google OAuth login',
      'GET /api/auth/profile - Get user profile',
      'PUT /api/auth/preferences - Update user preferences',
      'GET /api/transport/trains - Get all trains',
      'GET /api/transport/trains/:trainNumber - Get train by number',
      'GET /api/transport/trains/search/:source/:destination - Search trains by route',
      'GET /api/transport/trains/:trainNumber/status - Get train live status',
      'GET /api/transport/buses - Get all buses',
      'GET /api/transport/buses/:busNumber - Get bus by number',
      'GET /api/transport/buses/search/:source/:destination - Search buses by route',
      'GET /api/transport/buses/:busNumber/status - Get bus live status',
      'GET /api/transport/fare/:source/:destination - Get fare information',
      'GET /api/transport/nearby/:lat/:lon - Get nearby stations/stops'
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: 'The requested endpoint does not exist'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 VocalRoute Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${PORT}/api`);
});