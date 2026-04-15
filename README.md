# King of Swing 26 - Golf Tournament Web App

⛳ A modern React web application for managing and viewing a professional golf tournament called "King of Swing 26" with a 4-day nomad scoring format.

## Features

- **4-Day Nomad Tournament Format**: Players are re-grouped after each day (Days 1-3) based on cumulative Stableford points standings
- **Stableford Scoring**: Automatic calculation of Stableford points based on handicap and par
- **Fantasy Pool System**: Create fantasy pools where participants draft teams and compete based on real player performance
- **Player Management**: Add, edit, and remove players with name, nickname, handicap, and profile photo
- **Score Entry**: Enter gross scores and hole-by-hole data with automatic Stableford point calculation
- **Live Leaderboard**: Real-time cumulative standings with tiebreaker logic (countback, best single round, gross score)
- **Player Profiles**: Detailed player information with career statistics
- **Tournament Bracket**: Visual representation of tournament progress with nomad groupings
- **Fantasy Leaderboard**: Real-time fantasy standings with team breakdowns and player contributions
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

## Project Structure

```
KoS/
├── src/
│   ├── context/
│   │   ├── PlayersContext.jsx    # Player management state
│   │   ├── ScoringContext.jsx    # Stableford calculations & scoring
│   │   ├── TournamentContext.jsx # Tournament format & nomad groupings
│   │   └── FantasyContext.jsx    # Fantasy pool management & scoring
│   ├── pages/
│   │   ├── Leaderboard.jsx           # Cumulative standings
│   │   ├── PlayerProfiles.jsx        # Player details
│   │   ├── PlayerManagement.jsx      # Add/remove/edit players
│   │   ├── ScoringEntry.jsx          # Enter round scores
│   │   ├── Scoring.jsx               # View round scores
│   │   ├── TournamentBracket.jsx     # Tournament management & nomad groupings
│   │   ├── FantasyPoolManagement.jsx # Create and manage fantasy pools
│   │   ├── FantasyTeamBuilder.jsx    # Draft fantasy teams
│   │   ├── FantasyLeaderboard.jsx    # Fantasy pool standings
│   │   └── Rules.jsx                 # Tournament rules
│   ├── App.jsx                   # Main app with routing & providers
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles with Tailwind
├── public/
├── index.html                    # HTML template
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies and scripts
```

## Tournament Format: 4-Day Nomad Scoring

### How It Works

**Day 1 - Initial Groupings**
- Players begin in assigned groupings
- Round 1 scores recorded
- Standings calculated

**After Day 1 - Nomad Grouping Applied**
- Players automatically re-grouped by Stableford points
- Groups of 3: Leaders together, mid-field in separate groups, etc.

**Days 2 & 3 - Progressive Format**
- Each day follows the same pattern
- Scores recorded and cumulative standings updated
- New nomad groupings generate for next day

**Day 4 - Final Round**
- Final groupings locked
- Winner determined by cumulative Stableford points
- Tiebreaker rules applied if needed

### Tiebreaker Rules

1. **Total Stableford Points** (primary)
2. **Best Single Round Score** (1st tiebreaker)
3. **Countback** - Sum of scores in reverse round order (2nd tiebreaker)
4. **Gross Score** - Lowest total strokes (3rd tiebreaker)
5. **Alphabetical** - Player name (final tiebreaker)

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase environment variables locally by copying the example file:
```bash
cp .env.example .env
```

3. Populate `.env` with your Supabase project URL and anon key.

4. Start the development server:
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

## Deployment to Vercel

1. **Prepare the project**:
   - Ensure all dependencies are installed: `npm install`
   - Build the project to verify it works: `npm run build`
   - Add your logo file to `public/logo.png` (120px wide recommended)

2. **Set up Supabase**:
   - Create a Supabase project at https://supabase.com
   - Go to Settings > API to get your project URL and anon key
   - Set up authentication and database tables as needed

3. **Deploy to Vercel**:
   - Push your code to GitHub
   - Connect your GitHub repo to Vercel at https://vercel.com
   - Add environment variables in Vercel dashboard:
     - `VITE_SUPABASE_URL`: Your Supabase project URL
     - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
   - Deploy!

The `vercel.json` configuration ensures proper routing for the SPA.

## Supabase Authentication

This app now uses Supabase user authentication for login and profile lookup.

