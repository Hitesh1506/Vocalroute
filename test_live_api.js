// Quick test for live API service
const liveApiService = require('./backend/services/liveApiService');

async function testLiveAPI() {
  console.log('Testing Live API Service...\n');
  
  // Test train status
  console.log('1. Testing Train Status:');
  const trainStatus = await liveApiService.getLiveTrainStatus('12001');
  console.log(JSON.stringify(trainStatus, null, 2));
  
  // Test bus data
  console.log('\n2. Testing Bus Data:');
  const busData = await liveApiService.getBusLiveData('605', 'delhi');
  console.log(JSON.stringify(busData, null, 2));
  
  // Test weather impact
  console.log('\n3. Testing Weather Impact:');
  const weatherData = await liveApiService.getWeatherImpact('delhi');
  console.log(JSON.stringify(weatherData, null, 2));
  
  console.log('\n✅ All tests completed!');
}

testLiveAPI().catch(console.error);