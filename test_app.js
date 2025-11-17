const http = require('http');

console.log('🧪 Testing VocalRoute Application...\n');

// Test 1: Check if server is running
const testServer = () => {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:5500/health', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.status === 'OK') {
            console.log('✅ Server is running');
            console.log('📊 Status:', response.message);
            console.log('🌍 Environment:', response.environment);
            resolve(true);
          } else {
            console.log('❌ Server health check failed');
            resolve(false);
          }
        } catch (e) {
          console.log('❌ Invalid server response');
          resolve(false);
        }
      });
    });

    req.on('error', () => {
      console.log('❌ Server is not running on port 5500');
      console.log('💡 Start the server with: cd backend && npm start');
      resolve(false);
    });

    req.setTimeout(5000, () => {
      console.log('❌ Server connection timeout');
      resolve(false);
    });
  });
};

// Test 2: Check API status
const testAPI = () => {
  return new Promise((resolve) => {
    const req = http.get('http://localhost:5500/api/status', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          console.log('✅ API endpoints are accessible');
          console.log('🚂 Railways API:', response.railways ? '✅' : '⚠️  (No API key)');
          console.log('🚇 Metro API:', response.metro ? '✅' : '⚠️  (No API key)');
          console.log('🚌 Buses API:', response.buses ? '✅' : '⚠️  (No API key)');
          console.log('🔴 Real-time:', response.realtime ? '✅' : '⚠️  (Disabled)');
          console.log('💾 Cache:', response.cache ? '✅' : '⚠️  (Disabled)');
          resolve(true);
        } catch (e) {
          console.log('❌ API status check failed');
          resolve(false);
        }
      });
    });

    req.on('error', () => {
      console.log('❌ API is not accessible');
      resolve(false);
    });
  });
};

// Test 3: Test voice query processing
const testVoiceQuery = () => {
  return new Promise((resolve) => {
    const postData = JSON.stringify({
      query: "When is the next train from Delhi to Mumbai?"
    });

    const options = {
      hostname: 'localhost',
      port: 5500,
      path: '/api/query',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.query && response.response) {
            console.log('✅ Voice query processing works');
            console.log('🎤 Query:', response.query);
            console.log('🤖 Response:', response.response.substring(0, 100) + '...');
            resolve(true);
          } else {
            console.log('❌ Voice query processing failed');
            resolve(false);
          }
        } catch (e) {
          console.log('❌ Invalid voice query response');
          resolve(false);
        }
      });
    });

    req.on('error', () => {
      console.log('❌ Voice query API is not accessible');
      resolve(false);
    });

    req.write(postData);
    req.end();
  });
};

// Run all tests
async function runTests() {
  console.log('🚀 Starting VocalRoute Application Tests...\n');

  const serverRunning = await testServer();
  if (!serverRunning) {
    console.log('\n❌ Application is not ready. Please start the server first.');
    return;
  }

  await testAPI();
  await testVoiceQuery();

  console.log('\n🎉 Application Tests Complete!');
  console.log('\n📱 To use the application:');
  console.log('1. Open your browser');
  console.log('2. Navigate to: http://localhost:5500');
  console.log('3. Click the microphone button');
  console.log('4. Ask questions like:');
  console.log('   - "When is the next train from Delhi to Mumbai?"');
  console.log('   - "Show me Delhi Metro from Rajiv Chowk to Huda City Centre"');
  console.log('   - "What is the fare for Mumbai BEST bus number 312?"');
}

runTests().catch(console.error);
