import { Routes, Route, Link } from 'react-router-dom'
import { PlayersProvider } from './context/PlayersContext'
import { ScoringProvider } from './context/ScoringContext'
import { TournamentProvider } from './context/TournamentContext'
import { FantasyProvider } from './context/FantasyContext'
import { CourseProvider } from './context/CourseContext'
import { SocialProvider } from './context/SocialContext'
import { StatsProvider } from './context/StatsContext'
import { TournamentHistoryProvider } from './context/TournamentHistoryContext'
import { useAuth, AuthProvider } from './context/AuthContext'
import Leaderboard from './pages/Leaderboard'
import PlayerProfiles from './pages/PlayerProfiles'
import PlayerManagement from './pages/PlayerManagement'
import Scoring from './pages/Scoring'
import ScoringEntry from './pages/ScoringEntry'
import TournamentBracket from './pages/TournamentBracket'
import FantasyPoolManagement from './pages/FantasyPoolManagement'
import FantasyTeamBuilder from './pages/FantasyTeamBuilder'
import FantasyLeaderboard from './pages/FantasyLeaderboard'
import CourseManagement from './pages/CourseManagement'
import CourseScorecard from './pages/CourseScorecard'
import StatsDashboard from './pages/StatsDashboard'
import YearOverYearHistory from './pages/YearOverYearHistory'
import HallOfFame from './pages/HallOfFame'
import TrashTalk from './pages/TrashTalk'
import Rules from './pages/Rules'
import RequireAuth from './components/RequireAuth'
import Login from './pages/Login'
import MyStats from './pages/MyStats'

function AppContent() {
  const { user, loading, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-golf-green text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between h-full gap-3 py-3">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <img src="/logo.png" alt="King of Swing Logo" className="w-20 md:w-30 mr-3" />
                <span className="text-2xl font-bold">King of Swing 26</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm overflow-x-auto">
              <Link 
                to="/tournament" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Tournament
              </Link>
              <Link 
                to="/fantasy" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Fantasy
              </Link>
              <Link 
                to="/leaderboard" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Board
              </Link>
              <Link 
                to="/entry" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Scores
              </Link>
              <Link 
                to="/courses" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Courses
              </Link>
              <Link 
                to="/stats" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Stats
              </Link>
              <Link 
                to="/history" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                History
              </Link>
              <Link 
                to="/hall-of-fame" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Hall of Fame
              </Link>
              <Link 
                to="/trash-talk" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Trash Talk
              </Link>
              <Link 
                to="/my-stats" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                My Stats
              </Link>
              <Link 
                to="/manage" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Players
              </Link>
              <Link 
                to="/rules" 
                className="hover:bg-golf-dark px-1 md:px-3 py-2 rounded-md transition-colors whitespace-nowrap"
              >
                Rules
              </Link>
            </div>
            <div className="flex items-center gap-3">
              {!loading && user ? (
                <>
                  <span className="hidden md:inline text-sm text-white/80">{user.email}</span>
                  <button
                    onClick={signOut}
                    className="bg-white text-golf-dark px-3 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="bg-white text-golf-dark px-3 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors"
                >
                  Sign In
                </Link>
              )}
          </div>
        </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<TournamentBracket />} />
          <Route path="/tournament" element={<TournamentBracket />} />
          <Route path="/fantasy" element={<FantasyPoolManagement />} />
          <Route path="/fantasy/:poolId" element={<FantasyTeamBuilder />} />
          <Route path="/fantasy/:poolId/leaderboard" element={<FantasyLeaderboard />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/players" element={<PlayerProfiles />} />
          <Route path="/manage" element={<PlayerManagement />} />
          <Route path="/entry" element={<RequireAuth><ScoringEntry /></RequireAuth>} />
          <Route path="/my-stats" element={<RequireAuth><MyStats /></RequireAuth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/scoring" element={<Scoring />} />
          <Route path="/courses" element={<CourseManagement />} />
          <Route path="/courses/:courseId" element={<CourseScorecard />} />
          <Route path="/stats" element={<StatsDashboard />} />
          <Route path="/history" element={<YearOverYearHistory />} />
          <Route path="/hall-of-fame" element={<HallOfFame />} />
          <Route path="/trash-talk" element={<TrashTalk />} />
          <Route path="/rules" element={<Rules />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-golf-dark text-white text-center py-6 mt-12">
        <p>&copy; 2026 King of Swing Golf Tournament. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <PlayersProvider>
      <ScoringProvider>
        <TournamentProvider>
          <FantasyProvider>
            <CourseProvider>
              <SocialProvider>
                <StatsProvider>
                  <TournamentHistoryProvider>
                    <AuthProvider>
                      <AppContent />
                    </AuthProvider>
                  </TournamentHistoryProvider>
                </StatsProvider>
              </SocialProvider>
            </CourseProvider>
          </FantasyProvider>
        </TournamentProvider>
      </ScoringProvider>
    </PlayersProvider>
  )
}
