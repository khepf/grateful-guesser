// Direct test script to verify Archive.org API
const ArchiveService = require('./src/services/ArchiveService');

async function testArchiveAPI() {
    console.log('🎵 Testing Archive.org API Integration\n');
    
    const archiveService = new ArchiveService();
    
    try {
        // Test 1: Basic connection
        console.log('=== TEST 1: Connection Test ===');
        const connectionTest = await archiveService.testConnection();
        console.log('Result:', connectionTest);
        console.log('');
        
        if (!connectionTest.success) {
            console.log('❌ Connection failed, stopping tests');
            return;
        }
        
        // Test 2: Get random show
        console.log('=== TEST 2: Random Show Test ===');
        const randomShow = await archiveService.getRandomShow();
        console.log('Random Show Data:');
        console.log('- Identifier:', randomShow.identifier);
        console.log('- Title:', randomShow.title);
        console.log('- Date:', randomShow.date);
        console.log('- Year:', randomShow.correctYear);
        console.log('- Audio File:', randomShow.audioFile.name);
        console.log('- Audio URL:', randomShow.audioFile.url);
        console.log('- File Size:', (randomShow.audioFile.size / 1024 / 1024).toFixed(2), 'MB');
        console.log('');
        
        // Test 3: Year extraction
        console.log('=== TEST 3: Year Options ===');
        const yearOptions = archiveService.getYearOptions();
        console.log('Available years:', yearOptions.length, 'options');
        console.log('Range:', yearOptions[0], 'to', yearOptions[yearOptions.length - 1]);
        console.log('');
        
        console.log('✅ All tests completed successfully!');
        console.log('🎯 The Archive.org integration is working properly.');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error('Stack trace:', error.stack);
    }
}

// Run the test
testArchiveAPI();
