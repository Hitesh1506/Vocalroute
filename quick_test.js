// Quick test of live data integration
const express = require('express');
const liveApiService = require('./backend/services/liveApiService');

const app = express();
app.use(express.json());

// Test endpoint for live train data
app.get('/test/train/:number', async (req, res) => {
  const data = await liveApiService.getLiveTrainStatus(req.params.number);
  res.json(data);
});

// Test endpoint for live bus data  
app.get('/test/bus/:route', async (req, res) => {
  const data = await liveApiService.getBusLiveData(req.params.route, 'delhi');
  res.json(data);
});

app.listen(3003, () => {
  console.log('✅ Live API test server running on http://localhost:3003');
  console.log('Test URLs:');
  console.log('- Train: http://localhost:3003/test/train/12001');
  console.log('- Bus: http://localhost:3003/test/bus/605');
});