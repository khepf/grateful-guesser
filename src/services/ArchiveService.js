const axios = require('axios');

class ArchiveService {
    constructor() {
        this.baseUrl = 'https://archive.org';
        this.searchUrl = 'https://archive.org/advancedsearch.php';
        this.gratefulDeadCollection = 'GratefulDead';
    }

    /**
     * Test connection to Archive.org
     */
    async testConnection() {
        try {
            console.log('🌐 Testing connection to Archive.org...');
            const response = await axios.get(this.searchUrl, {
                params: {
                    q: 'collection:GratefulDead',
                    fl: 'identifier,title,date,year',
                    rows: 5,
                    output: 'json'
                },
                timeout: 10000
            });

            const data = response.data;
            const numFound = data.response?.numFound || 0;
            const docs = data.response?.docs || [];

            console.log(`✅ Found ${numFound} Grateful Dead shows in archive`);
            return {
                success: true,
                totalShows: numFound,
                sampleShows: docs.slice(0, 3),
                message: `Successfully connected to Archive.org. Found ${numFound} Grateful Dead shows.`
            };
        } catch (error) {
            console.error('❌ Archive.org connection failed:', error.message);
            return {
                success: false,
                error: error.message,
                message: 'Failed to connect to Archive.org'
            };
        }
    }

    /**
     * Search for Grateful Dead shows with MP3 files
     */
    async searchShows(limit = 50) {
        try {
            console.log(`🔍 Searching for ${limit} Grateful Dead shows with MP3 files...`);
            
            // Try different search strategies to find actual MP3 files
            const searchQueries = [
                'collection:etree AND subject:"Grateful Dead" AND format:"128Kbps MP3"',
                'collection:etree AND creator:"Grateful Dead" AND format:"VBR MP3"',
                'mediatype:audio AND title:"Grateful Dead" AND format:"MP3"'
            ];
            
            let allShows = [];
            
            for (const query of searchQueries) {
                try {
                    console.log(`🔍 Trying: ${query.substring(0, 40)}...`);
                    const response = await axios.get(this.searchUrl, {
                        params: {
                            q: query,
                            fl: 'identifier,title,date,year,collection',
                            rows: Math.ceil(limit / searchQueries.length),
                            output: 'json',
                            sort: 'random'
                        },
                        timeout: 10000
                    });

                    const docs = response.data.response?.docs || [];
                    console.log(`  → Found ${docs.length} shows`);
                    allShows = allShows.concat(docs);
                    
                    if (allShows.length > 15) break;
                    
                } catch (searchError) {
                    console.log(`  → Search failed: ${searchError.message}`);
                }
            }
            
            // Remove duplicates
            const uniqueShows = [];
            const seenIds = new Set();
            
            for (const show of allShows) {
                if (!seenIds.has(show.identifier)) {
                    seenIds.add(show.identifier);
                    uniqueShows.push(show);
                }
            }
            
            console.log(`✅ Found ${uniqueShows.length} unique shows`);
            
            return uniqueShows.map(doc => ({
                identifier: doc.identifier,
                title: doc.title,
                date: doc.date,
                year: this.extractYear(doc),
                collection: doc.collection
            }));
        } catch (error) {
            console.error('❌ Error searching shows:', error.message);
            throw new Error(`Search failed: ${error.message}`);
        }
    }

    /**
     * Get detailed metadata for a specific show
     */
    async getShowMetadata(identifier) {
        try {
            console.log(`📋 Getting metadata for show: ${identifier}`);
            const url = `${this.baseUrl}/metadata/${identifier}`;
            const response = await axios.get(url, { timeout: 10000 });
            const metadata = response.data;
            const files = metadata.files || [];

            // Look for MP3 files
            const audioFiles = files.filter(file => 
                file.name && 
                file.name.toLowerCase().endsWith('.mp3') && 
                file.source === 'original'
            );

            console.log(`🎵 Found ${audioFiles.length} MP3 files for ${identifier}`);
            
            if (audioFiles.length === 0) {
                // Debug: show what file types we found
                const allFileTypes = [...new Set(files.map(f => f.name ? f.name.split('.').pop() : 'unknown'))];
                console.log(`  → Available file types: ${allFileTypes.join(', ')}`);
            }

            return {
                identifier,
                metadata: metadata.metadata,
                audioFiles: audioFiles.map(file => ({
                    name: file.name,
                    size: file.size,
                    length: file.length,
                    format: 'MP3',
                    originalUrl: `${this.baseUrl}/download/${identifier}/${file.name}`,
                    proxyUrl: `/api/audio/${identifier}/${encodeURIComponent(file.name)}`
                }))
            };
        } catch (error) {
            console.error(`❌ Error getting metadata for ${identifier}:`, error.message);
            throw new Error(`Failed to get metadata: ${error.message}`);
        }
    }

    /**
     * Get a random show with MP3 files
     */
    async getRandomShow(maxRetries = 10) {
        let retries = 0;
        
        while (retries < maxRetries) {
            try {
                console.log(`🎲 Getting random Grateful Dead show... (attempt ${retries + 1})`);
                
                const shows = await this.searchShows(30);
                
                if (shows.length === 0) {
                    throw new Error('No shows found');
                }

                const randomShow = shows[Math.floor(Math.random() * shows.length)];
                console.log(`🎯 Selected show: ${randomShow.identifier} (${randomShow.year})`);

                const metadata = await this.getShowMetadata(randomShow.identifier);
                
                if (metadata.audioFiles.length === 0) {
                    console.log(`⚠️ No MP3 files found for ${randomShow.identifier}, trying another show...`);
                    retries++;
                    continue;
                }

                const randomFile = metadata.audioFiles[Math.floor(Math.random() * metadata.audioFiles.length)];

                return {
                    identifier: randomShow.identifier,
                    title: randomShow.title || metadata.metadata?.title || `Show ${randomShow.date}`,
                    date: randomShow.date,
                    year: randomShow.year,
                    collection: randomShow.collection,
                    audioFile: randomFile,
                    totalFiles: metadata.audioFiles.length
                };

            } catch (error) {
                console.error(`❌ Error getting random show (attempt ${retries + 1}):`, error.message);
                retries++;
                
                if (retries >= maxRetries) {
                    throw new Error(`Failed to find a suitable show after ${maxRetries} attempts: ${error.message}`);
                }
            }
        }
    }

    /**
     * Extract year from show data
     */
    extractYear(show) {
        if (show.year) return parseInt(show.year);
        if (show.date) {
            const yearMatch = show.date.match(/(\d{4})/);
            if (yearMatch) return parseInt(yearMatch[1]);
        }
        return null;
    }
}

module.exports = ArchiveService;