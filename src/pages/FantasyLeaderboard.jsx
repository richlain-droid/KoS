import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFantasy } from '../context/FantasyContext';
import { usePlayers } from '../context/PlayersContext';
import { useScoring } from '../context/ScoringContext';

const FantasyLeaderboard = () => {
  const { poolId } = useParams();
  const navigate = useNavigate();
  const { getPoolById, getFantasyLeaderboard, getTeamById, getTeamRoster } = useFantasy();
  const { getAllPlayers } = usePlayers();
  const { getCumulativeLeaderboard } = useScoring();

  const [selectedRounds, setSelectedRounds] = useState([1, 2, 3, 4]);
  const [expandedTeamId, setExpandedTeamId] = useState(null);

  const pool = getPoolById(parseInt(poolId));
  const players = getAllPlayers();

  // Get the real tournament leaderboard
  const tournamentLeaderboard = useMemo(() => {
    return getCumulativeLeaderboard(selectedRounds, players);
  }, [selectedRounds, players, getCumulativeLeaderboard]);

  // Get fantasy leaderboard for this pool
  const fantasyLeaderboard = useMemo(() => {
    return getFantasyLeaderboard(parseInt(poolId), tournamentLeaderboard);
  }, [poolId, tournamentLeaderboard, getFantasyLeaderboard]);

  if (!pool) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-600 text-lg">Pool not found.</p>
        <button onClick={() => navigate('/fantasy')} className="btn-primary mt-4">
          Back to Pools
        </button>
      </div>
    );
  }

  const handleRoundToggle = (round) => {
    setSelectedRounds(prev =>
      prev.includes(round)
        ? prev.filter(r => r !== round)
        : [...prev, round].sort()
    );
  };

  return (
    <div>
      <div className="mb-6">
        <button onClick={() => navigate('/fantasy')} className="text-golf-green hover:underline text-sm">
          ← Back to Pools
        </button>
      </div>

      <h1 className="page-header">{pool.name} - Fantasy Leaderboard</h1>

      {/* Pool Info */}
      <div className="card mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <p className="text-gray-600 text-sm">Status</p>
          <p className="text-lg font-bold text-golf-dark capitalize">{pool.status}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Participants</p>
          <p className="text-lg font-bold text-golf-green">{fantasyLeaderboard.length}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Scoring</p>
          <p className="text-lg font-bold text-golf-dark capitalize">{pool.scoringType}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Team Size</p>
          <p className="text-lg font-bold text-golf-dark">{pool.teamSize} players</p>
        </div>
      </div>

      {/* Round Filter */}
      <div className="card mb-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Filter by Days</p>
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

      {/* Fantasy Leaderboard */}
      {fantasyLeaderboard.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-gray-600 text-lg">No teams registered for this pool yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {fantasyLeaderboard.map((fantasyTeam) => {
            const team = getTeamById(parseInt(poolId), fantasyTeam.teamId);
            const roster = getTeamRoster(parseInt(poolId), fantasyTeam.teamId, players);
            const isExpanded = expandedTeamId === fantasyTeam.teamId;

            return (
              <div
                key={fantasyTeam.teamId}
                className="card hover:shadow-lg transition-shadow"
              >
                {/* Team Header */}
                <button
                  onClick={() => setExpandedTeamId(isExpanded ? null : fantasyTeam.teamId)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-golf-green">#{fantasyTeam.rank}</div>
                        <div className="text-xs text-gray-600">Rank</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-golf-dark">{fantasyTeam.participantName}</h3>
                        <p className="text-sm text-gray-600">{fantasyTeam.selectedPlayers} players selected</p>
                      </div>
                    </div>

                    <div className="text-right mr-4">
                      <div className="text-3xl font-bold text-golf-green">{fantasyTeam.fantasyPoints}</div>
                      <div className="text-xs text-gray-600">Fantasy Points</div>
                    </div>

                    <div className="text-2xl">
                      {isExpanded ? '▼' : '▶'}
                    </div>
                  </div>
                </button>

                {/* Expanded Team Details */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h4 className="font-bold text-golf-dark mb-4">Team Roster & Contribution</h4>
                    <div className="space-y-3">
                      {roster.map((player) => {
                        const playerStanding = tournamentLeaderboard.find(p => p.playerId === player.id);
                        const playerPoints = playerStanding ? playerStanding.totalStableford : 0;

                        return (
                          <div key={player.id} className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                              <span className="text-2xl">{player.photo}</span>
                              <div>
                                <p className="font-semibold">{player.name}</p>
                                <p className="text-xs text-gray-600">{player.nickname} • HCP {player.handicap}</p>
                              </div>
                            </div>

                            <div className="text-right">
                              {playerStanding ? (
                                <div className="text-right">
                                  <div className="font-bold text-golf-green">{playerPoints} pts</div>
                                  <div className="text-xs text-gray-600">#{playerStanding.rank} overall</div>
                                </div>
                              ) : (
                                <div className="text-sm text-gray-500">No scores</div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Team Summary */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-600">Highest Player Rank</p>
                          <p className="text-lg font-bold text-golf-dark">
                            #{Math.min(...roster.map((p) => {
                              const standing = tournamentLeaderboard.find(ts => ts.playerId === p.id);
                              return standing ? standing.rank : 999;
                            }))}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Average Player Rank</p>
                          <p className="text-lg font-bold text-golf-dark">
                            #{(roster.reduce((sum, p) => {
                              const standing = tournamentLeaderboard.find(ts => ts.playerId === p.id);
                              return sum + (standing ? standing.rank : 0);
                            }, 0) / roster.length).toFixed(1)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="card mt-8 bg-blue-50">
        <h3 className="font-bold text-blue-900 mb-3">📊 How Fantasy Points Work</h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li>
            <strong>Fantasy Points =</strong> Sum of Stableford points from your {pool.teamSize} selected players
          </li>
          <li>
            <strong>Rankings:</strong> Teams ranked by total fantasy points (highest wins)
          </li>
          <li>
            <strong>Real-Time Updates:</strong> Fantasy points automatically update as tournament scores are entered
          </li>
          <li>
            <strong>Leaderboard:</strong> Shows each player's tournament rank and points contribution
          </li>
        </ul>
      </div>
    </div>
  );
};

export default FantasyLeaderboard;
