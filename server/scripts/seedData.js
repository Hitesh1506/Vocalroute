const mongoose = require('mongoose');
const Train = require('../models/Train');
const Bus = require('../models/Bus');
require('dotenv').config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vocalroute');
    console.log('📊 MongoDB connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Train mock data (30+ entries)
const trainData = [
  {
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani Express',
    source: 'New Delhi',
    destination: 'Mumbai Central',
    departureTime: '16:55',
    arrivalTime: '08:35+1',
    duration: '15h 40m',
    classes: [
      { type: 'Sleeper', fare: '₹1,850', availableSeats: 72 },
      { type: '3AC', fare: '₹2,540', availableSeats: 64 },
      { type: '2AC', fare: '₹3,650', availableSeats: 46 },
      { type: '1AC', fare: '₹6,150', availableSeats: 18 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '16:55', platform: '16', distance: 0 },
      { stationName: 'Mathura Junction', arrivalTime: '18:03', departureTime: '18:05', platform: '3', distance: 145 },
      { stationName: 'Agra Cantt', arrivalTime: '18:35', departureTime: '18:37', platform: '1', distance: 188 },
      { stationName: 'Gwalior', arrivalTime: '19:48', departureTime: '19:50', platform: '4', distance: 319 },
      { stationName: 'Jhansi', arrivalTime: '21:20', departureTime: '21:25', platform: '2', distance: 415 },
      { stationName: 'Bhopal', arrivalTime: '23:55', departureTime: '00:05+1', platform: '6', distance: 707 },
      { stationName: 'Vadodara Junction', arrivalTime: '04:13+1', departureTime: '04:18+1', platform: '5', distance: 1240 },
      { stationName: 'Mumbai Central', arrivalTime: '08:35+1', platform: '9', distance: 1384 }
    ],
    frequency: 'Daily',
    status: 'Active',
    currentDelay: 15,
    currentStation: 'Vadodara Junction',
    nextStation: 'Mumbai Central',
    platform: '16',
    operator: 'Indian Railways',
    make: 'ICF',
    model: 'LHB Rake',
    coachType: 'LHB',
    engineType: 'WAP-7 Electric'
  },
  {
    trainNumber: '12002',
    trainName: 'Bhopal Shatabdi Express',
    source: 'New Delhi',
    destination: 'Bhopal',
    departureTime: '06:00',
    arrivalTime: '14:05',
    duration: '8h 05m',
    classes: [
      { type: 'CC', fare: '₹1,520', availableSeats: 78 },
      { type: 'EC', fare: '₹2,890', availableSeats: 20 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '06:00', platform: '2', distance: 0 },
      { stationName: 'Agra Cantt', arrivalTime: '08:10', departureTime: '08:12', platform: '4', distance: 188 },
      { stationName: 'Gwalior', arrivalTime: '09:23', departureTime: '09:25', platform: '1', distance: 319 },
      { stationName: 'Jhansi', arrivalTime: '10:55', departureTime: '11:00', platform: '3', distance: 415 },
      { stationName: 'Bhopal', arrivalTime: '14:05', platform: '1', distance: 707 }
    ],
    frequency: 'Daily except Sunday',
    status: 'Active',
    currentDelay: 0,
    currentStation: 'Gwalior',
    nextStation: 'Jhansi',
    platform: '2',
    operator: 'Indian Railways',
    make: 'ICF',
    model: 'Shatabdi Rake',
    coachType: 'LHB',
    engineType: 'WAP-5 Electric'
  },
  {
    trainNumber: '12007',
    trainName: 'Chennai Shatabdi Express',
    source: 'Bangalore City',
    destination: 'Chennai Central',
    departureTime: '06:00',
    arrivalTime: '10:45',
    duration: '4h 45m',
    classes: [
      { type: 'CC', fare: '₹680', availableSeats: 75 },
      { type: 'EC', fare: '₹1,290', availableSeats: 18 }
    ],
    stations: [
      { stationName: 'Bangalore City', departureTime: '06:00', platform: '9', distance: 0 },
      { stationName: 'Krishnarajapuram', arrivalTime: '06:18', departureTime: '06:20', platform: '2', distance: 15 },
      { stationName: 'Kolar Gold Fields', arrivalTime: '07:03', departureTime: '07:05', platform: '1', distance: 68 },
      { stationName: 'Jolarpettai', arrivalTime: '08:13', departureTime: '08:15', platform: '3', distance: 148 },
      { stationName: 'Katpadi Junction', arrivalTime: '09:28', departureTime: '09:30', platform: '4', distance: 212 },
      { stationName: 'Chennai Central', arrivalTime: '10:45', platform: '7', distance: 362 }
    ],
    frequency: 'Daily except Wednesday',
    status: 'Active',
    currentDelay: 5,
    currentStation: 'Katpadi Junction',
    nextStation: 'Chennai Central',
    platform: '9',
    operator: 'Indian Railways',
    make: 'ICF',
    model: 'Shatabdi Rake',
    coachType: 'ICF',
    engineType: 'WAP-4 Electric'
  },
  {
    trainNumber: '12639',
    trainName: 'Brindavan Express',
    source: 'Bangalore City',
    destination: 'Chennai Central',
    departureTime: '15:30',
    arrivalTime: '21:00',
    duration: '5h 30m',
    classes: [
      { type: 'Sleeper', fare: '₹450', availableSeats: 72 },
      { type: '3AC', fare: '₹680', availableSeats: 64 },
      { type: '2AC', fare: '₹950', availableSeats: 46 }
    ],
    stations: [
      { stationName: 'Bangalore City', departureTime: '15:30', platform: '10', distance: 0 },
      { stationName: 'Krishnarajapuram', arrivalTime: '15:48', departureTime: '15:50', platform: '1', distance: 15 },
      { stationName: 'Kolar Gold Fields', arrivalTime: '16:33', departureTime: '16:35', platform: '2', distance: 68 },
      { stationName: 'Jolarpettai', arrivalTime: '17:43', departureTime: '17:45', platform: '1', distance: 148 },
      { stationName: 'Katpadi Junction', arrivalTime: '18:58', departureTime: '19:00', platform: '2', distance: 212 },
      { stationName: 'Chennai Central', arrivalTime: '21:00', platform: '8', distance: 362 }
    ],
    frequency: 'Daily',
    status: 'Active',
    currentDelay: 10,
    currentStation: 'Jolarpettai',
    nextStation: 'Katpadi Junction',
    platform: '10',
    operator: 'Indian Railways',
    make: 'ICF',
    model: 'Express Rake',
    coachType: 'ICF',
    engineType: 'WAP-4 Electric'
  },
  {
    trainNumber: '12979',
    trainName: 'Jaipur Superfast Express',
    source: 'New Delhi',
    destination: 'Jaipur',
    departureTime: '19:15',
    arrivalTime: '23:45',
    duration: '4h 30m',
    classes: [
      { type: 'Sleeper', fare: '₹280', availableSeats: 72 },
      { type: '3AC', fare: '₹420', availableSeats: 64 },
      { type: '2AC', fare: '₹580', availableSeats: 46 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '19:15', platform: '14', distance: 0 },
      { stationName: 'Gurgaon', arrivalTime: '19:45', departureTime: '19:47', platform: '2', distance: 32 },
      { stationName: 'Rewari', arrivalTime: '20:35', departureTime: '20:37', platform: '1', distance: 82 },
      { stationName: 'Alwar', arrivalTime: '21:28', departureTime: '21:30', platform: '3', distance: 150 },
      { stationName: 'Jaipur', arrivalTime: '23:45', platform: '4', distance: 308 }
    ],
    frequency: 'Daily',
    status: 'Active',
    currentDelay: 0,
    currentStation: 'Alwar',
    nextStation: 'Jaipur',
    platform: '14',
    operator: 'Indian Railways',
    make: 'ICF',
    model: 'Superfast Rake',
    coachType: 'LHB',
    engineType: 'WAP-7 Electric'
  }
];

// Add 25 more train entries
const additionalTrains = [
  {
    trainNumber: '12953',
    trainName: 'August Kranti Rajdhani',
    source: 'Mumbai Central',
    destination: 'New Delhi',
    departureTime: '17:00',
    arrivalTime: '09:55+1',
    duration: '16h 55m',
    classes: [
      { type: '3AC', fare: '₹2,540', availableSeats: 64 },
      { type: '2AC', fare: '₹3,650', availableSeats: 46 },
      { type: '1AC', fare: '₹6,150', availableSeats: 18 }
    ],
    stations: [
      { stationName: 'Mumbai Central', departureTime: '17:00', platform: '8', distance: 0 },
      { stationName: 'Vadodara Junction', arrivalTime: '20:43', departureTime: '20:48', platform: '4', distance: 144 },
      { stationName: 'Ratlam Junction', arrivalTime: '23:25', departureTime: '23:30', platform: '2', distance: 357 },
      { stationName: 'Kota Junction', arrivalTime: '02:40+1', departureTime: '02:50+1', platform: '1', distance: 645 },
      { stationName: 'New Delhi', arrivalTime: '09:55+1', platform: '16', distance: 1384 }
    ],
    frequency: 'Daily',
    status: 'Active',
    currentDelay: 20,
    currentStation: 'Kota Junction',
    nextStation: 'New Delhi',
    platform: '8',
    operator: 'Indian Railways'
  },
  {
    trainNumber: '12019',
    trainName: 'Howrah Shatabdi Express',
    source: 'New Delhi',
    destination: 'Howrah',
    departureTime: '06:10',
    arrivalTime: '22:05',
    duration: '15h 55m',
    classes: [
      { type: 'CC', fare: '₹1,850', availableSeats: 75 },
      { type: 'EC', fare: '₹3,520', availableSeats: 20 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '06:10', platform: '3', distance: 0 },
      { stationName: 'Aligarh Junction', arrivalTime: '08:28', departureTime: '08:30', platform: '5', distance: 130 },
      { stationName: 'Kanpur Central', arrivalTime: '11:40', departureTime: '11:45', platform: '2', distance: 441 },
      { stationName: 'Allahabad Junction', arrivalTime: '13:55', departureTime: '14:00', platform: '10', distance: 634 },
      { stationName: 'Varanasi Junction', arrivalTime: '16:45', departureTime: '16:55', platform: '9', distance: 764 },
      { stationName: 'Howrah', arrivalTime: '22:05', platform: '23', distance: 1441 }
    ],
    frequency: 'Daily except Friday',
    status: 'Active',
    currentDelay: 0,
    currentStation: 'Varanasi Junction',
    nextStation: 'Howrah',
    platform: '3',
    operator: 'Indian Railways'
  },
  {
    trainNumber: '12301',
    trainName: 'Howrah Rajdhani Express',
    source: 'New Delhi',
    destination: 'Howrah',
    departureTime: '17:00',
    arrivalTime: '10:05+1',
    duration: '17h 05m',
    classes: [
      { type: '3AC', fare: '₹2,100', availableSeats: 64 },
      { type: '2AC', fare: '₹3,020', availableSeats: 46 },
      { type: '1AC', fare: '₹5,090', availableSeats: 18 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '17:00', platform: '4', distance: 0 },
      { stationName: 'Kanpur Central', arrivalTime: '21:40', departureTime: '21:45', platform: '1', distance: 441 },
      { stationName: 'Allahabad Junction', arrivalTime: '23:55', departureTime: '00:00+1', platform: '8', distance: 634 },
      { stationName: 'Mughal Sarai', arrivalTime: '02:03+1', departureTime: '02:13+1', platform: '4', distance: 764 },
      { stationName: 'Howrah', arrivalTime: '10:05+1', platform: '9', distance: 1441 }
    ],
    frequency: 'Daily',
    status: 'Active',
    currentDelay: 5,
    currentStation: 'Allahabad Junction',
    nextStation: 'Mughal Sarai',
    platform: '4',
    operator: 'Indian Railways'
  },
  {
    trainNumber: '12423',
    trainName: 'Dibrugarh Rajdhani Express',
    source: 'New Delhi',
    destination: 'Dibrugarh',
    departureTime: '21:35',
    arrivalTime: '07:00+2',
    duration: '33h 25m',
    classes: [
      { type: '3AC', fare: '₹4,200', availableSeats: 64 },
      { type: '2AC', fare: '₹6,050', availableSeats: 46 },
      { type: '1AC', fare: '₹10,200', availableSeats: 18 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '21:35', platform: '15', distance: 0 },
      { stationName: 'Lucknow', arrivalTime: '03:15+1', departureTime: '03:25+1', platform: '6', distance: 506 },
      { stationName: 'Gonda Junction', arrivalTime: '05:28+1', departureTime: '05:30+1', platform: '2', distance: 640 },
      { stationName: 'Guwahati', arrivalTime: '20:20+1', departureTime: '20:40+1', platform: '1', distance: 1549 },
      { stationName: 'Dibrugarh', arrivalTime: '07:00+2', platform: '1', distance: 1943 }
    ],
    frequency: 'Bi-weekly',
    status: 'Active',
    currentDelay: 30,
    currentStation: 'Guwahati',
    nextStation: 'Dibrugarh',
    platform: '15',
    operator: 'Indian Railways'
  },
  {
    trainNumber: '12626',
    trainName: 'Kerala Express',
    source: 'New Delhi',
    destination: 'Thiruvananthapuram Central',
    departureTime: '11:55',
    arrivalTime: '11:00+2',
    duration: '47h 05m',
    classes: [
      { type: 'Sleeper', fare: '₹1,950', availableSeats: 72 },
      { type: '3AC', fare: '₹2,680', availableSeats: 64 },
      { type: '2AC', fare: '₹3,850', availableSeats: 46 }
    ],
    stations: [
      { stationName: 'New Delhi', departureTime: '11:55', platform: '12', distance: 0 },
      { stationName: 'Mathura Junction', arrivalTime: '13:03', departureTime: '13:05', platform: '2', distance: 145 },
      { stationName: 'Bhopal', arrivalTime: '22:10', departureTime: '22:20', platform: '3', distance: 707 },
      { stationName: 'Itarsi Junction', arrivalTime: '23:25', departureTime: '23:35', platform: '1', distance: 767 },
      { stationName: 'Nagpur', arrivalTime: '05:15+1', departureTime: '05:25+1', platform: '4', distance: 1067 },
      { stationName: 'Thiruvananthapuram Central', arrivalTime: '11:00+2', platform: '2', distance: 3149 }
    ],
    frequency: 'Daily',
    status: 'Active',
    currentDelay: 45,
    currentStation: 'Nagpur',
    nextStation: 'Thiruvananthapuram Central',
    platform: '12',
    operator: 'Indian Railways'
  }
];

// Continue with more trains to reach 30+
for (let i = 6; i <= 35; i++) {
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];
  const sourceCity = cities[Math.floor(Math.random() * cities.length)];
  let destCity = cities[Math.floor(Math.random() * cities.length)];
  while (destCity === sourceCity) {
    destCity = cities[Math.floor(Math.random() * cities.length)];
  }
  
  const trainNumber = `1${String(2000 + i).padStart(4, '0')}`;
  const trainNames = ['Express', 'Superfast', 'Mail', 'Passenger', 'Intercity'];
  const trainName = `${sourceCity} ${destCity} ${trainNames[Math.floor(Math.random() * trainNames.length)]}`;
  
  const depHour = Math.floor(Math.random() * 24);
  const depMin = Math.floor(Math.random() * 60);
  const departureTime = `${String(depHour).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`;
  
  const duration = `${Math.floor(Math.random() * 20) + 2}h ${Math.floor(Math.random() * 60)}m`;
  
  additionalTrains.push({
    trainNumber,
    trainName,
    source: sourceCity,
    destination: destCity,
    departureTime,
    arrivalTime: `${String((depHour + Math.floor(Math.random() * 12) + 1) % 24).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`,
    duration,
    classes: [
      { type: 'Sleeper', fare: `₹${Math.floor(Math.random() * 1000) + 300}`, availableSeats: Math.floor(Math.random() * 50) + 20 },
      { type: '3AC', fare: `₹${Math.floor(Math.random() * 1500) + 500}`, availableSeats: Math.floor(Math.random() * 40) + 20 },
      { type: '2AC', fare: `₹${Math.floor(Math.random() * 2000) + 800}`, availableSeats: Math.floor(Math.random() * 30) + 15 }
    ],
    stations: [
      { stationName: sourceCity, departureTime, platform: String(Math.floor(Math.random() * 10) + 1), distance: 0 },
      { stationName: destCity, arrivalTime: `${String((depHour + Math.floor(Math.random() * 12) + 1) % 24).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`, platform: String(Math.floor(Math.random() * 10) + 1), distance: Math.floor(Math.random() * 1000) + 100 }
    ],
    frequency: 'Daily',
    status: Math.random() > 0.1 ? 'Active' : 'Delayed',
    currentDelay: Math.floor(Math.random() * 60),
    currentStation: Math.random() > 0.5 ? sourceCity : destCity,
    nextStation: Math.random() > 0.5 ? sourceCity : destCity,
    platform: String(Math.floor(Math.random() * 10) + 1),
    operator: 'Indian Railways',
    make: Math.random() > 0.5 ? 'ICF' : 'BEML',
    model: Math.random() > 0.5 ? 'LHB Rake' : 'ICF Rake',
    coachType: Math.random() > 0.5 ? 'LHB' : 'ICF',
    engineType: ['WAP-7 Electric', 'WAP-5 Electric', 'WAP-4 Electric', 'WDM-3A Diesel'][Math.floor(Math.random() * 4)]
  });
}

