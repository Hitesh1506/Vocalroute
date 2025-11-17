const axios = require('axios');

class LocationService {
  constructor() {
    this.googleMapsKey = process.env.GOOGLE_MAPS_API_KEY;
  }

  // Get location from IP address
  async getLocationFromIP(ip) {
    try {
      // Skip external API call for localhost/development
      if (ip === '127.0.0.1' || ip === '::1' || ip.includes('localhost')) {
        return this.getDefaultLocation();
      }

      const response = await axios.get(`http://ip-api.com/json/${ip}`, {
        timeout: 5000
      });

      if (response.data.status === 'success') {
        return {
          city: response.data.city,
          state: response.data.regionName,
          country: response.data.country,
          lat: response.data.lat,
          lon: response.data.lon,
          source: 'ip'
        };
      }
    } catch (error) {
      console.error('IP location error:', error.message);
    }
    
    return this.getDefaultLocation();
  }

  // Get default location for development
  getDefaultLocation() {
    return {
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      lat: 28.6139,
      lon: 77.2090,
      source: 'default'
    };
  }

  // Get nearest stations/stops based on coordinates
  async getNearestStations(lat, lon, type = 'all') {
    const nearbyStations = this.getMockNearbyStations(lat, lon, type);
    
    if (this.googleMapsKey) {
      try {
        const response = await axios.get('https://maps.googleapis.com/maps/api/place/nearbysearch/json', {
          params: {
            location: `${lat},${lon}`,
            radius: 2000,
            type: type === 'train' ? 'train_station' : 'bus_station',
            key: this.googleMapsKey
          },
          timeout: 5000
        });

        if (response.data.results && response.data.results.length > 0) {
          return response.data.results.slice(0, 5).map(place => ({
            name: place.name,
            distance: this.calculateDistance(lat, lon, place.geometry.location.lat, place.geometry.location.lng),
            type: type === 'train' ? 'train' : 'bus',
            address: place.vicinity,
            source: 'google'
          }));
        }
      } catch (error) {
        console.error('Google Places API error:', error.message);
      }
    }

    return nearbyStations;
  }

  // Mock nearby stations data
  getMockNearbyStations(lat, lon, type) {
    const stations = {
      delhi: [
        { name: 'New Delhi Railway Station', type: 'train', distance: '1.2 km' },
        { name: 'Rajiv Chowk Metro', type: 'metro', distance: '0.8 km' },
        { name: 'ISBT Kashmere Gate', type: 'bus', distance: '2.1 km' },
        { name: 'Connaught Place Metro', type: 'metro', distance: '1.0 km' }
      ],
      mumbai: [
        { name: 'Mumbai Central', type: 'train', distance: '1.5 km' },
        { name: 'Churchgate Station', type: 'train', distance: '2.0 km' },
        { name: 'Dadar Bus Depot', type: 'bus', distance: '1.8 km' },
        { name: 'Andheri Metro', type: 'metro', distance: '3.2 km' }
      ],
      bangalore: [
        { name: 'Bangalore City Railway Station', type: 'train', distance: '1.0 km' },
        { name: 'Majestic Bus Stand', type: 'bus', distance: '0.5 km' },
        { name: 'MG Road Metro', type: 'metro', distance: '1.5 km' },
        { name: 'Cubbon Park Metro', type: 'metro', distance: '1.2 km' }
      ]
    };

    // Simple city detection based on coordinates (mock)
    let city = 'delhi';
    if (lat > 18 && lat < 20 && lon > 72 && lon < 73) city = 'mumbai';
    else if (lat > 12 && lat < 14 && lon > 77 && lon < 78) city = 'bangalore';

    const cityStations = stations[city] || stations.delhi;
    
    if (type === 'all') {
      return cityStations.slice(0, 4);
    } else {
      return cityStations.filter(station => station.type === type).slice(0, 3);
    }
  }

  // Calculate distance between two coordinates
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return `${distance.toFixed(1)} km`;
  }

  // Get city from coordinates using reverse geocoding
  async getCityFromCoordinates(lat, lon) {
    if (this.googleMapsKey) {
      try {
        const response = await axios.get('https://maps.googleapis.com/maps/api/geocode/json', {
          params: {
            latlng: `${lat},${lon}`,
            key: this.googleMapsKey
          },
          timeout: 5000
        });

        if (response.data.results && response.data.results.length > 0) {
          const addressComponents = response.data.results[0].address_components;
          const city = addressComponents.find(component => 
            component.types.includes('locality') || component.types.includes('administrative_area_level_2')
          );
          
          return city ? city.long_name : null;
        }
      } catch (error) {
        console.error('Reverse geocoding error:', error.message);
      }
    }

    // Mock city detection
    if (lat > 28 && lat < 29 && lon > 77 && lon < 78) return 'Delhi';
    if (lat > 18 && lat < 20 && lon > 72 && lon < 73) return 'Mumbai';
    if (lat > 12 && lat < 14 && lon > 77 && lon < 78) return 'Bangalore';
    
    return 'Delhi'; // Default
  }
}

module.exports = new LocationService();