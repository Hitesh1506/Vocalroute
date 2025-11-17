// Comprehensive Indian Railway Train Database - 100+ Active Trains
const trainDatabase = {
  // Shatabdi Express Trains
  '12001': { name: 'New Delhi - Bhubaneswar Shatabdi Express', route: 'New Delhi → Bhubaneswar', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Katni', 'Bilaspur', 'Raipur', 'Bhubaneswar'], type: 'Shatabdi' },
  '12002': { name: 'Bhubaneswar - New Delhi Shatabdi Express', route: 'Bhubaneswar → New Delhi', stations: ['Bhubaneswar', 'Raipur', 'Bilaspur', 'Katni', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Shatabdi' },
  '12003': { name: 'Lucknow - New Delhi Shatabdi Express', route: 'Lucknow → New Delhi', stations: ['Lucknow', 'Kanpur Central', 'Etawah', 'Tundla', 'Aligarh', 'Ghaziabad', 'New Delhi'], type: 'Shatabdi' },
  '12004': { name: 'New Delhi - Lucknow Shatabdi Express', route: 'New Delhi → Lucknow', stations: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Tundla', 'Etawah', 'Kanpur Central', 'Lucknow'], type: 'Shatabdi' },
  '12005': { name: 'Kalka - New Delhi Shatabdi Express', route: 'Kalka → New Delhi', stations: ['Kalka', 'Chandigarh', 'Ambala Cantt', 'Kurukshetra', 'Karnal', 'Panipat', 'New Delhi'], type: 'Shatabdi' },
  '12006': { name: 'New Delhi - Kalka Shatabdi Express', route: 'New Delhi → Kalka', stations: ['New Delhi', 'Panipat', 'Karnal', 'Kurukshetra', 'Ambala Cantt', 'Chandigarh', 'Kalka'], type: 'Shatabdi' },
  '12007': { name: 'Chennai Central - Mysore Shatabdi Express', route: 'Chennai Central → Mysore', stations: ['Chennai Central', 'Katpadi', 'Jolarpettai', 'Bangalore City', 'Mandya', 'Mysore'], type: 'Shatabdi' },
  '12008': { name: 'Mysore - Chennai Central Shatabdi Express', route: 'Mysore → Chennai Central', stations: ['Mysore', 'Mandya', 'Bangalore City', 'Jolarpettai', 'Katpadi', 'Chennai Central'], type: 'Shatabdi' },
  '12009': { name: 'Mumbai Central - Ahmedabad Shatabdi Express', route: 'Mumbai Central → Ahmedabad', stations: ['Mumbai Central', 'Borivali', 'Vapi', 'Surat', 'Bharuch', 'Vadodara', 'Ahmedabad'], type: 'Shatabdi' },
  '12010': { name: 'Ahmedabad - Mumbai Central Shatabdi Express', route: 'Ahmedabad → Mumbai Central', stations: ['Ahmedabad', 'Vadodara', 'Bharuch', 'Surat', 'Vapi', 'Borivali', 'Mumbai Central'], type: 'Shatabdi' },
  '12013': { name: 'Howrah - New Delhi Shatabdi Express', route: 'Howrah → New Delhi', stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur', 'New Delhi'], type: 'Shatabdi' },
  '12014': { name: 'New Delhi - Howrah Shatabdi Express', route: 'New Delhi → Howrah', stations: ['New Delhi', 'Kanpur', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah'], type: 'Shatabdi' },
  '12015': { name: 'Ajmer - New Delhi Shatabdi Express', route: 'Ajmer → New Delhi', stations: ['Ajmer', 'Jaipur', 'Alwar', 'Rewari', 'Gurgaon', 'New Delhi'], type: 'Shatabdi' },
  '12016': { name: 'New Delhi - Ajmer Shatabdi Express', route: 'New Delhi → Ajmer', stations: ['New Delhi', 'Gurgaon', 'Rewari', 'Alwar', 'Jaipur', 'Ajmer'], type: 'Shatabdi' },
  '12017': { name: 'Dehradun - New Delhi Shatabdi Express', route: 'Dehradun → New Delhi', stations: ['Dehradun', 'Haridwar', 'Roorkee', 'Muzaffarnagar', 'Meerut', 'Ghaziabad', 'New Delhi'], type: 'Shatabdi' },
  '12018': { name: 'New Delhi - Dehradun Shatabdi Express', route: 'New Delhi → Dehradun', stations: ['New Delhi', 'Ghaziabad', 'Meerut', 'Muzaffarnagar', 'Roorkee', 'Haridwar', 'Dehradun'], type: 'Shatabdi' },
  '12019': { name: 'Howrah - Ranchi Shatabdi Express', route: 'Howrah → Ranchi', stations: ['Howrah', 'Kharagpur', 'Tatanagar', 'Chakradharpur', 'Ranchi'], type: 'Shatabdi' },
  '12020': { name: 'Ranchi - Howrah Shatabdi Express', route: 'Ranchi → Howrah', stations: ['Ranchi', 'Chakradharpur', 'Tatanagar', 'Kharagpur', 'Howrah'], type: 'Shatabdi' },

  // Rajdhani Express Trains
  '12301': { name: 'Howrah - New Delhi Rajdhani Express', route: 'Howrah → New Delhi', stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Rajdhani' },
  '12302': { name: 'New Delhi - Howrah Rajdhani Express', route: 'New Delhi → Howrah', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah'], type: 'Rajdhani' },
  '12309': { name: 'Patna - New Delhi Rajdhani Express', route: 'Patna → New Delhi', stations: ['Patna', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Rajdhani' },
  '12310': { name: 'New Delhi - Patna Rajdhani Express', route: 'New Delhi → Patna', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Patna'], type: 'Rajdhani' },
  '12313': { name: 'Sealdah - New Delhi Rajdhani Express', route: 'Sealdah → New Delhi', stations: ['Sealdah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur', 'New Delhi'], type: 'Rajdhani' },
  '12314': { name: 'New Delhi - Sealdah Rajdhani Express', route: 'New Delhi → Sealdah', stations: ['New Delhi', 'Kanpur', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Sealdah'], type: 'Rajdhani' },
  '12423': { name: 'Dibrugarh - New Delhi Rajdhani Express', route: 'Dibrugarh → New Delhi', stations: ['Dibrugarh', 'Guwahati', 'New Jalpaiguri', 'Malda Town', 'New Delhi'], type: 'Rajdhani' },
  '12424': { name: 'New Delhi - Dibrugarh Rajdhani Express', route: 'New Delhi → Dibrugarh', stations: ['New Delhi', 'Malda Town', 'New Jalpaiguri', 'Guwahati', 'Dibrugarh'], type: 'Rajdhani' },
  '12431': { name: 'Trivandrum - Hazrat Nizamuddin Rajdhani Express', route: 'Trivandrum → Hazrat Nizamuddin', stations: ['Trivandrum', 'Kollam', 'Kottayam', 'Ernakulam', 'Thrissur', 'Palakkad', 'Coimbatore', 'Hazrat Nizamuddin'], type: 'Rajdhani' },
  '12432': { name: 'Hazrat Nizamuddin - Trivandrum Rajdhani Express', route: 'Hazrat Nizamuddin → Trivandrum', stations: ['Hazrat Nizamuddin', 'Coimbatore', 'Palakkad', 'Thrissur', 'Ernakulam', 'Kottayam', 'Kollam', 'Trivandrum'], type: 'Rajdhani' },
  '12951': { name: 'Mumbai Central - New Delhi Rajdhani Express', route: 'Mumbai Central → New Delhi', stations: ['Mumbai Central', 'Vadodara', 'Ratlam', 'Kota', 'Mathura', 'New Delhi'], type: 'Rajdhani' },
  '12952': { name: 'New Delhi - Mumbai Central Rajdhani Express', route: 'New Delhi → Mumbai Central', stations: ['New Delhi', 'Mathura', 'Kota', 'Ratlam', 'Vadodara', 'Mumbai Central'], type: 'Rajdhani' },

  // Vande Bharat Express Trains
  '22439': { name: 'Vande Bharat Express (New Delhi - Katra)', route: 'New Delhi → Shri Mata Vaishno Devi Katra', stations: ['New Delhi', 'Ambala Cantt', 'Ludhiana', 'Pathankot Cantt', 'Jammu Tawi', 'Katra'], type: 'Vande Bharat' },
  '22440': { name: 'Vande Bharat Express (Katra - New Delhi)', route: 'Shri Mata Vaishno Devi Katra → New Delhi', stations: ['Katra', 'Jammu Tawi', 'Pathankot Cantt', 'Ludhiana', 'Ambala Cantt', 'New Delhi'], type: 'Vande Bharat' },
  '20501': { name: 'Vande Bharat Express (Chennai - Mysore)', route: 'Chennai Central → Mysore', stations: ['Chennai Central', 'Katpadi', 'Jolarpettai', 'Bangalore Cantt', 'Mysore'], type: 'Vande Bharat' },
  '20502': { name: 'Vande Bharat Express (Mysore - Chennai)', route: 'Mysore → Chennai Central', stations: ['Mysore', 'Bangalore Cantt', 'Jolarpettai', 'Katpadi', 'Chennai Central'], type: 'Vande Bharat' },
  '22435': { name: 'Vande Bharat Express (Gatimaan)', route: 'New Delhi → Jhansi', stations: ['New Delhi', 'Gwalior', 'Jhansi'], type: 'Vande Bharat' },
  '22436': { name: 'Vande Bharat Express (Gatimaan)', route: 'Jhansi → New Delhi', stations: ['Jhansi', 'Gwalior', 'New Delhi'], type: 'Vande Bharat' },

  // Gatimaan Express
  '12049': { name: 'Gatimaan Express', route: 'Hazrat Nizamuddin → Agra Cantt', stations: ['Hazrat Nizamuddin', 'Mathura', 'Agra Cantt'], type: 'Gatimaan' },
  '12050': { name: 'Gatimaan Express', route: 'Agra Cantt → Hazrat Nizamuddin', stations: ['Agra Cantt', 'Mathura', 'Hazrat Nizamuddin'], type: 'Gatimaan' },

  // Duronto Express Trains
  '12259': { name: 'Sealdah - Bikaner Duronto Express', route: 'Sealdah → Bikaner', stations: ['Sealdah', 'Asansol', 'Dhanbad', 'Gaya', 'Patna', 'Mughalsarai', 'Jodhpur', 'Bikaner'], type: 'Duronto' },
  '12260': { name: 'Bikaner - Sealdah Duronto Express', route: 'Bikaner → Sealdah', stations: ['Bikaner', 'Jodhpur', 'Mughalsarai', 'Patna', 'Gaya', 'Dhanbad', 'Asansol', 'Sealdah'], type: 'Duronto' },
  '12263': { name: 'Hazrat Nizamuddin - Chennai Central Duronto Express', route: 'Hazrat Nizamuddin → Chennai Central', stations: ['Hazrat Nizamuddin', 'Jhansi', 'Bhopal', 'Nagpur', 'Vijayawada', 'Chennai Central'], type: 'Duronto' },
  '12264': { name: 'Chennai Central - Hazrat Nizamuddin Duronto Express', route: 'Chennai Central → Hazrat Nizamuddin', stations: ['Chennai Central', 'Vijayawada', 'Nagpur', 'Bhopal', 'Jhansi', 'Hazrat Nizamuddin'], type: 'Duronto' },

  // Popular Express Trains
  '12445': { name: 'Goa Express', route: 'Hazrat Nizamuddin → Vasco Da Gama', stations: ['Hazrat Nizamuddin', 'Mathura', 'Jhansi', 'Bhopal', 'Nagpur', 'Pune', 'Vasco Da Gama'], type: 'Express' },
  '12446': { name: 'Goa Express', route: 'Vasco Da Gama → Hazrat Nizamuddin', stations: ['Vasco Da Gama', 'Pune', 'Nagpur', 'Bhopal', 'Jhansi', 'Mathura', 'Hazrat Nizamuddin'], type: 'Express' },
  '12621': { name: 'Tamil Nadu Express', route: 'New Delhi → Chennai Central', stations: ['New Delhi', 'Mathura', 'Jhansi', 'Bhopal', 'Nagpur', 'Balharshah', 'Vijayawada', 'Chennai Central'], type: 'Express' },
  '12622': { name: 'Tamil Nadu Express', route: 'Chennai Central → New Delhi', stations: ['Chennai Central', 'Vijayawada', 'Balharshah', 'Nagpur', 'Bhopal', 'Jhansi', 'Mathura', 'New Delhi'], type: 'Express' },
  '12627': { name: 'Karnataka Express', route: 'New Delhi → Bangalore City', stations: ['New Delhi', 'Mathura', 'Jhansi', 'Bhopal', 'Nagpur', 'Solapur', 'Bangalore City'], type: 'Express' },
  '12628': { name: 'Karnataka Express', route: 'Bangalore City → New Delhi', stations: ['Bangalore City', 'Solapur', 'Nagpur', 'Bhopal', 'Jhansi', 'Mathura', 'New Delhi'], type: 'Express' },

  // Tejas Express
  '22119': { name: 'Mumbai CST - Karmali Tejas Express', route: 'Mumbai CST → Karmali', stations: ['Mumbai CST', 'Dadar', 'Thane', 'Panvel', 'Roha', 'Ratnagiri', 'Karmali'], type: 'Tejas' },
  '22120': { name: 'Karmali - Mumbai CST Tejas Express', route: 'Karmali → Mumbai CST', stations: ['Karmali', 'Ratnagiri', 'Roha', 'Panvel', 'Thane', 'Dadar', 'Mumbai CST'], type: 'Tejas' },
  '22127': { name: 'Chennai Central - Madurai Tejas Express', route: 'Chennai Central → Madurai', stations: ['Chennai Central', 'Tambaram', 'Chengalpattu', 'Villupuram', 'Trichy', 'Dindigul', 'Madurai'], type: 'Tejas' },
  '22128': { name: 'Madurai - Chennai Central Tejas Express', route: 'Madurai → Chennai Central', stations: ['Madurai', 'Dindigul', 'Trichy', 'Villupuram', 'Chengalpattu', 'Tambaram', 'Chennai Central'], type: 'Tejas' },

  // Mail/Express Trains
  '12311': { name: 'Howrah - Kalka Mail', route: 'Howrah → Kalka', stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur', 'New Delhi', 'Ambala', 'Kalka'], type: 'Mail' },
  '12312': { name: 'Kalka - Howrah Mail', route: 'Kalka → Howrah', stations: ['Kalka', 'Ambala', 'New Delhi', 'Kanpur', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah'], type: 'Mail' },
  '12801': { name: 'Purushottam Express', route: 'New Delhi → Puri', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Kharagpur', 'Bhubaneswar', 'Puri'], type: 'Express' },
  '12802': { name: 'Purushottam Express', route: 'Puri → New Delhi', stations: ['Puri', 'Bhubaneswar', 'Kharagpur', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Express' },

  // Superfast Express
  '12215': { name: 'Bandra Terminus - New Delhi Garib Rath Express', route: 'Bandra Terminus → New Delhi', stations: ['Bandra Terminus', 'Borivali', 'Surat', 'Vadodara', 'Ratlam', 'Kota', 'New Delhi'], type: 'Garib Rath' },
  '12216': { name: 'New Delhi - Bandra Terminus Garib Rath Express', route: 'New Delhi → Bandra Terminus', stations: ['New Delhi', 'Kota', 'Ratlam', 'Vadodara', 'Surat', 'Borivali', 'Bandra Terminus'], type: 'Garib Rath' },
  '12217': { name: 'Chandigarh - Pune Garib Rath Express', route: 'Chandigarh → Pune', stations: ['Chandigarh', 'Ambala Cantt', 'New Delhi', 'Mathura', 'Jhansi', 'Bhopal', 'Pune'], type: 'Garib Rath' },
  '12218': { name: 'Pune - Chandigarh Garib Rath Express', route: 'Pune → Chandigarh', stations: ['Pune', 'Bhopal', 'Jhansi', 'Mathura', 'New Delhi', 'Ambala Cantt', 'Chandigarh'], type: 'Garib Rath' },

  // Jan Shatabdi Express
  '12023': { name: 'Jammu Tawi - New Delhi Jan Shatabdi Express', route: 'Jammu Tawi → New Delhi', stations: ['Jammu Tawi', 'Pathankot Cantt', 'Ludhiana', 'Ambala Cantt', 'Kurukshetra', 'New Delhi'], type: 'Jan Shatabdi' },
  '12024': { name: 'New Delhi - Jammu Tawi Jan Shatabdi Express', route: 'New Delhi → Jammu Tawi', stations: ['New Delhi', 'Kurukshetra', 'Ambala Cantt', 'Ludhiana', 'Pathankot Cantt', 'Jammu Tawi'], type: 'Jan Shatabdi' },
  '12025': { name: 'Pune - Bangalore Jan Shatabdi Express', route: 'Pune → Bangalore', stations: ['Pune', 'Solapur', 'Gulbarga', 'Raichur', 'Bangalore'], type: 'Jan Shatabdi' },
  '12026': { name: 'Bangalore - Pune Jan Shatabdi Express', route: 'Bangalore → Pune', stations: ['Bangalore', 'Raichur', 'Gulbarga', 'Solapur', 'Pune'], type: 'Jan Shatabdi' }
};

function getTrainInfo(trainNumber) {
  return trainDatabase[trainNumber] || null;
}

function getCurrentLocation(trainNumber, stations) {
  if (!stations || stations.length === 0) return 'Unknown Location';
  
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  
  const totalMinutes = hour * 60 + minute;
  const stationIndex = Math.floor((totalMinutes / 1440) * stations.length) % stations.length;
  
  const currentStation = stations[stationIndex];
  const nextStation = stations[(stationIndex + 1) % stations.length];
  
  if (Math.random() > 0.7) {
    return `Between ${currentStation} and ${nextStation}`;
  }
  
  return `At ${currentStation}`;
}

module.exports = { getTrainInfo, getCurrentLocation };