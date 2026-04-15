import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTournamentHistory } from '../context/TournamentHistoryContext';

const YearOverYearHistory = () => {
  const { getAllHistory, compareYears, getPlayerHistory } = useTournamentHistory();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [compareMode, setCompareMode] = useState(false);
  const [year1, setYear1] = useState(2025);
  const [year2, setYear2] = useState(2024);

  const history = getAllHistory();
  const playerHistory = selectedPlayer ? getPlayerHistory(selectedPlayer) : null;
  const comparison = compareMode && year1 && year2 ? compareYears(year1, year2) : null;

  // Get unique player names from history
  const uniquePlayers = [...new Set(history.flatMap(y => y.topThree.map(p => p.playerName)))];

  return (
    <div>
      <h1 className="page-header">🏆 Tournament History</h1>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => {
              setCompareMode(false);
              setSelectedPlayer(null);
            }}
            className={`px-6 py-3 font-semibold transition-colors ${
              !compareMode && !selectedPlayer
                ? 'border-b-4 border-golf-green text-golf-green'
                : 'text-gray-600 hover:text-golf-green'
            }`}
          >
            All Years
          </button>
          <button
            onClick={() => setCompareMode(true)}
            className={`px-6 py-3 font-semibold transition-colors ${
              compareMode
                ? 'border-b-4 border-golf-green text-golf-green'
                : 'text-gray-600 hover:text-golf-green'
            }`}
          >
            Compare Years
          </button>
          <button
            onClick={() => setSelectedPlayer(selectedPlayer ? null : uniquePlayers[0])}
            className={`px-6 py-3 font-semibold transition-colors ${
              selectedPlayer && !compareMode
                ? 'border-b-4 border-golf-green text-golf-green'
                : 'text-gray-600 hover:text-golf-green'
            }`}
          >
            Player History
          </button>
        </div>
        <Link
          to="/hall-of-fame"
          className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-golf-green text-white font-semibold shadow-lg hover:bg-golf-dark transition-colors"
        >
          View Hall of Fame
        </Link>
      </div>

      {/* All Years View */}
      {!compareMode && !selectedPlayer && (
        <div className="space-y-6">
          {history.map((yearData) => (
            <div key={yearData.year} className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-golf-green">King of Swing {yearData.year}</h2>
                <div className="text-right">
                  <div className="text-sm text-gray-600">{yearData.totalParticipants} Participants</div>
                  <div className="text-lg font-bold text-gray-800">Best: {yearData.bestScore} | Avg: {yearData.averageScore}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {yearData.topThree.map((winner, idx) => (
                  <div
                    key={idx}
                    className={`card ${
                      idx === 0
                        ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white'
                        : idx === 1
                        ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white'
                        : 'bg-gradient-to-br from-orange-400 to-orange-600 text-white'
                    }`}
                  >
                    <div className="text-4xl mb-2 text-center">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                    </div>
                    <h3 className="text-lg font-bold text-center"># {winner.rank}</h3>
                    <p className="text-center font-semibold text-xl mb-3">{winner.playerName}</p>
                    <div className="bg-white bg-opacity-20 rounded p-2 text-center mb-2">
                      <div className="text-sm opacity-90">Total Points</div>
                      <div className="text-2xl font-bold">{winner.totalPoints}</div>
                    </div>
                    <div className="bg-white bg-opacity-20 rounded p-2 text-center">
                      <div className="text-sm opacity-90">Gross Score</div>
                      <div className="text-2xl font-bold">{winner.grossScore}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-700 mb-2">Final Leaderboard</h4>
                <div className="space-y-1 text-sm">
                  {yearData.topThree.map((entry, idx) => (
                    <div key={idx} className="flex justify-between text-gray-700">
                      <span>#{entry.rank} - {entry.playerName}</span>
                      <span className="font-semibold">{entry.totalPoints} pts</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Compare Years View */}
      {compareMode && (
        <div className="space-y-6">
          <div className="card bg-blue-50 border border-blue-200">
            <h2 className="text-lg font-bold text-blue-900 mb-4">Compare Tournament Years</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Year 1</label>
                <select
                  value={year1}
                  onChange={(e) => setYear1(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                >
                  {history.map(y => (
                    <option key={y.year} value={y.year}>
                      {y.year}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Year 2</label>
                <select
                  value={year2}
                  onChange={(e) => setYear2(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                >
                  {history.map(y => (
                    <option key={y.year} value={y.year}>
                      {y.year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {comparison && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Year 1 Data */}
              <div className="card">
                <h3 className="text-xl font-bold text-golf-green mb-4">King of Swing {comparison.year1.data.year}</h3>
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 rounded p-4">
                    <p className="text-sm text-gray-600">🏆 Champion</p>
                    <p className="text-xl font-bold text-gray-800">{comparison.year1.winner.playerName}</p>
                    <p className="text-sm text-gray-600 mt-1">{comparison.year1.winner.totalPoints} pts, {comparison.year1.winner.grossScore} score</p>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Participants</span>
                    <span className="font-semibold">{comparison.year1.data.totalParticipants}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Best Score</span>
                    <span className="font-semibold">{comparison.year1.data.bestScore}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-700">Average Score</span>
                    <span className="font-semibold">{comparison.year1.data.averageScore}</span>
                  </div>
                </div>
              </div>

              {/* Year 2 Data */}
              <div className="card">
                <h3 className="text-xl font-bold text-golf-green mb-4">King of Swing {comparison.year2.data.year}</h3>
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-yellow-100 to-yellow-50 rounded p-4">
                    <p className="text-sm text-gray-600">🏆 Champion</p>
                    <p className="text-xl font-bold text-gray-800">{comparison.year2.winner.playerName}</p>
                    <p className="text-sm text-gray-600 mt-1">{comparison.year2.winner.totalPoints} pts, {comparison.year2.winner.grossScore} score</p>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Participants</span>
                    <span className="font-semibold">{comparison.year2.data.totalParticipants}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="text-gray-700">Best Score</span>
                    <span className="font-semibold">{comparison.year2.data.bestScore}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-700">Average Score</span>
                    <span className="font-semibold">{comparison.year2.data.averageScore}</span>
                  </div>
                </div>
              </div>

              {/* Comparison Deltas */}
              <div className="md:col-span-2 card bg-purple-50 border border-purple-200">
                <h4 className="font-bold text-purple-900 mb-4">Year-over-Year Changes</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Participant Difference</div>
                    <div className={`text-2xl font-bold ${comparison.comparison.participantDiff > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {comparison.comparison.participantDiff > 0 ? '+' : ''}{comparison.comparison.participantDiff}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Best Score Difference</div>
                    <div className={`text-2xl font-bold ${comparison.comparison.bestScoreDiff < 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {comparison.comparison.bestScoreDiff > 0 ? '+' : ''}{comparison.comparison.bestScoreDiff}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Avg Score Difference</div>
                    <div className={`text-2xl font-bold ${comparison.comparison.avgScoreDiff < 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {comparison.comparison.avgScoreDiff > 0 ? '+' : ''}{comparison.comparison.avgScoreDiff}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Player History View */}
      {selectedPlayer && !compareMode && (
        <div className="space-y-6">
          <div className="card bg-green-50 border border-green-200">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select Player</label>
            <select
              value={selectedPlayer}
              onChange={(e) => setSelectedPlayer(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
            >
              {uniquePlayers.map(player => (
                <option key={player} value={player}>
                  {player}
                </option>
              ))}
            </select>
          </div>

          {playerHistory && playerHistory.length > 0 ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-800">{selectedPlayer} - Tournament Results</h2>
              {playerHistory.map((entry, idx) => (
                <div key={idx} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">King of Swing {entry.year}</h3>
                      <div className="flex gap-6 mt-2 text-gray-600">
                        <span>Rank: <span className="font-semibold text-gray-800">#{entry.rank}</span></span>
                        <span>Points: <span className="font-semibold text-gray-800">{entry.points}</span></span>
                        <span>Score: <span className="font-semibold text-gray-800">{entry.grossScore}</span></span>
                      </div>
                    </div>
                    <div className="text-4xl">
                      {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : '🏅'}
                    </div>
                  </div>
                </div>
              ))}

              {/* Career Stats */}
              <div className="card bg-gradient-to-br from-golf-green to-golf-dark text-white mt-6">
                <h3 className="text-lg font-bold mb-4">Career Statistics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-sm opacity-75">Appearances</div>
                    <div className="text-3xl font-bold">{playerHistory.length}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm opacity-75">Best Rank</div>
                    <div className="text-3xl font-bold">#{Math.min(...playerHistory.map(h => h.rank))}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm opacity-75">Total Points</div>
                    <div className="text-3xl font-bold">{playerHistory.reduce((sum, h) => sum + h.points, 0)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm opacity-75">Wins</div>
                    <div className="text-3xl font-bold">{playerHistory.filter(h => h.rank === 1).length}</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card bg-yellow-50 border border-yellow-200 text-center py-8">
              <p className="text-gray-600">No tournament history for {selectedPlayer} yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default YearOverYearHistory;
