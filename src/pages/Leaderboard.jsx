import { useState, useMemo } from 'react';
import { usePlayers } from '../context/PlayersContext';
import { useScoring } from '../context/ScoringContext';

const Leaderboard = () => {
  const { getAllPlayers } = usePlayers();
  const { getCumulativeLeaderboard } = useScoring();
  const [viewMode, setViewMode] = useState('cumulative');
  const [selectedRounds, setSelectedRounds] = useState([1, 2, 3, 4]);

  const players = getAllPlayers();

  // Get cumulative leaderboard with selected rounds
  const cumulativeLeaderboard = useMemo(() => {
    return getCumulativeLeaderboard(selectedRounds, players);
  }, [selectedRounds, players, getCumulativeLeaderboard]);

  const handleRoundToggle = (round) => {
    setSelectedRounds(prev => 
      prev.includes(round) 
        ? prev.filter(r => r !== round)
        : [...prev, round].sort()
    );
  };

  return (
    <div>
      <h1 className="page-header">Tournament Leaderboard</h1>

      {/* View Controls */}
      <div className="card mb-8">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">View Mode</p>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setViewMode('cumulative')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  viewMode === 'cumulative'
                    ? 'bg-golf-green text-white'
                    : 'bg-white border-2 border-golf-green text-golf-green hover:bg-golf-light'
                }`}
              >
                Cumulative
              </button>
            </div>
          </div>

          {viewMode === 'cumulative' && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">Include Rounds</p>
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4].map(round => (
                  <button
                    key={round}
                    onClick={() => handleRoundToggle(round)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      selectedRounds.includes(round)
                        ? 'bg-golf-green text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Day {round}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Leaderboard */}
      {cumulativeLeaderboard.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-gray-600 text-lg">
            No scores entered yet. Visit the 
            <a href="/entry" className="text-golf-green font-semibold hover:underline ml-1">Score Entry</a> 
            {' '}page to begin.
          </p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <h2 className="text-lg font-bold text-golf-dark mb-4">
            Standings (Rounds: {selectedRounds.join(', ')})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-golf-green text-white">
                <tr>
                  <th className="px-4 md:px-6 py-3 text-left font-semibold text-sm md:text-base">Rank</th>
                  <th className="px-4 md:px-6 py-3 text-left font-semibold text-sm md:text-base">Player</th>
                  <th className="px-4 md:px-6 py-3 text-center font-semibold text-sm md:text-base">HCP</th>
                  <th className="px-4 md:px-6 py-3 text-center font-semibold text-sm md:text-base">Points</th>
                  <th className="px-4 md:px-6 py-3 text-center font-semibold text-sm md:text-base">Gross</th>
                  <th className="hidden md:table-cell px-6 py-3 text-center font-semibold">Rounds</th>
                  <th className="hidden lg:table-cell px-6 py-3 text-left font-semibold">Scores</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {cumulativeLeaderboard.map((player) => (
                  <tr key={player.playerId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 md:px-6 py-3">
                      <span className="font-bold text-lg text-golf-green">#{player.rank}</span>
                    </td>
                    <td className="px-4 md:px-6 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{player.photo}</span>
                        <div>
                          <div className="font-semibold">{player.playerName}</div>
                          <div className="text-xs text-gray-500">{player.nickname}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-3 text-center font-semibold">{player.handicap}</td>
                    <td className="px-4 md:px-6 py-3 text-center font-bold text-golf-green text-lg">
                      {player.totalStableford}
                    </td>
                    <td className="px-4 md:px-6 py-3 text-center text-gray-700">{player.totalGross}</td>
                    <td className="hidden md:table-cell px-6 py-3 text-center">{player.roundsCompleted}</td>
                    <td className="hidden lg:table-cell px-6 py-3 font-mono text-xs text-gray-600">
                      {player.roundScores.join(' — ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="card mt-8 bg-blue-50">
        <h3 className="font-bold text-blue-900 mb-3">📊 Leaderboard Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-blue-800">
          <div>
            <p className="font-semibold">Points</p>
            <p className="text-xs">Stableford points (higher is better)</p>
          </div>
          <div>
            <p className="font-semibold">Gross</p>
            <p className="text-xs">Total strokes across all rounds</p>
          </div>
          <div>
            <p className="font-semibold">HCP</p>
            <p className="text-xs">Player handicap index</p>
          </div>
          <div>
            <p className="font-semibold">Scores</p>
            <p className="text-xs">Points per round</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;

export default Leaderboard;