1. Create a Supabase project.
2. Add the following environment variables to your project and to Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Create a `profiles` table in Supabase with at least these columns:
   - `id` (uuid, primary key)
   - `user_id` (text)
   - `player_id` (integer)
   - `full_name` (text)
   - `nickname` (text)
   - `handicap` (integer)
4. Create optional `players` and `scores` tables for full backend persistence.

## Deploy to Vercel

1. Push your repository to GitHub.
2. Create a new Vercel project and connect the repository.
3. Set the same environment variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Use the default Vite build command:
```bash
npm run build
```
5. Your app will deploy as a static site from the `dist` directory.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint

## Quick Start Guide

### 1. Add Players
Navigate to **Manage Players** and click "+ Add New Player". Enter:
- Full Name
- Nickname
- Handicap (0-36)
- Country
- Bio
- Profile Photo (emoji)

### 2. Enter Scores
Go to **Score Entry** and:
- Select a player
- Choose a round (1-4)
- Enter gross score
- Enter hole-by-hole scores (18 values)
- Scores automatically calculate Stableford points

### 3. Monitor Tournament
Visit **Tournament** to see:
- Current day/round
- Timeline progress
- Cumulative standings
- Auto-generated nomad groupings for next day
- Player groupings for upcoming rounds

### 4. View Leaderboard
**Leaderboard** shows:
- Overall standings across selected rounds
- Total Stableford points
- Gross scores
- Round-by-round breakdowns

## Stableford Scoring System

| Score Description | Points |
|-------------------|--------|
| Albatross (3 under par) | 5 |
| Eagle (2 under par) | 4 |
| Birdie (1 under par) | 3 |
| Par | 2 |
| Bogey (1 over par) | 1 |
| Double bogey or worse | 0 |

## Fantasy Pool System

Create competitive fantasy pools where participants draft teams of real tournament players and earn points based on their actual performance.

### How Fantasy Pools Work

1. **Create a Pool**: Tournament organizer sets up a new fantasy pool with:
   - Pool name and description
   - Team size (3-6 players per team)
   - Scoring type (Stableford points or gross score)
   - Registration or active status

2. **Registration Phase**: Participants join the pool and draft their teams:
   - Each participant selects exactly N players (determined by pool settings)
   - Players can edit or replace their teams during registration
   - Multiple participants can join the same pool

3. **Tournament Begins**: As real tournament scores are entered:
   - Fantasy points auto-calculate for each team
   - Fantasy points = sum of selected players' Stableford points
   - Real-time fantasy leaderboard updates

4. **Fantasy Leaderboard**: Shows:
   - Participant rankings by total fantasy points
   - Each player's tournament rank and point contribution
   - Highest player rank in team
   - Average player rank

### Fantasy Pool Types

- **Standard Pool**: Free-to-join leagues where friends compete
- **Customizable Scoring**: Choose between Stableford points or gross score
- **Flexible Team Sizes**: 3-6 players per team depending on field size
- **Status Tracking**: Registration → Active → Completed workflow

### Quick Start: Fantasy Pools

1. Navigate to **Fantasy**
2. Click **+ Create New Pool**
3. Set pool name, size, and scoring type
4. Share pool link with participants
5. Participants click **Join Pool** and draft teams
6. Start tournament and enter scores
7. View **Fantasy Leaderboard** for real-time standings

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management
- **PostCSS** - CSS processing

## Color Scheme

- **Primary Green**: `#2d5016` (golf-green)
- **Light Green**: `#90ee90` (golf-light)
- **Dark Green**: `#1a3d0a` (golf-dark)

## Database Integration

Currently using local React state (Context API). To integrate a database:

1. **PlayersContext**: Replace `useState` with API calls to fetch/save players
2. **ScoringContext**: Replace score storage with database queries
3. **TournamentContext**: Persist groupings and tournament state to database
4. **FantasyContext**: Store pools and fantasy teams in database

Suggested endpoints:
- `GET/POST /api/players` - Player management
- `GET/POST /api/scores` - Score entry and retrieval
- `GET/POST /api/tournament/groupings` - Nomad groupings
- `GET /api/leaderboard` - Cumulative standings
- `GET/POST /api/fantasy/pools` - Fantasy pool management
- `GET/POST /api/fantasy/pools/:poolId/teams` - Fantasy team management
- `GET /api/fantasy/pools/:poolId/leaderboard` - Fantasy standings

## License

2026 King of Swing Golf Tournament. All rights reserved.
