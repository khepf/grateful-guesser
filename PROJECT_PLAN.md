# Grateful Dead Year Guesser - Project Plan

## Game Overview
A real-time multiplayer web browser game where players compete to guess the correct year of randomly selected Grateful Dead shows from the Internet Archive. First player to reach 25 correct guesses wins the game.

## Core Game Mechanics
- **Audio Source**: Random Grateful Dead shows from https://archive.org
- **Gameplay**: Players listen to a random point in a show and guess the year
- **Scoring**: First correct guess per round wins the point
- **Victory Condition**: First player to 25 points wins
- **Turn System**: Each player gets one guess per audio clip
- **Real-time Competition**: Multiple players in synchronized game sessions

## Technical Architecture

### 1. Frontend (Client-Side)
**Technology Stack**: HTML5, CSS3, JavaScript (ES6+), WebSockets
- **Lobby System**
  - Player login/registration
  - Room creation and joining
  - Player list display
  - Game start functionality
- **Game Interface**
  - Audio player with controls
  - Year selection buttons (clickable year options)
  - Real-time score display
  - Chat functionality (optional)
  - Game timer display
- **User Experience**
  - Responsive design for desktop and mobile
  - Real-time updates via WebSocket connections
  - Visual feedback for correct/incorrect guesses

### 2. Backend (Server-Side)
**Technology Stack**: Node.js, Express.js, WebSocket (ws library)
- **Game Server**
  - WebSocket server for real-time communication
  - Game room management
  - Player session handling
  - Game state synchronization
- **Archive.org Integration**
  - API calls to Internet Archive
  - Audio file fetching and serving
  - Metadata extraction (year, show details)
  - Random show/time selection algorithm
- **Game Logic**
  - Turn management
  - Score tracking and validation
  - Win condition checking
  - Round progression

### 3. Database Layer
**Technology Stack**: SQLite (development) / PostgreSQL (production)
- **Tables Structure**:
  - `players` (id, username, password_hash, created_at)
  - `games` (id, created_at, winner_id, game_duration)
  - `game_players` (game_id, player_id, final_score)
  - `rounds` (id, game_id, show_url, correct_year, round_number)
  - `guesses` (id, round_id, player_id, guessed_year, is_correct, timestamp)
  - `player_stats` (player_id, total_games, total_wins, total_correct_guesses)

## Development Phases

### Phase 1: Foundation Setup (Week 1-2)
- [ ] Project structure and repository setup
- [ ] Basic Express.js server with WebSocket support
- [ ] Simple HTML/CSS game interface mockup
- [ ] Database schema creation and setup
- [ ] Archive.org API research and testing

### Phase 2: Core Game Logic (Week 3-4)
- [ ] Archive.org integration for fetching random shows
- [ ] Audio streaming implementation
- [ ] Basic game state management
- [ ] Year selection and validation logic
- [ ] Score tracking system

### Phase 3: Multiplayer Infrastructure (Week 5-6)
- [ ] WebSocket communication protocol
- [ ] Lobby system implementation
- [ ] Real-time game synchronization
- [ ] Player authentication system
- [ ] Game room management

### Phase 4: User Interface Polish (Week 7-8)
- [ ] Responsive game interface design
- [ ] Real-time score updates
- [ ] Visual feedback for game events
- [ ] Audio player controls and visualization
- [ ] Mobile-friendly adaptations

### Phase 5: Database Integration (Week 9-10)
- [ ] Player registration and login
- [ ] Game history tracking
- [ ] Statistics and leaderboards
- [ ] Persistent score storage
- [ ] Data analytics for game performance

### Phase 6: Testing and Optimization (Week 11-12)
- [ ] Unit testing for game logic
- [ ] Integration testing for multiplayer features
- [ ] Performance optimization
- [ ] Browser compatibility testing
- [ ] Load testing for concurrent players

## Archive.org Integration Details

### API Endpoints to Use:
- **Search API**: `https://archive.org/advancedsearch.php`
  - Filter by collection: "GratefulDead"
  - Filter by mediatype: "etree"
  - Get random shows with audio files
- **Metadata API**: `https://archive.org/metadata/{identifier}`
  - Extract show date and year information
- **Download API**: `https://archive.org/download/{identifier}/{filename}`
  - Stream audio files directly

### Data Extraction Strategy:
1. Query for Grateful Dead shows with available audio
2. Random selection from results
3. Extract year from show metadata or identifier
4. Generate random start time within audio duration
5. Serve audio segment to players

## Game Flow Specification

### 1. Lobby Phase
1. Player enters username and joins lobby
2. Players can create or join existing game rooms
3. Room creator starts the game when ready
4. Minimum 2 players required to start

### 2. Game Phase
1. Server selects random Grateful Dead show
2. Audio starts playing from random timestamp
3. Players see year options (range: 1965-1995)
4. First correct guess wins the round
5. Scores update in real-time
6. Next round begins automatically
7. Game continues until someone reaches 25 points

### 3. End Game Phase
1. Winner announcement and final scores
2. Game statistics display
3. Option to play again or return to lobby
4. Scores saved to player profiles

## Year Selection Interface
- Display years as clickable buttons or dropdown
- Highlight selected year before submission
- Show remaining players who haven't guessed
- Visual indicators for correct/incorrect guesses
- Real-time feedback on guess submissions

## Technical Considerations

### Performance Optimization
- Audio file caching for frequently played shows
- Lazy loading of year options
- Efficient WebSocket message handling
- Database query optimization for statistics

### Security Measures
- Input validation for all user data
- Rate limiting for API calls and guesses
- Secure WebSocket connections (WSS in production)
- SQL injection prevention
- XSS protection

### Scalability Planning
- Horizontal scaling capability for game servers
- Database connection pooling
- CDN integration for audio file delivery
- Load balancing for high concurrent users

## Future Enhancement Ideas
- **Advanced Features**:
  - Song/venue guessing modes
  - Tournament brackets
  - Spectator mode
  - Custom game room settings
  - Audio visualization during playback
- **Social Features**:
  - Friends system
  - Private rooms with invite codes
  - Chat integration
  - Player profiles and avatars
- **Analytics**:
  - Detailed game statistics
  - Most challenging years/shows
  - Player performance trends
  - Popular show tracking

## Development Tools & Resources
- **Code Editor**: VS Code with relevant extensions
- **Version Control**: Git with GitHub repository
- **Testing**: Jest for unit testing, Cypress for E2E
- **Deployment**: Heroku or DigitalOcean for hosting
- **Audio Handling**: Web Audio API for advanced features
- **Documentation**: Archive.org API documentation
- **Design**: Figma for UI/UX mockups

## Success Metrics
- Concurrent player capacity (target: 100+ players)
- Game completion rate (target: >80%)
- Player retention rate
- Average game duration
- API response times
- Database query performance

---

## Next Steps
1. Set up development environment
2. Create basic project structure
3. Test Archive.org API integration
4. Build minimal viable prototype
5. Iterate based on testing feedback

*This plan serves as our development roadmap and will be updated as we progress through implementation.*
