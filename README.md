# Grateful Dead Year Guesser

A multiplayer web browser game where players compete to guess the year of randomly selected Grateful Dead shows from the Internet Archive.

## Project Structure

```
songtrivia/
├── server.js              # Main Express server
├── package.json           # Dependencies and scripts
├── PROJECT_PLAN.md        # Detailed project plan
├── test-archive-api.js    # Archive.org API testing script
├── public/                # Frontend files
│   └── index.html         # Test interface
├── src/                   # Source code
│   └── services/          # Backend services
│       └── ArchiveService.js  # Archive.org integration
└── tests/                 # Test files
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Test Archive.org API integration:**
   ```bash
   npm run test:api
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to test the API integration

## Current Status

- ✅ Basic project structure set up
- ✅ Archive.org API integration implemented
- ✅ Random show fetching with audio files
- ✅ Year extraction from show metadata
- ✅ Basic test interface for API validation
- ⏳ WebSocket multiplayer functionality (next phase)
- ⏳ Database integration (next phase)
- ⏳ Game lobby system (next phase)

## API Testing

The project includes a test interface at the root URL that allows you to:
- Test connection to Archive.org
- Fetch random Grateful Dead shows
- Play audio files directly from Archive.org
- Test the year guessing interface

## Archive.org Integration

The `ArchiveService` class handles:
- Searching the Grateful Dead collection
- Fetching show metadata and audio files
- Extracting years from various date formats
- Serving random shows for gameplay

## Next Steps

Refer to `PROJECT_PLAN.md` for the complete development roadmap. The next major phases include:
1. WebSocket implementation for real-time multiplayer
2. Database schema and player management
3. Game lobby and room system
4. Full UI/UX implementation
