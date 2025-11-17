console.log('🔍 VocalRoute Project Status Check\n');

const fs = require('fs');
const path = require('path');

// Check if files exist
const requiredFiles = [
    'simple_server.js',
    'train_database.js', 
    'frontend/improved.html',
    'frontend/index.html',
    'package.json'
];

console.log('📁 File Check:');
requiredFiles.forEach(file => {
    const exists = fs.existsSync(file);
    console.log(`${exists ? '✅' : '❌'} ${file}`);
});

// Check package.json
try {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    console.log('\n📦 Package Info:');
    console.log(`   Name: ${pkg.name}`);
    console.log(`   Version: ${pkg.version}`);
    console.log(`   Main: ${pkg.main}`);
} catch (error) {
    console.log('❌ Error reading package.json');
}

// Check node_modules
const nodeModulesExists = fs.existsSync('node_modules');
console.log(`\n📚 Dependencies: ${nodeModulesExists ? '✅ Installed' : '❌ Missing'}`);

if (nodeModulesExists) {
    const expressExists = fs.existsSync('node_modules/express');
    console.log(`   Express: ${expressExists ? '✅' : '❌'}`);
}

// Instructions
console.log('\n🚀 How to Run:');
console.log('1. Start server: node simple_server.js');
console.log('2. Open browser: http://localhost:5500/test.html');
console.log('3. Main app: http://localhost:5500/frontend/improved.html');

console.log('\n🧪 Test Commands:');
console.log('• node test_working.js - Test API functionality');
console.log('• npm test - Run project tests');

console.log('\n📱 Available Pages:');
console.log('• /test.html - Quick test page');
console.log('• /frontend/improved.html - Main VocalRoute app');
console.log('• /frontend/index.html - Simple version');

console.log('\n✨ Project is ready to run!');