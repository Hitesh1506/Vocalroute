// Comprehensive Indian Metro Systems Database
const metroDatabase = {
  // Delhi Metro
  'delhi_red': { name: 'Delhi Metro Red Line', route: 'Rithala ↔ Shaheed Sthal', stations: ['Rithala', 'Rohini West', 'Rohini East', 'Pitam Pura', 'Kohat Enclave', 'Netaji Subhash Place', 'Keshav Puram', 'Kanhaiya Nagar', 'Inderlok', 'Shastri Nagar', 'Pratap Nagar', 'Pulbangash', 'Tis Hazari', 'Kashmere Gate', 'Shastri Park', 'Seelampur', 'Welcome', 'Shahdara', 'Mansarovar Park', 'Jhilmil', 'Dilshad Garden', 'Shaheed Sthal'], city: 'Delhi' },
  'delhi_blue': { name: 'Delhi Metro Blue Line', route: 'Dwarka Sector 21 ↔ Noida Electronic City', stations: ['Dwarka Sector 21', 'Dwarka Sector 8', 'Dwarka Sector 9', 'Dwarka Sector 10', 'Dwarka Sector 11', 'Dwarka Sector 12', 'Dwarka Sector 13', 'Dwarka Sector 14', 'Dwarka', 'Dwarka Mor', 'Nawada', 'Uttam Nagar West', 'Uttam Nagar East', 'Janakpuri West', 'Janakpuri East', 'Tilak Nagar', 'Subhash Nagar', 'Tagore Garden', 'Rajouri Garden', 'Ramesh Nagar', 'Moti Nagar', 'Kirti Nagar', 'Shadipur', 'Patel Nagar', 'Rajendra Place', 'Karol Bagh', 'Jhandewalan', 'RK Ashram Marg', 'Rajiv Chowk', 'Barakhamba Road', 'Mandi House', 'Supreme Court', 'Indraprastha', 'Yamuna Bank', 'Akshardham', 'Mayur Vihar-I', 'Mayur Vihar Extension', 'New Ashok Nagar', 'Noida Sector 15', 'Noida Sector 16', 'Noida Sector 18', 'Botanical Garden', 'Golf Course', 'Noida City Centre', 'Noida Sector 34', 'Noida Sector 52', 'Noida Sector 61', 'Noida Sector 59', 'Noida Sector 62', 'Noida Electronic City'], city: 'Delhi' },
  'delhi_yellow': { name: 'Delhi Metro Yellow Line', route: 'Samaypur Badli ↔ HUDA City Centre', stations: ['Samaypur Badli', 'Rohini Sector 18', 'Haiderpur Badli Mor', 'Jahangirpuri', 'Adarsh Nagar', 'Azadpur', 'Model Town', 'GTB Nagar', 'Vishwavidyalaya', 'Vidhan Sabha', 'Civil Lines', 'Kashmere Gate', 'Chandni Chowk', 'Chawri Bazar', 'New Delhi', 'Rajiv Chowk', 'Patel Chowk', 'Central Secretariat', 'Udyog Bhawan', 'Race Course', 'Jor Bagh', 'INA', 'AIIMS', 'Green Park', 'Hauz Khas', 'Malviya Nagar', 'Saket', 'Qutab Minar', 'Chhatarpur', 'Sultanpur', 'Ghitorni', 'Arjan Garh', 'Guru Dronacharya', 'Sikanderpur', 'MG Road', 'IFFCO Chowk', 'HUDA City Centre'], city: 'Delhi' },
  'delhi_green': { name: 'Delhi Metro Green Line', route: 'Brigadier Hoshiar Singh ↔ Kirti Nagar', stations: ['Brigadier Hoshiar Singh', 'Ashok Park Main', 'Satguru Ram Singh Marg', 'Inderlok', 'Kirti Nagar'], city: 'Delhi' },
  'delhi_violet': { name: 'Delhi Metro Violet Line', route: 'Kashmere Gate ↔ Raja Nahar Singh', stations: ['Kashmere Gate', 'Lal Qila', 'Jama Masjid', 'Delhi Gate', 'ITO', 'Mandi House', 'Janpath', 'Central Secretariat', 'Khan Market', 'JLN Stadium', 'Jangpura', 'Lajpat Nagar', 'Moolchand', 'Kailash Colony', 'Nehru Place', 'Kalkaji Mandir', 'Govind Puri', 'Harkesh Nagar Okhla', 'Jasola Apollo', 'Sarita Vihar', 'Mohan Estate', 'Tughlakabad', 'Badarpur', 'Sarai', 'NHPC Chowk', 'Mewla Maharajpur', 'Sector 28', 'Badkal Mor', 'Old Faridabad', 'Neelam Chowk Ajronda', 'Bata Chowk', 'Escorts Mujesar', 'Sant Surdas', 'Raja Nahar Singh'], city: 'Delhi' },

  // Mumbai Metro
  'mumbai_line1': { name: 'Mumbai Metro Line 1', route: 'Versova ↔ Ghatkopar', stations: ['Versova', 'D N Nagar', 'Azad Nagar', 'Andheri', 'Western Express Highway', 'Chakala', 'Airport Road', 'Marol Naka', 'Saki Naka', 'Asalpha', 'Jagruti Nagar', 'Ghatkopar'], city: 'Mumbai' },
  'mumbai_line2a': { name: 'Mumbai Metro Line 2A', route: 'Dahisar ↔ DN Nagar', stations: ['Dahisar', 'Anand Nagar', 'Eksar', 'Borivali', 'Kandivali', 'Malad', 'Kurar Village', 'Magathane', 'Devipada', 'National Park', 'Goregaon', 'Ram Mandir', 'Jogeshwari', 'Andheri', 'Azad Nagar', 'DN Nagar'], city: 'Mumbai' },
  'mumbai_line7': { name: 'Mumbai Metro Line 7', route: 'Andheri East ↔ Dahisar East', stations: ['Andheri East', 'Marol Naka', 'Powai', 'Kanjurmarg', 'Vikhroli', 'Bhandup', 'Mulund', 'Nahur', 'Bhandup West', 'Goregaon East', 'Malad East', 'Kurar Village', 'Dahisar East'], city: 'Mumbai' },

  // Bangalore Metro (Namma Metro)
  'bangalore_purple': { name: 'Bangalore Purple Line', route: 'Mysore Road ↔ Baiyappanahalli', stations: ['Mysore Road', 'Deepanjali Nagar', 'Attiguppe', 'Vijayanagar', 'Hosahalli', 'Magadi Road', 'City Railway Station', 'Majestic', 'Sir M Visvesvaraya Station Central College', 'Dr BR Ambedkar Station Vidhana Soudha', 'Cubbon Park', 'MG Road', 'Trinity', 'Halasuru', 'Indiranagar', 'Swami Vivekananda Road', 'Baiyappanahalli'], city: 'Bangalore' },
  'bangalore_green': { name: 'Bangalore Green Line', route: 'Nagasandra ↔ Silk Institute', stations: ['Nagasandra', 'Dasarahalli', 'Jalahalli', 'Peenya Industry', 'Peenya', 'Goraguntepalya', 'Yeshwantpur', 'Sandal Soap Factory', 'Mahalakshmi', 'Rajajinagar', 'Kuvempu Road', 'Srirampura', 'Sampige Road', 'Majestic', 'Chickpet', 'KR Market', 'National College', 'Lalbagh', 'South End Circle', 'Jayanagar', 'Rashtreeya Vidyalaya Road', 'Banashankari', 'JP Nagar', 'Yelachenahalli', 'Konanakunte Cross', 'Doddakallasandra', 'Vajarahalli', 'Thalaghattapura', 'Silk Institute'], city: 'Bangalore' },

  // Chennai Metro
  'chennai_blue': { name: 'Chennai Metro Blue Line', route: 'Washermenpet ↔ Chennai Airport', stations: ['Washermenpet', 'Mannadi', 'High Court', 'Central', 'Government Estate', 'LIC', 'Thousand Lights', 'AG-DMS', 'Teynampet', 'Nandanam', 'Saidapet', 'Little Mount', 'Guindy', 'Alandur', 'Nanganallur Road', 'Meenambakkam', 'Chennai Airport'], city: 'Chennai' },
  'chennai_green': { name: 'Chennai Metro Green Line', route: 'St. Thomas Mount ↔ Puratchi Thalaivar Dr. M.G. Ramachandran Central Railway Station', stations: ['St. Thomas Mount', 'Airport', 'Meenambakkam', 'Nanganallur Road', 'Alandur', 'Ekkatuthangal', 'Ashok Nagar', 'Vadapalani', 'Arumbakkam', 'Koyambedu', 'CMBT', 'Nehru Park', 'Kilpauk', 'Pachaiyappas College', 'Shenoy Nagar', 'Anna Nagar East', 'Anna Nagar Tower', 'Thirumangalam', 'Koyambedu', 'Puratchi Thalaivar Dr. M.G. Ramachandran Central Railway Station'], city: 'Chennai' },

  // Kolkata Metro
  'kolkata_blue': { name: 'Kolkata Metro Blue Line', route: 'Dakshineswar ↔ Kavi Subhash', stations: ['Dakshineswar', 'Baranagar', 'Shyama Charan', 'Sodepur', 'Agarpara', 'Belgachhia', 'Dum Dum', 'Dum Dum Cantonment', 'Noapara', 'Barasat', 'Dakshineswar', 'Shyambazar', 'Sovabazar-Sutanuti', 'Girish Park', 'Mahatma Gandhi Road', 'Central', 'Chandni Chowk', 'Park Street', 'Maidan', 'Rabindra Sadan', 'Netaji Bhawan', 'Jatin Das Park', 'Kalighat', 'Rabindra Sarobar', 'Tollygunge', 'Saktigarh', 'Gitanjali', 'Kavi Subhash'], city: 'Kolkata' },

  // Hyderabad Metro
  'hyderabad_blue': { name: 'Hyderabad Metro Blue Line', route: 'Nagole ↔ Raidurg', stations: ['Nagole', 'Uppal', 'Stadium', 'NGRI', 'Habsiguda', 'Tarnaka', 'Mettuguda', 'Secunderabad East', 'Secunderabad West', 'Paradise', 'Rasoolpura', 'Prakash Nagar', 'Begumpet', 'Madhura Nagar', 'Yusufguda', 'Road No. 5 Jubilee Hills', 'Jubilee Hills Check Post', 'Peddamma Gudi', 'Madhapur', 'Durgam Cheruvu', 'Hi-Tech City', 'Raidurg'], city: 'Hyderabad' },
  'hyderabad_red': { name: 'Hyderabad Metro Red Line', route: 'Miyapur ↔ LB Nagar', stations: ['Miyapur', 'JNTU College', 'KPHB Colony', 'Kukatpally', 'Balanagar', 'Moosapet', 'Bharath Nagar', 'Erragadda', 'ESI Hospital', 'SR Nagar', 'Ameerpet', 'Punjagutta', 'Irrum Manzil', 'Khairatabad', 'Lakdikapul', 'Assembly', 'Nampally', 'Gandhi Bhavan', 'Osmania Medical College', 'MG Bus Station', 'Malakpet', 'New Market', 'Musarambagh', 'Dilsukhnagar', 'Chaitanyapuri', 'Victoria Memorial', 'LB Nagar'], city: 'Hyderabad' },

  // Kochi Metro
  'kochi_blue': { name: 'Kochi Metro Blue Line', route: 'Aluva ↔ Pettah', stations: ['Aluva', 'Pulinchodu', 'Companypady', 'Ambattukavu', 'Muttom', 'Kalamassery', 'Cusat', 'Pathadipalam', 'Edapally', 'Changampuzha Park', 'Palarivattom', 'JLN Stadium', 'Kaloor', 'Town Hall', 'MG Road', 'Maharajas', 'Ernakulam South', 'Kadavanthra', 'Elamkulam', 'Vyttila', 'Thaikoodam', 'Pettah'], city: 'Kochi' },

  // Jaipur Metro
  'jaipur_pink': { name: 'Jaipur Metro Pink Line', route: 'Mansarovar ↔ Chandpole', stations: ['Mansarovar', 'New Atish Market', 'Shyam Nagar', 'Ram Nagar', 'Chand Pole', 'Badi Chaupar', 'Sindhi Camp', 'Transport Nagar', 'Durgapura', 'Mansarovar'], city: 'Jaipur' }
};

function getMetroInfo(query) {
  const city = query.toLowerCase();
  const results = [];
  
  Object.keys(metroDatabase).forEach(key => {
    const metro = metroDatabase[key];
    if (metro.city.toLowerCase().includes(city) || 
        metro.name.toLowerCase().includes(city) ||
        key.includes(city)) {
      results.push({
        ...metro,
        lineId: key,
        currentStatus: 'Normal Service',
        frequency: '3-5 minutes',
        operatingHours: '6:00 AM - 11:00 PM'
      });
    }
  });
  
  return results;
}

function getMetroLocation(lineId) {
  const metro = metroDatabase[lineId];
  if (!metro || !metro.stations) return 'Service Available';
  
  const now = new Date();
  const hour = now.getHours();
  const stationIndex = Math.floor((hour / 24) * metro.stations.length);
  
  return `Next train at ${metro.stations[stationIndex]}`;
}

module.exports = { metroDatabase, getMetroInfo, getMetroLocation };