// Bus mock data (30+ entries)
const busData = [
  {
    busNumber: 'DL1PC1234',
    routeName: 'ISBT Kashmere Gate - Nehru Place',
    source: 'ISBT Kashmere Gate',
    destination: 'Nehru Place',
    departureTime: '06:00',
    arrivalTime: '07:30',
    duration: '1h 30m',
    busType: 'AC',
    fare: '₹45',
    availableSeats: 35,
    totalSeats: 40,
    stops: [
      { stopName: 'ISBT Kashmere Gate', departureTime: '06:00', distance: 0 },
      { stopName: 'Red Fort', arrivalTime: '06:15', departureTime: '06:16', distance: 5 },
      { stopName: 'ITO', arrivalTime: '06:25', departureTime: '06:26', distance: 8 },
      { stopName: 'India Gate', arrivalTime: '06:35', departureTime: '06:36', distance: 12 },
      { stopName: 'Khan Market', arrivalTime: '06:45', departureTime: '06:46', distance: 15 },
      { stopName: 'AIIMS', arrivalTime: '07:00', departureTime: '07:01', distance: 18 },
      { stopName: 'Nehru Place', arrivalTime: '07:30', distance: 25 }
    ],
    frequency: 'Every 15 minutes',
    status: 'Active',
    currentDelay: 5,
    currentLocation: 'India Gate',
    nextStop: 'Khan Market',
    operator: 'DTC',
    amenities: ['AC', 'GPS Tracking', 'CCTV'],
    make: 'Tata Motors',
    model: 'Starbus Ultra',
    chassisNumber: 'DL1PC1234CH001',
    engineType: 'BS6 CNG'
  },
  {
    busNumber: 'MH12AB5678',
    routeName: 'Mumbai Central - Pune',
    source: 'Mumbai Central',
    destination: 'Pune',
    departureTime: '07:00',
    arrivalTime: '10:30',
    duration: '3h 30m',
    busType: 'Volvo',
    fare: '₹350',
    availableSeats: 28,
    totalSeats: 45,
    stops: [
      { stopName: 'Mumbai Central', departureTime: '07:00', distance: 0 },
      { stopName: 'Dadar', arrivalTime: '07:20', departureTime: '07:22', distance: 8 },
      { stopName: 'Thane', arrivalTime: '07:50', departureTime: '07:52', distance: 25 },
      { stopName: 'Kalyan', arrivalTime: '08:15', departureTime: '08:17', distance: 45 },
      { stopName: 'Lonavala', arrivalTime: '09:30', departureTime: '09:35', distance: 96 },
      { stopName: 'Pune', arrivalTime: '10:30', distance: 148 }
    ],
    frequency: 'Every 30 minutes',
    status: 'Active',
    currentDelay: 0,
    currentLocation: 'Lonavala',
    nextStop: 'Pune',
    operator: 'MSRTC',
    amenities: ['AC', 'WiFi', 'Charging Points', 'Entertainment System'],
    make: 'Volvo',
    model: 'B9R Multi-Axle',
    chassisNumber: 'MH12AB5678CH002',
    engineType: 'BS6 Diesel'
  },
  {
    busNumber: 'RJ14CD9012',
    routeName: 'Jaipur - Delhi',
    source: 'Jaipur',
    destination: 'Delhi',
    departureTime: '09:30',
    arrivalTime: '15:00',
    duration: '5h 30m',
    busType: 'Deluxe',
    fare: '₹450',
    availableSeats: 32,
    totalSeats: 40,
    stops: [
      { stopName: 'Jaipur Bus Stand', departureTime: '09:30', distance: 0 },
      { stopName: 'Shahpura', arrivalTime: '10:15', departureTime: '10:17', distance: 55 },
      { stopName: 'Alwar', arrivalTime: '11:30', departureTime: '11:35', distance: 150 },
      { stopName: 'Rewari', arrivalTime: '12:45', departureTime: '12:47', distance: 226 },
      { stopName: 'Gurgaon', arrivalTime: '14:15', departureTime: '14:17', distance: 276 },
      { stopName: 'Delhi ISBT', arrivalTime: '15:00', distance: 308 }
    ],
    frequency: 'Every hour',
    status: 'Active',
    currentDelay: 15,
    currentLocation: 'Alwar',
    nextStop: 'Rewari',
    operator: 'Rajasthan Roadways',
    amenities: ['AC', 'Reclining Seats', 'Reading Lights'],
    make: 'Ashok Leyland',
    model: 'Viking 222',
    chassisNumber: 'RJ14CD9012CH003',
    engineType: 'BS6 Diesel'
  },
  {
    busNumber: 'KA01EF3456',
    routeName: 'Bangalore - Mysore',
    source: 'Bangalore',
    destination: 'Mysore',
    departureTime: '14:00',
    arrivalTime: '17:00',
    duration: '3h 00m',
    busType: 'Ordinary',
    fare: '₹180',
    availableSeats: 25,
    totalSeats: 50,
    stops: [
      { stopName: 'Bangalore City Bus Stand', departureTime: '14:00', distance: 0 },
      { stopName: 'Ramanagara', arrivalTime: '14:45', departureTime: '14:47', distance: 50 },
      { stopName: 'Channapatna', arrivalTime: '15:15', departureTime: '15:17', distance: 70 },
      { stopName: 'Maddur', arrivalTime: '15:45', departureTime: '15:47', distance: 95 },
      { stopName: 'Mandya', arrivalTime: '16:15', departureTime: '16:17', distance: 120 },
      { stopName: 'Mysore', arrivalTime: '17:00', distance: 150 }
    ],
    frequency: 'Every 45 minutes',
    status: 'Active',
    currentDelay: 10,
    currentLocation: 'Mandya',
    nextStop: 'Mysore',
    operator: 'KSRTC',
    amenities: ['Fan', 'Basic Seating'],
    make: 'Tata Motors',
    model: 'LP 909',
    chassisNumber: 'KA01EF3456CH004',
    engineType: 'BS4 Diesel'
  },
  {
    busNumber: 'TN33GH7890',
    routeName: 'Chennai - Pondicherry',
    source: 'Chennai',
    destination: 'Pondicherry',
    departureTime: '11:00',
    arrivalTime: '14:30',
    duration: '3h 30m',
    busType: 'AC',
    fare: '₹280',
    availableSeats: 30,
    totalSeats: 42,
    stops: [
      { stopName: 'Chennai CMBT', departureTime: '11:00', distance: 0 },
      { stopName: 'Tambaram', arrivalTime: '11:30', departureTime: '11:32', distance: 25 },
      { stopName: 'Chengalpattu', arrivalTime: '12:00', departureTime: '12:02', distance: 45 },
      { stopName: 'Mahabalipuram', arrivalTime: '12:45', departureTime: '12:47', distance: 75 },
      { stopName: 'Tindivanam', arrivalTime: '13:30', departureTime: '13:32', distance: 110 },
      { stopName: 'Pondicherry', arrivalTime: '14:30', distance: 150 }
    ],
    frequency: 'Every 2 hours',
    status: 'Active',
    currentDelay: 0,
    currentLocation: 'Tindivanam',
    nextStop: 'Pondicherry',
    operator: 'TNSTC',
    amenities: ['AC', 'Comfortable Seating', 'Water Bottle'],
    make: 'Ashok Leyland',
    model: 'Viking 222',
    chassisNumber: 'TN33GH7890CH005',
    engineType: 'BS6 CNG'
  }
];

