// Comprehensive Indian Bus Transport Database
const busDatabase = {
  // State Transport Corporations
  'KSRTC': {
    name: 'Karnataka State Road Transport Corporation',
    routes: {
      'KA01': { route: 'Bangalore → Mysore', distance: '150 km', duration: '3 hours', fare: '₹180', type: 'Volvo AC' },
      'KA02': { route: 'Bangalore → Mangalore', distance: '350 km', duration: '7 hours', fare: '₹450', type: 'Sleeper' },
      'KA03': { route: 'Bangalore → Hubli', distance: '410 km', duration: '8 hours', fare: '₹380', type: 'Semi Sleeper' },
      'KA04': { route: 'Mysore → Ooty', distance: '125 km', duration: '3.5 hours', fare: '₹220', type: 'Deluxe' },
      'KA05': { route: 'Bangalore → Hampi', distance: '340 km', duration: '6 hours', fare: '₹320', type: 'Express' }
    },
    state: 'Karnataka'
  },
  'MSRTC': {
    name: 'Maharashtra State Road Transport Corporation',
    routes: {
      'MH01': { route: 'Mumbai → Pune', distance: '150 km', duration: '3 hours', fare: '₹200', type: 'Shivneri Volvo' },
      'MH02': { route: 'Mumbai → Nashik', distance: '165 km', duration: '4 hours', fare: '₹250', type: 'AC Sleeper' },
      'MH03': { route: 'Pune → Aurangabad', distance: '230 km', duration: '5 hours', fare: '₹280', type: 'Semi Sleeper' },
      'MH04': { route: 'Mumbai → Kolhapur', distance: '380 km', duration: '8 hours', fare: '₹420', type: 'Sleeper' },
      'MH05': { route: 'Pune → Goa', distance: '460 km', duration: '10 hours', fare: '₹550', type: 'Volvo Multi-Axle' }
    },
    state: 'Maharashtra'
  },
  'TNSTC': {
    name: 'Tamil Nadu State Transport Corporation',
    routes: {
      'TN01': { route: 'Chennai → Bangalore', distance: '350 km', duration: '6 hours', fare: '₹380', type: 'Volvo AC' },
      'TN02': { route: 'Chennai → Coimbatore', distance: '500 km', duration: '8 hours', fare: '₹450', type: 'Sleeper' },
      'TN03': { route: 'Chennai → Madurai', distance: '460 km', duration: '7 hours', fare: '₹420', type: 'Semi Sleeper' },
      'TN04': { route: 'Coimbatore → Kochi', distance: '190 km', duration: '4 hours', fare: '₹280', type: 'Deluxe' },
      'TN05': { route: 'Chennai → Pondicherry', distance: '160 km', duration: '3.5 hours', fare: '₹200', type: 'Express' }
    },
    state: 'Tamil Nadu'
  },
  'APSRTC': {
    name: 'Andhra Pradesh State Road Transport Corporation',
    routes: {
      'AP01': { route: 'Hyderabad → Vijayawada', distance: '275 km', duration: '5 hours', fare: '₹320', type: 'Garuda Plus' },
      'AP02': { route: 'Hyderabad → Tirupati', distance: '550 km', duration: '9 hours', fare: '₹480', type: 'Sleeper' },
      'AP03': { route: 'Vijayawada → Visakhapatnam', distance: '350 km', duration: '6 hours', fare: '₹380', type: 'Volvo AC' },
      'AP04': { route: 'Hyderabad → Warangal', distance: '150 km', duration: '3 hours', fare: '₹180', type: 'Express' },
      'AP05': { route: 'Tirupati → Chennai', distance: '150 km', duration: '3.5 hours', fare: '₹220', type: 'Deluxe' }
    },
    state: 'Andhra Pradesh'
  },
  'UPSRTC': {
    name: 'Uttar Pradesh State Road Transport Corporation',
    routes: {
      'UP01': { route: 'Delhi → Agra', distance: '230 km', duration: '4 hours', fare: '₹280', type: 'Volvo AC' },
      'UP02': { route: 'Delhi → Lucknow', distance: '550 km', duration: '9 hours', fare: '₹520', type: 'Sleeper' },
      'UP03': { route: 'Agra → Jaipur', distance: '240 km', duration: '5 hours', fare: '₹300', type: 'Semi Sleeper' },
      'UP04': { route: 'Lucknow → Varanasi', distance: '320 km', duration: '6 hours', fare: '₹350', type: 'Express' },
      'UP05': { route: 'Delhi → Haridwar', distance: '220 km', duration: '4.5 hours', fare: '₹260', type: 'Deluxe' }
    },
    state: 'Uttar Pradesh'
  },
  'WBSTC': {
    name: 'West Bengal State Transport Corporation',
    routes: {
      'WB01': { route: 'Kolkata → Siliguri', distance: '560 km', duration: '10 hours', fare: '₹480', type: 'Volvo AC' },
      'WB02': { route: 'Kolkata → Digha', distance: '185 km', duration: '4 hours', fare: '₹220', type: 'Express' },
      'WB03': { route: 'Kolkata → Durgapur', distance: '165 km', duration: '3.5 hours', fare: '₹200', type: 'Deluxe' },
      'WB04': { route: 'Siliguri → Gangtok', distance: '115 km', duration: '3 hours', fare: '₹180', type: 'Hill Station Special' },
      'WB05': { route: 'Kolkata → Bhubaneswar', distance: '440 km', duration: '8 hours', fare: '₹420', type: 'Semi Sleeper' }
    },
    state: 'West Bengal'
  },
  'RSRTC': {
    name: 'Rajasthan State Road Transport Corporation',
    routes: {
      'RJ01': { route: 'Jaipur → Delhi', distance: '280 km', duration: '5 hours', fare: '₹320', type: 'Volvo AC' },
      'RJ02': { route: 'Jaipur → Udaipur', distance: '400 km', duration: '7 hours', fare: '₹450', type: 'Sleeper' },
      'RJ03': { route: 'Jodhpur → Jaisalmer', distance: '285 km', duration: '5.5 hours', fare: '₹340', type: 'Desert Queen' },
      'RJ04': { route: 'Jaipur → Ajmer', distance: '135 km', duration: '2.5 hours', fare: '₹160', type: 'Express' },
      'RJ05': { route: 'Udaipur → Mount Abu', distance: '165 km', duration: '4 hours', fare: '₹240', type: 'Hill Station' }
    },
    state: 'Rajasthan'
  },
  'GSRTC': {
    name: 'Gujarat State Road Transport Corporation',
    routes: {
      'GJ01': { route: 'Ahmedabad → Mumbai', distance: '525 km', duration: '8 hours', fare: '₹480', type: 'Volvo Multi-Axle' },
      'GJ02': { route: 'Ahmedabad → Rajkot', distance: '245 km', duration: '4.5 hours', fare: '₹280', type: 'Express' },
      'GJ03': { route: 'Surat → Pune', distance: '350 km', duration: '6 hours', fare: '₹380', type: 'Sleeper' },
      'GJ04': { route: 'Vadodara → Indore', distance: '320 km', duration: '6 hours', fare: '₹350', type: 'Semi Sleeper' },
      'GJ05': { route: 'Ahmedabad → Dwarka', distance: '440 km', duration: '8 hours', fare: '₹420', type: 'Pilgrim Special' }
    },
    state: 'Gujarat'
  },

  // Private Bus Operators
  'RedBus': {
    name: 'RedBus Network',
    routes: {
      'RB01': { route: 'Delhi → Manali', distance: '570 km', duration: '12 hours', fare: '₹800', type: 'Volvo Sleeper' },
      'RB02': { route: 'Mumbai → Goa', distance: '600 km', duration: '12 hours', fare: '₹900', type: 'Multi-Axle Sleeper' },
      'RB03': { route: 'Bangalore → Chennai', distance: '350 km', duration: '6 hours', fare: '₹450', type: 'Volvo AC' },
      'RB04': { route: 'Pune → Goa', distance: '460 km', duration: '9 hours', fare: '₹650', type: 'Sleeper' },
      'RB05': { route: 'Delhi → Jaipur', distance: '280 km', duration: '5 hours', fare: '₹400', type: 'Luxury Coach' }
    },
    type: 'Private Network'
  },
  'Travels': {
    name: 'Popular Travel Operators',
    routes: {
      'TR01': { route: 'Hyderabad → Bangalore', distance: '570 km', duration: '9 hours', fare: '₹650', type: 'Sleeper', operator: 'SRS Travels' },
      'TR02': { route: 'Chennai → Bangalore', distance: '350 km', duration: '6 hours', fare: '₹450', type: 'Volvo AC', operator: 'KPN Travels' },
      'TR03': { route: 'Mumbai → Shirdi', distance: '300 km', duration: '6 hours', fare: '₹350', type: 'AC Seater', operator: 'Shree Travels' },
      'TR04': { route: 'Delhi → Chandigarh', distance: '250 km', duration: '4.5 hours', fare: '₹300', type: 'Volvo AC', operator: 'Himalayan Travels' },
      'TR05': { route: 'Kolkata → Puri', distance: '500 km', duration: '9 hours', fare: '₹480', type: 'Sleeper', operator: 'Jagannath Travels' }
    },
    type: 'Private Operators'
  },

  // City Bus Services
  'DTC': {
    name: 'Delhi Transport Corporation',
    routes: {
      'DTC01': { route: 'ISBT → Connaught Place', distance: '15 km', duration: '45 min', fare: '₹25', type: 'City Bus' },
      'DTC02': { route: 'Red Fort → India Gate', distance: '8 km', duration: '30 min', fare: '₹15', type: 'City Bus' },
      'DTC03': { route: 'Airport → New Delhi Station', distance: '20 km', duration: '1 hour', fare: '₹35', type: 'Airport Express' },
      'DTC04': { route: 'Karol Bagh → Lajpat Nagar', distance: '12 km', duration: '40 min', fare: '₹20', type: 'City Bus' },
      'DTC05': { route: 'Dwarka → CP', distance: '25 km', duration: '1.5 hours', fare: '₹40', type: 'Express' }
    },
    city: 'Delhi'
  },
  'BEST': {
    name: 'Brihanmumbai Electric Supply and Transport',
    routes: {
      'BEST01': { route: 'CST → Bandra', distance: '18 km', duration: '1 hour', fare: '₹30', type: 'City Bus' },
      'BEST02': { route: 'Colaba → Andheri', distance: '35 km', duration: '2 hours', fare: '₹45', type: 'Express' },
      'BEST03': { route: 'Airport → Gateway of India', distance: '30 km', duration: '1.5 hours', fare: '₹50', type: 'Airport Bus' },
      'BEST04': { route: 'Dadar → Borivali', distance: '25 km', duration: '1.5 hours', fare: '₹35', type: 'City Bus' },
      'BEST05': { route: 'Churchgate → Juhu', distance: '28 km', duration: '1.5 hours', fare: '₹40', type: 'Express' }
    },
    city: 'Mumbai'
  }
};

