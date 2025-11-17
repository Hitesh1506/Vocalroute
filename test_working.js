const http = require('http');

// Test the server
function testServer() {
    console.log('🧪 Testing VocalRoute Server...\n');
    
    // Test API endpoint
    const postData = JSON.stringify({ query: 'train 12001 status' });
    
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
        
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            try {
                const response = JSON.parse(data);
                console.log('✅ API Test Results:');
                console.log('📋 Query:', response.query);
                console.log('📊 Response:', response.response);
                
                if (response.data && response.data.length > 0) {
                    const train = response.data[0];
                    console.log('\n🚂 Train Information:');
                    console.log('🔢 Train Number:', train.trainNumber);
                    console.log('🚄 Train Name:', train.trainName);
                    console.log('🛤️  Route:', train.route);
                    console.log('📍 Current Location:', train.currentLocation);
                    console.log('⏰ Status:', train.currentStatus);
                    console.log('⏱️  Delay:', train.delay);
                    console.log('📡 Source:', train.source);
                    console.log('🔴 Live:', train.isLive ? 'Yes' : 'No');
                }
                
                console.log('\n✅ Server is working correctly!');
                console.log('🌐 Frontend URL: http://localhost:5500/frontend/improved.html');
                console.log('📱 Alternative: http://localhost:5500/frontend/index.html');
                
            } catch (error) {
                console.error('❌ Error parsing response:', error);
            }
        });
    });
    
    req.on('error', (error) => {
        console.error('❌ Server connection failed:', error.message);
        console.log('💡 Make sure to run: node simple_server.js');
    });
    
    req.write(postData);
    req.end();
}

// Test different queries
function testMultipleQueries() {
    const queries = [
        'train 12001 status',
        'train 22439 location', 
        'bus from Delhi to Mumbai',
        'metro from Rajiv Chowk'
    ];
    
    console.log('\n🔄 Testing multiple queries...\n');
    
    queries.forEach((query, index) => {
        setTimeout(() => {
            console.log(`\n📝 Test ${index + 1}: "${query}"`);
            testQuery(query);
        }, index * 1000);
    });
}

function testQuery(query) {
    const postData = JSON.stringify({ query });
    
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
                console.log(`✅ ${response.response}`);
                if (response.data[0]) {
                    console.log(`   📍 ${response.data[0].currentLocation || 'Location available'}`);
                }
            } catch (error) {
                console.log('❌ Query failed');
            }
        });
    });
    
    req.on('error', () => console.log('❌ Connection failed'));
    req.write(postData);
    req.end();
}

// Run tests
testServer();
setTimeout(testMultipleQueries, 2000);