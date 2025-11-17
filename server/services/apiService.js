const axios = require('axios');

class APIService {
  constructor() {
    this.googleMapsKey = process.env.GOOGLE_MAPS_API_KEY;
    this.irctcKey = process.env.IRCTC_API_KEY;
    this.rapidApiKey = process.env.RAPIDAPI_KEY;
    this.railwayApiKey = process.env.RAILWAYAPI_KEY;
  }

  // Google Maps Transit API
  async getTransitDirections(origin, destination) {
    if (!this.googleMapsKey) {
      return this.getMockTransitData(origin, destination);
    }

    try {
      const response = await axios.get('https://maps.googleapis.com/maps/api/directions/json', {
        params: {
          origin,
          destination,
          mode: 'transit',
          key: this.googleMapsKey
        },
        timeout: 5000
      });

      return this.parseGoogleTransitResponse(response.data);
    } catch (error) {
      console.error('Google Maps API error:', error.message);
      return this.getMockTransitData(origin, destination);
    }
  }

  // Railway API for train status
  async getTrainStatus(trainNumber) {
    if (!this.railwayApiKey) {
      return this.getMockTrainStatus(trainNumber);
    }

    try {
      const response = await axios.get(`https://indianrailapi.com/api/v2/livetrainstatus/apikey/${this.railwayApiKey}/trainnumber/${trainNumber}/date/today`, {
        timeout: 5000
      });

      return this.parseTrainStatusResponse(response.data);
    } catch (error) {
      console.error('Railway API error:', error.message);
      return this.getMockTrainStatus(trainNumber);
    }
  }

  // RapidAPI for bus data
  async getBusRoutes(source, destination) {
    if (!this.rapidApiKey) {
      return this.getMockBusData(source, destination);
    }

    try {
      const response = await axios.get('https://transport-api.p.rapidapi.com/routes', {
        params: { from: source, to: destination, type: 'bus' },
        headers: {
          'X-RapidAPI-Key': this.rapidApiKey,
          'X-RapidAPI-Host': 'transport-api.p.rapidapi.com'
        },
        timeout: 5000
      });

      return this.parseBusRoutesResponse(response.data);
    } catch (error) {
      console.error('RapidAPI error:', error.message);
      return this.getMockBusData(source, destination);
    }
  }

  parseGoogleTransitResponse(data) {
    if (!data.routes || data.routes.length === 0) return null;
    
    const route = data.routes[0];
    const leg = route.legs[0];

    return {
      duration: leg.duration.text,
      distance: leg.distance.text,
      steps: leg.steps.map(step => ({
        mode: step.travel_mode,
        instructions: step.html_instructions,
        duration: step.duration.text
      }))
    };
  }

  parseTrainStatusResponse(data) {
    if (!data.success) return null;

    return {
      trainName: data.train.name,
      trainNumber: data.train.number,
      currentStation: data.current_station.name,
      status: data.status,
      delay: data.delay || '0 min',
      platform: data.platform || 'TBA',
      lastUpdated: new Date().toLocaleTimeString()
    };
  }

  parseBusRoutesResponse(data) {
    if (!data.routes || data.routes.length === 0) return null;

    return data.routes.map(route => ({
      operator: route.operator,
      departure: route.departure_time,
      arrival: route.arrival_time,
      duration: route.duration,
      fare: route.fare
    }));
  }

  getMockTransitData(origin, destination) {
    return {
      duration: '2h 30m',
      distance: '45 km',
      steps: [{
        mode: 'TRANSIT',
        instructions: `Take bus from ${origin} to ${destination}`,
        duration: '2h 30m'
      }]
    };
  }

  getMockTrainStatus(trainNumber) {
    const mockData = {
      '12001': {
        trainName: 'Shatabdi Express',
        trainNumber: '12001',
        currentStation: 'Mathura Junction',
        status: 'Running',
        delay: '15 min',
        platform: '3',
        lastUpdated: new Date().toLocaleTimeString()
      }
    };
    return mockData[trainNumber] || null;
  }

  getMockBusData(source, destination) {
    return [{
      operator: 'State Transport',
      departure: '14:30',
      arrival: '17:00',
      duration: '2h 30m',
      fare: '₹450'
    }];
  }
}

module.exports = new APIService();