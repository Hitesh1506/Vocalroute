#!/usr/bin/env node

/**
 * Enhanced API Test Script for VocalRoute
 * Tests all the new API integrations and fallback systems
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5500';
const COLORS = {
    GREEN: '\x1b[32m',
    RED: '\x1b[31m',
    YELLOW: '\x1b[33m',
    BLUE: '\x1b[34m',
    RESET: '\x1b[0m',
    BOLD: '\x1b[1m'
};

function log(message, color = COLORS.RESET) {
    console.log(`${color}${message}${COLORS.RESET}`);
}

async function testEndpoint(endpoint, description) {
    try {
        log(`\n${COLORS.BLUE}Testing: ${description}${COLORS.RESET}`);
        log(`Endpoint: ${endpoint}`);
        
        const startTime = Date.now();
        const response = await axios.get(`${BASE_URL}${endpoint}`, { timeout: 10000 });
        const duration = Date.now() - startTime;
        
        if (response.status === 200) {
            log(`✅ SUCCESS - Status: ${response.status} (${duration}ms)`, COLORS.GREEN);
            
            // Show key data from response
            if (response.data) {
                if (response.data.trainNumber) {
                    log(`   Train: ${response.data.trainNumber} - ${response.data.trainName || 'Unknown'}`);
                }
                if (response.data.pnr) {
                    log(`   PNR: ${response.data.pnr} - Status: ${response.data.status || 'Unknown'}`);
                }
                if (response.data.city) {
                    log(`   City: ${response.data.city} - Temp: ${response.data.temperature}°C`);
                }
                if (response.data.apiHealth) {
                    log(`   API Health: Railway=${response.data.apiHealth.railway}, GTFS=${response.data.apiHealth.gtfs}`);
                }
            }
            return true;
        } else {
            log(`❌ FAILED - Status: ${response.status}`, COLORS.RED);
            return false;
        }
    } catch (error) {
        log(`❌ ERROR - ${error.message}`, COLORS.RED);
        if (error.response) {
            log(`   Response Status: ${error.response.status}`);
            log(`   Response Data: ${JSON.stringify(error.response.data)}`);
        }
        return false;
    }
}

async function testPostEndpoint(endpoint, data, description) {
    try {
        log(`\n${COLORS.BLUE}Testing: ${description}${COLORS.RESET}`);
        log(`Endpoint: ${endpoint}`);
        log(`Data: ${JSON.stringify(data)}`);
        
        const startTime = Date.now();
        const response = await axios.post(`${BASE_URL}${endpoint}`, data, { 
            timeout: 15000,
            headers: { 'Content-Type': 'application/json' }
        });
        const duration = Date.now() - startTime;
        
        if (response.status === 200) {
            log(`✅ SUCCESS - Status: ${response.status} (${duration}ms)`, COLORS.GREEN);
            
            if (response.data && response.data.data) {
                log(`   Results: ${response.data.data.length} transport options found`);
                response.data.data.forEach((item, index) => {
                    if (index < 3) { // Show first 3 results
                        log(`   ${index + 1}. ${item.trainName || item.route || 'Unknown'} - ${item.currentStatus || 'Available'}`);
                    }
                });
            }
            return true;
        } else {
            log(`❌ FAILED - Status: ${response.status}`, COLORS.RED);
            return false;
        }
    } catch (error) {
        log(`❌ ERROR - ${error.message}`, COLORS.RED);
        return false;
    }
}

async function runTests() {
    log(`${COLORS.BOLD}${COLORS.BLUE}🚀 VocalRoute Enhanced API Test Suite${COLORS.RESET}`);
    log(`${COLORS.BOLD}Testing enhanced API integrations...${COLORS.RESET}`);
    
    let passed = 0;
    let total = 0;
    
    // Test API endpoints
    const tests = [
        // Health check
        ['/api/health', 'System Health Check'],
        
        // Train status tests
        ['/api/train/12001/status', 'Live Train Status (Shatabdi Express)'],
        ['/api/train/12951/status', 'Live Train Status (Rajdhani Express)'],
        
        // PNR tests
        ['/api/pnr/1234567890', 'PNR Status Check'],
        ['/api/pnr/9876543210', 'PNR Status Check (Alternative)'],
        
        // Weather tests
        ['/api/weather/delhi', 'Weather Impact - Delhi'],
        ['/api/weather/mumbai', 'Weather Impact - Mumbai'],
        
        // Voice query tests
        [null, { query: 'show me train 12001 status' }, 'Voice Query - Train Status'],
        [null, { query: 'bus from Delhi to Mumbai' }, 'Voice Query - Bus Route'],
        [null, { query: 'metro from Rajiv Chowk to Huda City Centre' }, 'Voice Query - Metro Route'],
        [null, { query: 'weather impact Delhi transport' }, 'Voice Query - Weather Impact']
    ];
    
    for (const test of tests) {
        total++;
        
        if (test[0] === null) {
            // POST request test
            const success = await testPostEndpoint('/api/query', test[1], test[2]);
            if (success) passed++;
        } else {
            // GET request test
            const success = await testEndpoint(test[0], test[1]);
            if (success) passed++;
        }
        
        // Small delay between tests
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Summary
    log(`\n${COLORS.BOLD}📊 Test Results Summary${COLORS.RESET}`);
    log(`Total Tests: ${total}`);
    log(`Passed: ${passed}`, COLORS.GREEN);
    log(`Failed: ${total - passed}`, COLORS.RED);
    log(`Success Rate: ${Math.round((passed / total) * 100)}%`);
    
    if (passed === total) {
        log(`\n🎉 All tests passed! Enhanced API integration is working perfectly!`, COLORS.GREEN);
    } else if (passed > total / 2) {
        log(`\n⚠️  Most tests passed. Some APIs may be down, but fallback system is working.`, COLORS.YELLOW);
    } else {
        log(`\n❌ Many tests failed. Check server status and API connectivity.`, COLORS.RED);
    }
    
    log(`\n${COLORS.BOLD}💡 Tips:${COLORS.RESET}`);
    log(`- Make sure the server is running: npm run dev`);
    log(`- Check the improved frontend: http://localhost:5500/improved.html`);
    log(`- API status indicators show real-time health in the UI`);
    log(`- The system uses fallback simulation when APIs are unavailable`);
}

// Run the tests
if (require.main === module) {
    runTests().catch(error => {
        log(`\n❌ Test suite failed: ${error.message}`, COLORS.RED);
        process.exit(1);
    });
}

module.exports = { runTests, testEndpoint, testPostEndpoint };
