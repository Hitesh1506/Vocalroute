// Indian Railway Train Database
const trainDatabase = {
  '12001': {
    name: 'New Delhi - Bhubaneswar Shatabdi Express',
    route: 'New Delhi → Bhubaneswar',
    stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Katni', 'Bilaspur', 'Raipur', 'Bhubaneswar']
  },
  '12002': {
    name: 'Bhubaneswar - New Delhi Shatabdi Express', 
    route: 'Bhubaneswar → New Delhi',
    stations: ['Bhubaneswar', 'Raipur', 'Bilaspur', 'Katni', 'Allahabad', 'Kanpur Central', 'New Delhi']
  },
  '12951': {
    name: 'Mumbai Central - New Delhi Rajdhani Express',
    route: 'Mumbai Central → New Delhi', 
    stations: ['Mumbai Central', 'Vadodara', 'Ratlam', 'Kota', 'Mathura', 'New Delhi']
  },
  '12952': {
    name: 'New Delhi - Mumbai Central Rajdhani Express',
    route: 'New Delhi → Mumbai Central',
    stations: ['New Delhi', 'Mathura', 'Kota', 'Ratlam', 'Vadodara', 'Mumbai Central']
  },
  '12049': {
    name: 'Gatimaan Express',
    route: 'Hazrat Nizamuddin → Agra Cantt',
    stations: ['Hazrat Nizamuddin', 'Mathura', 'Agra Cantt']
  },
  '12050': {
    name: 'Gatimaan Express',
    route: 'Agra Cantt → Hazrat Nizamuddin', 
    stations: ['Agra Cantt', 'Mathura', 'Hazrat Nizamuddin']
  },
  '22439': {
    name: 'Vande Bharat Express',
    route: 'New Delhi → Shri Mata Vaishno Devi Katra',
    stations: ['New Delhi', 'Ambala Cantt', 'Ludhiana', 'Pathankot Cantt', 'Jammu Tawi', 'Katra']
  },
  '22440': {
    name: 'Vande Bharat Express', 
    route: 'Shri Mata Vaishno Devi Katra → New Delhi',
    stations: ['Katra', 'Jammu Tawi', 'Pathankot Cantt', 'Ludhiana', 'Ambala Cantt', 'New Delhi']
  },
  '12259': {
    name: 'Sealdah - Bikaner Duronto Express',
    route: 'Sealdah → Bikaner',
    stations: ['Sealdah', 'Asansol', 'Dhanbad', 'Gaya', 'Patna', 'Mughalsarai', 'Jodhpur', 'Bikaner']
  },
  '12260': {
    name: 'Bikaner - Sealdah Duronto Express',
    route: 'Bikaner → Sealdah', 
    stations: ['Bikaner', 'Jodhpur', 'Mughalsarai', 'Patna', 'Gaya', 'Dhanbad', 'Asansol', 'Sealdah']
  },
  '12301': {
    name: 'Howrah - New Delhi Rajdhani Express',
    route: 'Howrah → New Delhi',
    stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi']
  },
  '12302': {
    name: 'New Delhi - Howrah Rajdhani Express', 
    route: 'New Delhi → Howrah',
    stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah']
  },
  '12019': {
    name: 'Howrah - Ranchi Shatabdi Express',
    route: 'Howrah → Ranchi',
    stations: ['Howrah', 'Kharagpur', 'Tatanagar', 'Chakradharpur', 'Ranchi']
  },
  '12020': {
    name: 'Ranchi - Howrah Shatabdi Express',
    route: 'Ranchi → Howrah', 
    stations: ['Ranchi', 'Chakradharpur', 'Tatanagar', 'Kharagpur', 'Howrah']
  }
};

function getTrainInfo(trainNumber) {
  return trainDatabase[trainNumber] || null;
}

function getCurrentLocation(trainNumber, stations) {
  if (!stations || stations.length === 0) return 'Unknown Location';
  
  // Simulate current position based on time
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  
  // Calculate position based on time (0-23 hours mapped to stations)
  const totalMinutes = hour * 60 + minute;
  const stationIndex = Math.floor((totalMinutes / 1440) * stations.length) % stations.length;
  
  const currentStation = stations[stationIndex];
  const nextStation = stations[(stationIndex + 1) % stations.length];
  
  // Sometimes show "between stations"
  if (Math.random() > 0.7) {
    return `Between ${currentStation} and ${nextStation}`;
  }
  
  return `At ${currentStation}`;
}

module.exports = { getTrainInfo, getCurrentLocation };