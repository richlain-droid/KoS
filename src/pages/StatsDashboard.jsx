import { useState } from 'react';
import { usePlayers } from '../context/PlayersContext';
import { useScoring } from '../context/ScoringContext';
import { useStats } from '../context/StatsContext';

const StatsDashboard = () => {
  const { getAllPlayers } = usePlayers();
  const { scores } = useScoring();
  const { getAllPlayersStats } = useStats();
  const [sortBy, setSortBy] = useState('average');
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const players = getAllPlayers();
  const allStats = getAllPlayersStats(players, scores);
  const sortedStats = [...allStats].sort((a, b) => {
    switch (sortBy) {
      case 'average':
        return parseFloat(a.averageScore) - parseFloat(b.averageScore);
      case 'putts':
        return parseFloat(a.averagePutts) - parseFloat(b.averagePutts);
      case 'gir':
        return parseFloat(b.girPercentage) - parseFloat(a.girPercentage);
      case 'fairways':
        return parseFloat(b.fairwayPercentage) - parseFloat(a.fairwayPercentage);
      default:
        return 0;
    }
  });

  const trendIcon = (trend) => {
    if (!trend) return '—';
    if (trend.trend === 'improving') return '📈 Improving';
    if (trend.trend === 'declining') return '📉 Declining';
    return '➡️ Stable';
  };

  const selectedPlayerData = selectedPlayer ? allStats.find(s => s.playerId === selectedPlayer) : null;

  return (
    <div>
      <h1 className="page-header">📊 Stats Dashboard</h1>

      {/* Sort Controls */}
      <div className="card mb-6 bg-white">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSortBy('average')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'average'
                ? 'bg-golf-green text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Average Score
          </button>
          <button
            onClick={() => setSortBy('putts')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'putts'
                ? 'bg-golf-green text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Putting Average
          </button>
          <button
            onClick={() => setSortBy('gir')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'gir'
                ? 'bg-golf-green text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            GIR %
          </button>
          <button
            onClick={() => setSortBy('fairways')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'fairways'
                ? 'bg-golf-green text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Fairways %
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Stats Table */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Player Statistics</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-golf-green text-white">
                  <tr>
                    <th className="px-4 py-2 text-left">Player</th>
                    <th className="px-4 py-2 text-center">Avg</th>
                    <th className="px-4 py-2 text-center">Putts</th>
                    <th className="px-4 py-2 text-center">GIR%</th>
                    <th className="px-4 py-2 text-center">FIR%</th>
                    <th className="px-4 py-2 text-center">Trend</th>
                    <th className="px-4 py-2 text-center">Rounds</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedStats.map((stat, idx) => (
                    <tr
                      key={stat.playerId}
                      className={`border-b cursor-pointer hover:bg-golf-light transition-colors ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      } ${selectedPlayer === stat.playerId ? 'bg-blue-100' : ''}`}
                      onClick={() => setSelectedPlayer(stat.playerId)}
                    >
                      <td className="px-4 py-3 font-semibold">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{stat.photo}</span>
                          <div>
                            <div className="text-gray-800">{stat.playerName}</div>
                            <div className="text-xs text-gray-600">{stat.country}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-lg text-golf-green">
                        {stat.averageScore}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {stat.averagePutts > 0 ? stat.averagePutts : '—'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {stat.girPercentage > 0 ? `${stat.girPercentage}%` : '—'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {stat.fairwayPercentage > 0 ? `${stat.fairwayPercentage}%` : '—'}
                      </td>
                      <td className="px-4 py-3 text-center text-sm">
                        {trendIcon(stat.scoringTrend)}
                      </td>
                      <td className="px-4 py-3 text-center text-gray-600">
                        {stat.roundCount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {sortedStats.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No player statistics available yet. Add some scores to see stats appear here.
              </div>
            )}
          </div>
        </div>

        {/* Player Detail Panel */}
        <div className="lg:col-span-1">
          {selectedPlayerData ? (
            <div className="card bg-gradient-to-br from-golf-green to-golf-dark text-white">
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">{selectedPlayerData.photo}</div>
                <h3 className="text-2xl font-bold">{selectedPlayerData.playerName}</h3>
                <p className="text-golf-light">{selectedPlayerData.nickname}</p>
                <p className="text-sm">Handicap: {selectedPlayerData.handicap}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="bg-white bg-opacity-20 rounded p-3">
                  <div className="text-golf-light">Average Score</div>
                  <div className="text-3xl font-bold">{selectedPlayerData.averageScore}</div>
                </div>

                {selectedPlayerData.bestRound && (
                  <div className="bg-white bg-opacity-20 rounded p-3">
                    <div className="text-golf-light">Best Round</div>
                    <div className="font-bold">Round {selectedPlayerData.bestRound.round}: {selectedPlayerData.bestRound.score}</div>
                    <div className="text-xs text-golf-light">{selectedPlayerData.bestRound.stableford} Stableford pts</div>
                  </div>
                )}

                {selectedPlayerData.worstRound && (
                  <div className="bg-white bg-opacity-20 rounded p-3">
                    <div className="text-golf-light">Worst Round</div>
                    <div className="font-bold">Round {selectedPlayerData.worstRound.round}: {selectedPlayerData.worstRound.score}</div>
                  </div>
                )}

                <div className="bg-white bg-opacity-20 rounded p-3">
                  <div className="text-golf-light">Average Putts</div>
                  <div className="text-2xl font-bold">{selectedPlayerData.averagePutts}</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white bg-opacity-20 rounded p-3">
                    <div className="text-xs text-golf-light">GIR %</div>
                    <div className="text-xl font-bold">{selectedPlayerData.girPercentage}%</div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded p-3">
                    <div className="text-xs text-golf-light">Fairways %</div>
                    <div className="text-xl font-bold">{selectedPlayerData.fairwayPercentage}%</div>
                  </div>
                </div>

                {selectedPlayerData.scoringTrend && (
                  <div className="bg-white bg-opacity-20 rounded p-3 text-center">
                    <div className="text-golf-light text-xs mb-1">Scoring Trend</div>
                    <div className="text-lg font-bold">{trendIcon(selectedPlayerData.scoringTrend)}</div>
                    <div className="text-xs mt-1">
                      {selectedPlayerData.scoringTrend.firstScore} → {selectedPlayerData.scoringTrend.lastScore}
                      {selectedPlayerData.scoringTrend.difference > 0 && ' ⬆️'}
                      {selectedPlayerData.scoringTrend.difference < 0 && ' ⬇️'}
                    </div>
                  </div>
                )}

                <div className="text-center text-xs text-golf-light pt-2">
                  {selectedPlayerData.roundCount} round{selectedPlayerData.roundCount !== 1 ? 's' : ''} played
                </div>
              </div>
            </div>
          ) : (
            <div className="card bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 text-center py-12">
              <div className="text-4xl mb-3">👤</div>
              <p className="font-semibold">Click a player to view detailed stats</p>
            </div>
          )}
        </div>
      </div>

      {/* Scoring Trend Chart */}
      {selectedPlayerData && selectedPlayerData.scoringTrend && (
        <div className="card mt-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Scoring Trend</h3>
          <div className="flex items-end justify-center gap-3 h-40">
            {selectedPlayerData.scoringTrend.rounds.map((score, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="text-sm font-semibold text-gray-700 mb-2">{score}</div>
                <div
                  className="w-12 bg-gradient-to-t from-golf-green to-golf-light rounded"
                  style={{
                    height: `${(score / 80) * 100}px`,
                    minHeight: '20px'
                  }}
                />
                <div className="text-xs text-gray-600 mt-2">R{idx + 1}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsDashboard;
