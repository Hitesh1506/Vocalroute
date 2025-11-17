// Test complete flow
const queryController = require('./backend/controllers/queryController');

// Mock request and response
const mockReq = {
  body: { query: "show me train 12001 status" }
};

const mockRes = {
  json: (data) => {
    console.log('✅ Query Response:');
    console.log(JSON.stringify(data, null, 2));
    
    if (data.data && data.data.length > 0) {
      const train = data.data[0];
      if (train.isLive) {
        console.log('\n🔴 LIVE DATA CONFIRMED!');
        console.log(`Status: ${train.currentStatus}`);
        console.log(`Delay: ${train.delay}`);
        console.log(`Source: ${train.source}`);
      }
    }
  },
  status: (code) => ({ json: mockRes.json })
};

console.log('Testing complete query flow...\n');
queryController.processQuery(mockReq, mockRes);