const express = require('express');
const cors = require('cors');
const path = require('path');
const ArchiveService = require('./src/services/ArchiveService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Service instance
const archiveService = new ArchiveService();

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to proxy audio files (MP3/OGG - browser compatible formats)
app.get('/api/audio/:identifier/:filename', async (req, res) => {
    try {
        const { identifier, filename } = req.params;
        const audioUrl = `https://archive.org/download/${identifier}/${filename}`;
        const fileExtension = filename.split('.').pop().toLowerCase();
        
        console.log(`🎵 Proxying ${fileExtension.toUpperCase()}: ${audioUrl}`);
        
        // Forward the audio request with proper headers
        const axios = require('axios');
        const response = await axios({
            method: 'GET',
            url: audioUrl,
            responseType: 'stream',
            timeout: 30000
        });
        
        // Set appropriate headers based on file type
        let contentType = 'audio/mpeg'; // default for MP3
        if (fileExtension === 'ogg') {
            contentType = 'audio/ogg';
        }
        
        res.set({
            'Content-Type': contentType,
            'Content-Length': response.headers['content-length'],
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'public, max-age=3600'
        });
        
        // Pipe the audio stream
        response.data.pipe(res);
        
    } catch (error) {
        console.error('Error proxying audio:', error.message);
        res.status(500).json({ error: 'Failed to load audio file' });
    }
});

// API endpoint to get a random Grateful Dead show
app.get('/api/random-show', async (req, res) => {
    try {
        console.log(`🎲 Random MP3 show request`);
        const showData = await archiveService.getRandomShow();
        res.json(showData);
    } catch (error) {
        console.error('Error fetching random show:', error.message);
        res.status(500).json({ error: 'Failed to fetch random show' });
    }
});

// API endpoint to test archive.org connectivity
app.get('/api/test-archive', async (req, res) => {
    try {
        const testResult = await archiveService.testConnection();
        res.json(testResult);
    } catch (error) {
        console.error('Archive test failed:', error.message);
        res.status(500).json({ error: 'Archive connection test failed' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🎵 Grateful Dead Year Guesser server running on port ${PORT}`);
    console.log(`🌐 Open http://localhost:${PORT} to view the game`);
});

module.exports = app;