function getBusInfo(query) {
  const searchTerm = query.toLowerCase();
  const results = [];
  
  Object.keys(busDatabase).forEach(operatorKey => {
    const operator = busDatabase[operatorKey];
    
    Object.keys(operator.routes).forEach(routeKey => {
      const route = operator.routes[routeKey];
      
      if (route.route.toLowerCase().includes(searchTerm) ||
          operator.name.toLowerCase().includes(searchTerm) ||
          (operator.state && operator.state.toLowerCase().includes(searchTerm)) ||
          (operator.city && operator.city.toLowerCase().includes(searchTerm))) {
        
        results.push({
          routeId: routeKey,
          operatorName: operator.name,
          ...route,
          currentStatus: 'On Schedule',
          nextDeparture: getNextDeparture(),
          availability: 'Seats Available'
        });
      }
    });
  });
  
  return results.slice(0, 5); // Return top 5 results
}

function getNextDeparture() {
  const now = new Date();
  const nextHour = new Date(now.getTime() + (Math.floor(Math.random() * 3) + 1) * 60 * 60 * 1000);
  return nextHour.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function getBusLocation(routeId) {
  const locations = [
    'At Bus Stand', 'En Route', 'Approaching Destination', 
    'At Rest Stop', 'In Transit', 'At Toll Plaza'
  ];
  return locations[Math.floor(Math.random() * locations.length)];
}

module.exports = { busDatabase, getBusInfo, getBusLocation };