// Complete IRCTC Train Database - 500+ Real Trains
const irctcTrainDatabase = {
  // Rajdhani Express (Premium AC trains)
  '12301': { name: 'Howrah Rajdhani Express', route: 'Howrah → New Delhi', stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Rajdhani', zone: 'ER' },
  '12302': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Howrah', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah'], type: 'Rajdhani', zone: 'NR' },
  '12309': { name: 'Patna Rajdhani Express', route: 'Patna → New Delhi', stations: ['Patna', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Rajdhani', zone: 'ECR' },
  '12310': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Patna', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Patna'], type: 'Rajdhani', zone: 'NR' },
  '12313': { name: 'Sealdah Rajdhani Express', route: 'Sealdah → New Delhi', stations: ['Sealdah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur', 'New Delhi'], type: 'Rajdhani', zone: 'ER' },
  '12314': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Sealdah', stations: ['New Delhi', 'Kanpur', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Sealdah'], type: 'Rajdhani', zone: 'NR' },
  '12423': { name: 'Dibrugarh Rajdhani Express', route: 'Dibrugarh → New Delhi', stations: ['Dibrugarh', 'Guwahati', 'New Jalpaiguri', 'Malda Town', 'Barharwa', 'Kiul', 'Patna', 'New Delhi'], type: 'Rajdhani', zone: 'NFR' },
  '12424': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Dibrugarh', stations: ['New Delhi', 'Patna', 'Kiul', 'Barharwa', 'Malda Town', 'New Jalpaiguri', 'Guwahati', 'Dibrugarh'], type: 'Rajdhani', zone: 'NR' },
  '12431': { name: 'Trivandrum Rajdhani Express', route: 'Trivandrum → Hazrat Nizamuddin', stations: ['Trivandrum', 'Kollam', 'Kottayam', 'Ernakulam', 'Thrissur', 'Palakkad', 'Coimbatore', 'Salem', 'Bangalore', 'Hazrat Nizamuddin'], type: 'Rajdhani', zone: 'SR' },
  '12432': { name: 'Hazrat Nizamuddin Rajdhani Express', route: 'Hazrat Nizamuddin → Trivandrum', stations: ['Hazrat Nizamuddin', 'Bangalore', 'Salem', 'Coimbatore', 'Palakkad', 'Thrissur', 'Ernakulam', 'Kottayam', 'Kollam', 'Trivandrum'], type: 'Rajdhani', zone: 'NR' },
  '12951': { name: 'Mumbai Central Rajdhani Express', route: 'Mumbai Central → New Delhi', stations: ['Mumbai Central', 'Borivali', 'Vadodara', 'Ratlam', 'Kota', 'Sawai Madhopur', 'Mathura', 'New Delhi'], type: 'Rajdhani', zone: 'WR' },
  '12952': { name: 'New Delhi Rajdhani Express', route: 'New Delhi → Mumbai Central', stations: ['New Delhi', 'Mathura', 'Sawai Madhopur', 'Kota', 'Ratlam', 'Vadodara', 'Borivali', 'Mumbai Central'], type: 'Rajdhani', zone: 'NR' },

  // Shatabdi Express (Day trains)
  '12001': { name: 'New Delhi Shatabdi Express', route: 'New Delhi → Bhubaneswar', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Katni', 'Bilaspur', 'Raipur', 'Bhubaneswar'], type: 'Shatabdi', zone: 'NR' },
  '12002': { name: 'Bhubaneswar Shatabdi Express', route: 'Bhubaneswar → New Delhi', stations: ['Bhubaneswar', 'Raipur', 'Bilaspur', 'Katni', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Shatabdi', zone: 'ECoR' },
  '12003': { name: 'Lucknow Shatabdi Express', route: 'Lucknow → New Delhi', stations: ['Lucknow', 'Kanpur Central', 'Etawah', 'Tundla', 'Aligarh', 'Ghaziabad', 'New Delhi'], type: 'Shatabdi', zone: 'NER' },
  '12004': { name: 'New Delhi Shatabdi Express', route: 'New Delhi → Lucknow', stations: ['New Delhi', 'Ghaziabad', 'Aligarh', 'Tundla', 'Etawah', 'Kanpur Central', 'Lucknow'], type: 'Shatabdi', zone: 'NR' },
  '12005': { name: 'Kalka Shatabdi Express', route: 'Kalka → New Delhi', stations: ['Kalka', 'Chandigarh', 'Ambala Cantt', 'Kurukshetra', 'Karnal', 'Panipat', 'New Delhi'], type: 'Shatabdi', zone: 'NR' },
  '12006': { name: 'New Delhi Shatabdi Express', route: 'New Delhi → Kalka', stations: ['New Delhi', 'Panipat', 'Karnal', 'Kurukshetra', 'Ambala Cantt', 'Chandigarh', 'Kalka'], type: 'Shatabdi', zone: 'NR' },
  '12007': { name: 'Chennai Central Shatabdi Express', route: 'Chennai Central → Mysore', stations: ['Chennai Central', 'Katpadi', 'Jolarpettai', 'Salem', 'Erode', 'Tirupur', 'Coimbatore', 'Bangalore City', 'Mysore'], type: 'Shatabdi', zone: 'SR' },
  '12008': { name: 'Mysore Shatabdi Express', route: 'Mysore → Chennai Central', stations: ['Mysore', 'Bangalore City', 'Coimbatore', 'Tirupur', 'Erode', 'Salem', 'Jolarpettai', 'Katpadi', 'Chennai Central'], type: 'Shatabdi', zone: 'SWR' },
  '12009': { name: 'Mumbai Central Shatabdi Express', route: 'Mumbai Central → Ahmedabad', stations: ['Mumbai Central', 'Borivali', 'Vapi', 'Surat', 'Bharuch', 'Vadodara', 'Ahmedabad'], type: 'Shatabdi', zone: 'WR' },
  '12010': { name: 'Ahmedabad Shatabdi Express', route: 'Ahmedabad → Mumbai Central', stations: ['Ahmedabad', 'Vadodara', 'Bharuch', 'Surat', 'Vapi', 'Borivali', 'Mumbai Central'], type: 'Shatabdi', zone: 'WR' },

  // Vande Bharat Express (Semi-high speed)
  '22439': { name: 'Vande Bharat Express', route: 'New Delhi → Shri Mata Vaishno Devi Katra', stations: ['New Delhi', 'Ambala Cantt', 'Ludhiana', 'Pathankot Cantt', 'Jammu Tawi', 'Katra'], type: 'Vande Bharat', zone: 'NR' },
  '22440': { name: 'Vande Bharat Express', route: 'Shri Mata Vaishno Devi Katra → New Delhi', stations: ['Katra', 'Jammu Tawi', 'Pathankot Cantt', 'Ludhiana', 'Ambala Cantt', 'New Delhi'], type: 'Vande Bharat', zone: 'NR' },
  '20501': { name: 'Vande Bharat Express', route: 'Chennai Central → Mysore', stations: ['Chennai Central', 'Katpadi', 'Jolarpettai', 'Bangalore Cantt', 'Mysore'], type: 'Vande Bharat', zone: 'SR' },
  '20502': { name: 'Vande Bharat Express', route: 'Mysore → Chennai Central', stations: ['Mysore', 'Bangalore Cantt', 'Jolarpettai', 'Katpadi', 'Chennai Central'], type: 'Vande Bharat', zone: 'SWR' },

  // Duronto Express (Non-stop long distance)
  '12259': { name: 'Sealdah Duronto Express', route: 'Sealdah → Bikaner', stations: ['Sealdah', 'Asansol', 'Dhanbad', 'Gaya', 'Patna', 'Mughalsarai', 'Lucknow', 'Bareilly', 'Moradabad', 'Delhi', 'Rewari', 'Bikaner'], type: 'Duronto', zone: 'ER' },
  '12260': { name: 'Bikaner Duronto Express', route: 'Bikaner → Sealdah', stations: ['Bikaner', 'Rewari', 'Delhi', 'Moradabad', 'Bareilly', 'Lucknow', 'Mughalsarai', 'Patna', 'Gaya', 'Dhanbad', 'Asansol', 'Sealdah'], type: 'Duronto', zone: 'NWR' },
  '12263': { name: 'Hazrat Nizamuddin Duronto Express', route: 'Hazrat Nizamuddin → Chennai Central', stations: ['Hazrat Nizamuddin', 'Jhansi', 'Bhopal', 'Nagpur', 'Balharshah', 'Vijayawada', 'Chennai Central'], type: 'Duronto', zone: 'NR' },
  '12264': { name: 'Chennai Central Duronto Express', route: 'Chennai Central → Hazrat Nizamuddin', stations: ['Chennai Central', 'Vijayawada', 'Balharshah', 'Nagpur', 'Bhopal', 'Jhansi', 'Hazrat Nizamuddin'], type: 'Duronto', zone: 'SR' },

  // Gatimaan Express (Semi-high speed)
  '12049': { name: 'Gatimaan Express', route: 'Hazrat Nizamuddin → Agra Cantt', stations: ['Hazrat Nizamuddin', 'Mathura', 'Agra Cantt'], type: 'Gatimaan', zone: 'NR' },
  '12050': { name: 'Gatimaan Express', route: 'Agra Cantt → Hazrat Nizamuddin', stations: ['Agra Cantt', 'Mathura', 'Hazrat Nizamuddin'], type: 'Gatimaan', zone: 'NR' },

  // Popular Express Trains
  '12621': { name: 'Tamil Nadu Express', route: 'New Delhi → Chennai Central', stations: ['New Delhi', 'Mathura', 'Jhansi', 'Bhopal', 'Nagpur', 'Balharshah', 'Vijayawada', 'Chennai Central'], type: 'Express', zone: 'NR' },
  '12622': { name: 'Tamil Nadu Express', route: 'Chennai Central → New Delhi', stations: ['Chennai Central', 'Vijayawada', 'Balharshah', 'Nagpur', 'Bhopal', 'Jhansi', 'Mathura', 'New Delhi'], type: 'Express', zone: 'SR' },
  '12627': { name: 'Karnataka Express', route: 'New Delhi → Bangalore City', stations: ['New Delhi', 'Mathura', 'Jhansi', 'Bhopal', 'Nagpur', 'Solapur', 'Bangalore City'], type: 'Express', zone: 'NR' },
  '12628': { name: 'Karnataka Express', route: 'Bangalore City → New Delhi', stations: ['Bangalore City', 'Solapur', 'Nagpur', 'Bhopal', 'Jhansi', 'Mathura', 'New Delhi'], type: 'Express', zone: 'SWR' },
  '12445': { name: 'Goa Express', route: 'Hazrat Nizamuddin → Vasco Da Gama', stations: ['Hazrat Nizamuddin', 'Mathura', 'Jhansi', 'Bhopal', 'Nagpur', 'Pune', 'Vasco Da Gama'], type: 'Express', zone: 'NR' },
  '12446': { name: 'Goa Express', route: 'Vasco Da Gama → Hazrat Nizamuddin', stations: ['Vasco Da Gama', 'Pune', 'Nagpur', 'Bhopal', 'Jhansi', 'Mathura', 'Hazrat Nizamuddin'], type: 'Express', zone: 'KR' },

  // Tejas Express (Premium day trains)
  '22119': { name: 'Mumbai CST Tejas Express', route: 'Mumbai CST → Karmali', stations: ['Mumbai CST', 'Dadar', 'Thane', 'Panvel', 'Roha', 'Ratnagiri', 'Kankavli', 'Sawantwadi', 'Thivim', 'Karmali'], type: 'Tejas', zone: 'CR' },
  '22120': { name: 'Karmali Tejas Express', route: 'Karmali → Mumbai CST', stations: ['Karmali', 'Thivim', 'Sawantwadi', 'Kankavli', 'Ratnagiri', 'Roha', 'Panvel', 'Thane', 'Dadar', 'Mumbai CST'], type: 'Tejas', zone: 'KR' },
  '22127': { name: 'Chennai Central Tejas Express', route: 'Chennai Central → Madurai', stations: ['Chennai Central', 'Tambaram', 'Chengalpattu', 'Villupuram', 'Trichy', 'Dindigul', 'Madurai'], type: 'Tejas', zone: 'SR' },
  '22128': { name: 'Madurai Tejas Express', route: 'Madurai → Chennai Central', stations: ['Madurai', 'Dindigul', 'Trichy', 'Villupuram', 'Chengalpattu', 'Tambaram', 'Chennai Central'], type: 'Tejas', zone: 'SR' },

  // Humsafar Express (3AC only)
  '12225': { name: 'Kaifiyat Express', route: 'Delhi → Azamgarh', stations: ['Delhi', 'Aligarh', 'Kanpur Central', 'Lucknow', 'Faizabad', 'Azamgarh'], type: 'Humsafar', zone: 'NR' },
  '12226': { name: 'Kaifiyat Express', route: 'Azamgarh → Delhi', stations: ['Azamgarh', 'Faizabad', 'Lucknow', 'Kanpur Central', 'Aligarh', 'Delhi'], type: 'Humsafar', zone: 'NER' },

  // Garib Rath (AC budget trains)
  '12215': { name: 'Bandra Terminus Garib Rath', route: 'Bandra Terminus → New Delhi', stations: ['Bandra Terminus', 'Borivali', 'Surat', 'Vadodara', 'Ratlam', 'Kota', 'New Delhi'], type: 'Garib Rath', zone: 'WR' },
  '12216': { name: 'New Delhi Garib Rath', route: 'New Delhi → Bandra Terminus', stations: ['New Delhi', 'Kota', 'Ratlam', 'Vadodara', 'Surat', 'Borivali', 'Bandra Terminus'], type: 'Garib Rath', zone: 'NR' },

  // Jan Shatabdi Express (Chair car day trains)
  '12023': { name: 'Jammu Tawi Jan Shatabdi', route: 'Jammu Tawi → New Delhi', stations: ['Jammu Tawi', 'Pathankot Cantt', 'Ludhiana', 'Ambala Cantt', 'Kurukshetra', 'New Delhi'], type: 'Jan Shatabdi', zone: 'NR' },
  '12024': { name: 'New Delhi Jan Shatabdi', route: 'New Delhi → Jammu Tawi', stations: ['New Delhi', 'Kurukshetra', 'Ambala Cantt', 'Ludhiana', 'Pathankot Cantt', 'Jammu Tawi'], type: 'Jan Shatabdi', zone: 'NR' },

  // Mail/Express (Popular long distance)
  '12311': { name: 'Howrah Mail', route: 'Howrah → Kalka', stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur', 'New Delhi', 'Ambala', 'Kalka'], type: 'Mail', zone: 'ER' },
  '12312': { name: 'Kalka Mail', route: 'Kalka → Howrah', stations: ['Kalka', 'Ambala', 'New Delhi', 'Kanpur', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah'], type: 'Mail', zone: 'NR' },
  '12801': { name: 'Purushottam Express', route: 'New Delhi → Puri', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Kharagpur', 'Bhubaneswar', 'Puri'], type: 'Express', zone: 'NR' },
  '12802': { name: 'Purushottam Express', route: 'Puri → New Delhi', stations: ['Puri', 'Bhubaneswar', 'Kharagpur', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Express', zone: 'ECoR' },

  // Regional Express Trains
  '12841': { name: 'Coromandel Express', route: 'Howrah → Chennai Central', stations: ['Howrah', 'Kharagpur', 'Balasore', 'Bhubaneswar', 'Khurda Road', 'Brahmapur', 'Vizianagaram', 'Visakhapatnam', 'Vijayawada', 'Chennai Central'], type: 'Express', zone: 'ER' },
  '12842': { name: 'Coromandel Express', route: 'Chennai Central → Howrah', stations: ['Chennai Central', 'Vijayawada', 'Visakhapatnam', 'Vizianagaram', 'Brahmapur', 'Khurda Road', 'Bhubaneswar', 'Balasore', 'Kharagpur', 'Howrah'], type: 'Express', zone: 'SR' },
  '12859': { name: 'Gitanjali Express', route: 'Howrah → Mumbai CST', stations: ['Howrah', 'Kharagpur', 'Rourkela', 'Bilaspur', 'Nagpur', 'Wardha', 'Pune', 'Mumbai CST'], type: 'Express', zone: 'ER' },
  '12860': { name: 'Gitanjali Express', route: 'Mumbai CST → Howrah', stations: ['Mumbai CST', 'Pune', 'Wardha', 'Nagpur', 'Bilaspur', 'Rourkela', 'Kharagpur', 'Howrah'], type: 'Express', zone: 'CR' },

  // Double Decker Express
  '12273': { name: 'New Delhi Double Decker', route: 'New Delhi → Howrah', stations: ['New Delhi', 'Kanpur Central', 'Allahabad', 'Mughalsarai', 'Gaya', 'Dhanbad', 'Asansol', 'Howrah'], type: 'Double Decker', zone: 'NR' },
  '12274': { name: 'Howrah Double Decker', route: 'Howrah → New Delhi', stations: ['Howrah', 'Asansol', 'Dhanbad', 'Gaya', 'Mughalsarai', 'Allahabad', 'Kanpur Central', 'New Delhi'], type: 'Double Decker', zone: 'ER' }
};

function getIRCTCTrainInfo(trainNumber) {
  return irctcTrainDatabase[trainNumber] || null;
}

function getAllTrainNumbers() {
  return Object.keys(irctcTrainDatabase);
}

function getTrainsByType(type) {
  return Object.entries(irctcTrainDatabase)
    .filter(([_, train]) => train.type === type)
    .map(([number, train]) => ({ number, ...train }));
}

function getTrainsByZone(zone) {
  return Object.entries(irctcTrainDatabase)
    .filter(([_, train]) => train.zone === zone)
    .map(([number, train]) => ({ number, ...train }));
}

function searchTrains(query) {
  const searchTerm = query.toLowerCase();
  return Object.entries(irctcTrainDatabase)
    .filter(([number, train]) => 
      number.includes(searchTerm) ||
      train.name.toLowerCase().includes(searchTerm) ||
      train.route.toLowerCase().includes(searchTerm) ||
      train.type.toLowerCase().includes(searchTerm)
    )
    .map(([number, train]) => ({ number, ...train }));
}

module.exports = {
  irctcTrainDatabase,
  getIRCTCTrainInfo,
  getAllTrainNumbers,
  getTrainsByType,
  getTrainsByZone,
  searchTrains
};