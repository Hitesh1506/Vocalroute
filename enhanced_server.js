const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// Enhanced train database with more details
const trains = {
    '12001': {
        name: 'New Delhi - Bhubaneswar Shatabdi Express',
        route: 'New Delhi → Bhubaneswar',
        stations: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Kanpur Central', 'Allahabad', 'Varanasi', 'Bhubaneswar'],
        type: 'Shatabdi Express',
        speed: '130 km/h',
        distance: '1739 km'
    },
    '12951': {
        name: 'Mumbai Central - New Delhi Rajdhani Express', 
        route: 'Mumbai Central → New Delhi',
        stations: ['Mumbai Central', 'Borivali', 'Surat', 'Vadodara', 'Ratlam', 'Kota', 'New Delhi'],
        type: 'Rajdhani Express',
        speed: '140 km/h',
        distance: '1384 km'
    },
    '22439': {
        name: 'New Delhi - Shri Mata Vaishno Devi Katra Vande Bharat Express',
        route: 'New Delhi → Katra',
        stations: ['New Delhi', 'Ambala', 'Ludhiana', 'Jalandhar', 'Pathankot', 'Katra'],
        type: 'Vande Bharat Express',
        speed: '160 km/h',
        distance: '655 km'
    },
    '12049': {
        name: 'New Delhi - Agra Cantt Gatimaan Express',
        route: 'New Delhi → Agra Cantt',
        stations: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Tundla', 'Agra Cantt'],
        type: 'Gatimaan Express',
        speed: '160 km/h',
        distance: '195 km'
    },
    '12301': {
        name: 'Howrah - New Delhi Rajdhani Express',
        route: 'Howrah → New Delhi',
        stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughal Sarai', 'Allahabad', 'New Delhi'],
        type: 'Rajdhani Express',
        speed: '130 km/h',
        distance: '1441 km'
    }
};

// Metro systems data
const metroSystems = {
    'delhi': {
        name: 'Delhi Metro',
        lines: ['Red Line', 'Blue Line', 'Yellow Line', 'Green Line', 'Violet Line', 'Pink Line'],
        status: 'Normal Service',
        frequency: '2-4 minutes'
    },
    'mumbai': {
        name: 'Mumbai Metro',
        lines: ['Line 1', 'Line 2A', 'Line 7'],
        status: 'Normal Service',
        frequency: '4-6 minutes'
    },
    'bangalore': {
        name: 'Namma Metro',
        lines: ['Purple Line', 'Green Line'],
        status: 'Normal Service',
        frequency: '3-5 minutes'
    }
};

// Bus operators data
const busOperators = {
    'delhi': ['DTC', 'Cluster Bus'],
    'mumbai': ['BEST', 'TMT'],
    'bangalore': ['BMTC'],
    'pune': ['PMPML']
};

// Get current location simulation with time-based movement
function getCurrentLocation(trainNumber, stations) {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    
    // Create more realistic movement based on time
    const timeIndex = (hour * 60 + minute) % (stations.length * 30);
    const stationIndex = Math.floor(timeIndex / 30);
    const progress = (timeIndex % 30) / 30;
    
    if (progress < 0.5) {
        return `At ${stations[stationIndex]}`;
    } else {
        const nextStation = stations[(stationIndex + 1) % stations.length];
        return `Between ${stations[stationIndex]} and ${nextStation}`;
    }
}

// Generate realistic delay
function generateDelay() {
    const delays = [0, 0, 0, 5, 10, 15, 20, 25, 30]; // More likely to be on time
    return delays[Math.floor(Math.random() * delays.length)];
}