// Add 25 more bus entries
const additionalBuses = [];
for (let i = 6; i <= 35; i++) {
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];
  const sourceCity = cities[Math.floor(Math.random() * cities.length)];
  let destCity = cities[Math.floor(Math.random() * cities.length)];
  while (destCity === sourceCity) {
    destCity = cities[Math.floor(Math.random() * cities.length)];
  }
  
  const busTypes = ['Ordinary', 'Deluxe', 'AC', 'Volvo'];
  const busType = busTypes[Math.floor(Math.random() * busTypes.length)];
  const operators = ['MSRTC', 'DTC', 'KSRTC', 'TNSTC', 'GSRTC', 'Rajasthan Roadways'];
  
  const depHour = Math.floor(Math.random() * 24);
  const depMin = Math.floor(Math.random() * 60);
  const departureTime = `${String(depHour).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`;
  
  const duration = `${Math.floor(Math.random() * 8) + 1}h ${Math.floor(Math.random() * 60)}m`;
  
  const stateCodes = ['DL', 'MH', 'KA', 'TN', 'WB', 'RJ', 'GJ', 'UP'];
  const busNumber = `${stateCodes[Math.floor(Math.random() * stateCodes.length)]}${String(Math.floor(Math.random() * 99) + 1).padStart(2, '0')}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9000) + 1000}`;
  
  additionalBuses.push({
    busNumber,
    routeName: `${sourceCity} - ${destCity}`,
    source: sourceCity,
    destination: destCity,
    departureTime,
    arrivalTime: `${String((depHour + Math.floor(Math.random() * 8) + 1) % 24).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`,
    duration,
    busType,
    fare: `₹${Math.floor(Math.random() * 500) + 100}`,
    availableSeats: Math.floor(Math.random() * 30) + 10,
    totalSeats: Math.floor(Math.random() * 20) + 40,
    stops: [
      { stopName: `${sourceCity} Bus Stand`, departureTime, distance: 0 },
      { stopName: `${destCity} Bus Stand`, arrivalTime: `${String((depHour + Math.floor(Math.random() * 8) + 1) % 24).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`, distance: Math.floor(Math.random() * 300) + 50 }
    ],
    frequency: `Every ${Math.floor(Math.random() * 120) + 30} minutes`,
    status: Math.random() > 0.1 ? 'Active' : 'Delayed',
    currentDelay: Math.floor(Math.random() * 30),
    currentLocation: Math.random() > 0.5 ? sourceCity : destCity,
    nextStop: Math.random() > 0.5 ? sourceCity : destCity,
    operator: operators[Math.floor(Math.random() * operators.length)],
    amenities: busType === 'Volvo' ? ['AC', 'WiFi', 'Charging Points', 'Entertainment System'] :
               busType === 'AC' ? ['AC', 'Comfortable Seating'] :
               busType === 'Deluxe' ? ['Reclining Seats', 'Reading Lights'] :
               ['Basic Seating', 'Fan'],
    make: busType === 'Volvo' ? 'Volvo' : 
          Math.random() > 0.5 ? 'Tata Motors' : 'Ashok Leyland',
    model: busType === 'Volvo' ? 'B9R Multi-Axle' :
           busType === 'AC' ? (Math.random() > 0.5 ? 'Starbus Ultra' : 'Viking 222') :
           busType === 'Deluxe' ? 'Starbus' : 'LP 909',
    chassisNumber: `${busNumber}CH${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`,
    engineType: busType === 'Volvo' ? 'BS6 Diesel' :
                Math.random() > 0.5 ? 'BS6 CNG' : 'BS6 Diesel'
  });
}

// Combine all data
const allTrainData = [...trainData, ...additionalTrains];
const allBusData = [...busData, ...additionalBuses];

// Seed function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Clear existing data
    await Train.deleteMany({});
    await Bus.deleteMany({});
    console.log('🗑️ Cleared existing data');
    
    // Insert train data
    const insertedTrains = await Train.insertMany(allTrainData);
    console.log(`🚂 Inserted ${insertedTrains.length} trains`);
    
    // Insert bus data
    const insertedBuses = await Bus.insertMany(allBusData);
    console.log(`🚌 Inserted ${insertedBuses.length} buses`);
    
    console.log('✅ Database seeding completed successfully!');
    console.log(`📊 Total entries: ${insertedTrains.length + insertedBuses.length}`);
    
  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run the seeding
const runSeed = async () => {
  await connectDB();
  await seedDatabase();
};

// Execute if run directly
if (require.main === module) {
  runSeed();
}

module.exports = { seedDatabase, connectDB };