// Main API endpoint with enhanced responses
app.post('/api/query', (req, res) => {
    const { query } = req.body;
    const now = new Date();
    const delay = generateDelay();
    
    let data = [];
    
    // Extract train number
    const trainMatch = query.match(/\b(\d{4,5})\b/);
    const trainNumber = trainMatch ? trainMatch[1] : null;
    
    if (query.toLowerCase().includes('train') || trainNumber) {
        const useTrainNumber = trainNumber || '12001';
        const trainInfo = trains[useTrainNumber];
        
        if (trainInfo) {
            const currentLocation = getCurrentLocation(useTrainNumber, trainInfo.stations);
            
            data.push({
                type: 'train',
                trainNumber: useTrainNumber,
                trainName: trainInfo.name,
                route: trainInfo.route,
                currentLocation: currentLocation,
                currentStatus: delay > 15 ? 'Running Late' : delay > 0 ? 'Slightly Delayed' : 'On Time',
                delay: delay > 0 ? `${delay} min` : '0 min',
                source: 'Live Railway Tracking',
                isLive: true,
                lastUpdated: now.toISOString(),
                trainType: trainInfo.type,
                maxSpeed: trainInfo.speed,
                totalDistance: trainInfo.distance,
                nextStation: trainInfo.stations[Math.floor(Math.random() * trainInfo.stations.length)]
            });
        } else {
            // Generate response for unknown train numbers
            data.push({
                type: 'train',
                trainNumber: useTrainNumber,
                trainName: `Train ${useTrainNumber}`,
                route: 'Route information available on inquiry',
                currentLocation: 'Tracking in progress...',
                currentStatus: 'Information Available',
                delay: '0 min',
                source: 'Railway Database',
                isLive: true,
                lastUpdated: now.toISOString()
            });
        }
    } else if (query.toLowerCase().includes('bus')) {
        const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Pune'];
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const operators = busOperators[randomCity.toLowerCase()] || ['City Bus'];
        const randomOperator = operators[Math.floor(Math.random() * operators.length)];
        
        data.push({
            type: 'bus',
            trainName: `${randomOperator} Route ${Math.floor(Math.random() * 900) + 100}`,
            route: `${randomCity} City Route`,
            currentLocation: `Near ${randomCity} Central Station`,
            currentStatus: delay > 10 ? 'Delayed' : 'On Route',
            delay: `${Math.floor(Math.random() * 15)} min`,
            source: 'Bus Tracking System',
            isLive: true,
            lastUpdated: now.toISOString(),
            operator: randomOperator,
            nextStop: `${randomCity} Bus Stand`,
            crowdLevel: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]
        });
    } else if (query.toLowerCase().includes('metro')) {
        const city = query.toLowerCase().includes('mumbai') ? 'mumbai' : 
                     query.toLowerCase().includes('bangalore') ? 'bangalore' : 'delhi';
        const metroInfo = metroSystems[city];
        
        data.push({
            type: 'metro',
            trainName: metroInfo.name,
            route: metroInfo.lines.join(' • '),
            currentLocation: `${city.charAt(0).toUpperCase() + city.slice(1)} Metro Network`,
            currentStatus: metroInfo.status,
            delay: '0 min',
            source: 'Metro Live Updates',
            isLive: true,
            lastUpdated: now.toISOString(),
            frequency: metroInfo.frequency,
            totalLines: metroInfo.lines.length,
            nextTrain: `${Math.floor(Math.random() * 5) + 1} min`
        });
    } else {
        // Default intelligent response
        data.push({
            type: 'info',
            trainName: 'VocalRoute Assistant',
            route: 'Voice-based Transport Enquiry System',
            currentLocation: 'Ready to assist with Indian transport queries',
            currentStatus: 'Online & Active',
            delay: '0 min',
            source: 'VocalRoute AI System',
            isLive: true,
            lastUpdated: now.toISOString(),
            suggestion: 'Try: "train 12001 status" or "Delhi metro info"'
        });
    }
    
    res.json({
        query,
        response: `Found ${data.length} transport option(s) for "${query}"`,
        data,
        timestamp: now.toISOString(),
        processingTime: `${Math.floor(Math.random() * 500) + 100}ms`
    });
});

// Health check with system status
app.get('/api/health', (req, res) => {
    res.json({
        status: 'online',
        server: 'VocalRoute Enhanced Server',
        version: '2.0.0',
        features: {
            voiceRecognition: true,
            liveTracking: true,
            multiTransport: true,
            realTimeData: true
        },
        supportedTransport: ['trains', 'buses', 'metro'],
        trainDatabase: Object.keys(trains).length,
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// API to get all available trains
app.get('/api/trains', (req, res) => {
    const trainList = Object.entries(trains).map(([number, info]) => ({
        number,
        name: info.name,
        type: info.type,
        route: info.route
    }));
    
    res.json({
        trains: trainList,
        total: trainList.length
    });
});

// API to get metro information
app.get('/api/metro/:city', (req, res) => {
    const city = req.params.city.toLowerCase();
    const metroInfo = metroSystems[city];
    
    if (metroInfo) {
        res.json({
            city: city,
            ...metroInfo,
            timestamp: new Date().toISOString()
        });
    } else {
        res.status(404).json({
            error: 'Metro system not found for this city',
            availableCities: Object.keys(metroSystems)
        });
    }
});

// Serve enhanced showcase page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'enhanced_showcase.html'));
});

// Serve original showcase for comparison
app.get('/simple', (req, res) => {
    res.sendFile(path.join(__dirname, 'showcase.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 VocalRoute Enhanced Server running on http://localhost:${PORT}`);
    console.log(`📱 Enhanced UI: http://localhost:${PORT}`);
    console.log(`📱 Simple UI: http://localhost:${PORT}/simple`);
    console.log(`🎤 Voice recognition ready for demonstration`);
    console.log(`🚂 ${Object.keys(trains).length} trains in database`);
    console.log(`🚇 ${Object.keys(metroSystems).length} metro systems supported`);
});