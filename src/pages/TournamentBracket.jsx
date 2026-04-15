import { useState, useMemo } from 'react';
import { usePlayers } from '../context/PlayersContext';
import { useScoring } from '../context/ScoringContext';
import { useTournament } from '../context/TournamentContext';

const TournamentBracket = () => {
  const { getAllPlayers } = usePlayers();
  const { getCumulativeLeaderboard } = useScoring();
  const { 
    currentDay, 
    setCurrentDay, 
    dayStarted,
    startDay,
    endDay,
    getDayGroupings,
    setDayGroupings,
    generateNomadGroupings,
    getAllDays
  } = useTournament();

  const players = getAllPlayers();
  const days = getAllDays();

  // Calculate leaderboard for current state
  const completedRounds = useMemo(() => {
    let rounds = [];
    for (let i = 1; i < currentDay; i++) {
      rounds.push(i);
    }
    return rounds;
  }, [currentDay]);

  const cumulativeLeaderboard = useMemo(() => {
    return getCumulativeLeaderboard(completedRounds, players);
  }, [completedRounds, players, getCumulativeLeaderboard]);

  // Handle end of day
  const handleEndDay = () => {
    if (currentDay < 4) {
      endDay(currentDay, cumulativeLeaderboard);
      setCurrentDay(currentDay + 1);
      startDay(currentDay + 1);
      alert(`Day ${currentDay} complete! Nomad groupings generated for Day ${currentDay + 1}.`);
    }
  };

  // Manual regrouping control
  const handleRegroupNomad = () => {
    if (currentDay < 4) {
      const newGroupings = generateNomadGroupings(cumulativeLeaderboard, 3);
      setDayGroupings(currentDay + 1, newGroupings);
      alert(`Nomad groupings regenerated for Day ${currentDay + 1}`);
    }
  };

  const nextDayGroupings = getDayGroupings(currentDay + 1 <= 4 ? currentDay + 1 : 0);

  return (
    <div>
      <h1 className="page-header">4-Day Nomad Tournament</h1>

      {/* Tournament Format Info */}
      <div className="card mb-8 bg-golf-light border-l-4 border-golf-green">
        <h2 className="text-lg font-bold text-golf-dark mb-2">Tournament Format</h2>
        <p className="text-gray-700">
          <strong>4-Day Nomad Scoring:</strong> Players are re-grouped after each day (Days 1-3) based on 
          their cumulative Stableford points standings. This creates dynamic pairings where higher-ranked 
          players play together on subsequent days.
        </p>
      </div>

      {/* Current Status */}
      <div className="card mb-8 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Current Day</p>
            <p className="text-4xl font-bold text-golf-green">Day {currentDay}</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-2">
              {currentDay === 1 && '🏌️'}
              {currentDay === 2 && '🏌️‍♂️'}
              {currentDay === 3 && '🏆'}
              {currentDay === 4 && '🥇'}
            </div>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Total Players</p>
            <p className="text-4xl font-bold text-golf-dark">{players.length}</p>
          </div>
        </div>
      </div>

      {/* Day Timeline */}
      <div className="card mb-8">
        <h2 className="text-lg font-bold text-golf-dark mb-6">Tournament Timeline</h2>
        <div className="space-y-3">
          {days.map((day, idx) => {
            const isCompleted = day.day < currentDay;
            const isCurrent = day.day === currentDay;
            const isUpcoming = day.day > currentDay;

            return (
              <div
                key={day.day}
                className={`p-4 rounded-lg border-l-4 ${
                  isCurrent
                    ? 'bg-golf-light border-golf-green'
                    : isCompleted
                    ? 'bg-green-50 border-green-500'
                    : 'bg-gray-50 border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {isCompleted ? '✅' : isCurrent ? '▶️' : '⏳'}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">{day.name}</p>
                      <p className="text-sm text-gray-600">Round {day.round}</p>
                    </div>
                  </div>
                  <div>
                    {isCurrent && currentDay < 4 && (
                      <button
                        onClick={handleEndDay}
                        className="px-4 py-2 bg-golf-green text-white rounded font-semibold hover:bg-golf-dark transition-colors"
                      >
                        End Day
                      </button>
                    )}
                    {isCompleted && (
                      <span className="text-green-600 font-semibold">Completed</span>
                    )}
                    {isUpcoming && (
                      <span className="text-gray-500">Pending</span>
                    )}
                  </div>
                </div>
                {day.groupAfter && isCompleted && (
                  <div className="mt-2 pt-2 border-t border-gray-300">
                    <p className="text-xs text-gray-600">✓ Nomad groupings applied for Day {day.day + 1}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Groupings Control */}
      {currentDay < 4 && (
        <div className="card mb-8 bg-blue-50 border-l-4 border-blue-500">
          <h2 className="text-lg font-bold text-blue-900 mb-4">Groupings Management</h2>
          <p className="text-blue-800 mb-4">
            After Day {currentDay} finishes, players will automatically be re-grouped for Day {currentDay + 1} 
            based on Stableford standings. Use the button below to manually regenerate groupings.
          </p>
          <button
            onClick={handleRegroupNomad}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
          >
            Regenerate Nomad Groupings for Day {currentDay + 1}
          </button>
        </div>
      )}

      {/* Current Leaderboard */}
      <div className="card mb-8">
        <h2 className="text-lg font-bold text-golf-dark mb-4">
          Current Standings
          {completedRounds.length > 0 && ` (After Round ${Math.max(...completedRounds)})`}
        </h2>

        {cumulativeLeaderboard.length === 0 ? (
          <p className="text-gray-600">No scores entered yet. Visit the Score Entry page to begin.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-golf-green text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Rank</th>
                  <th className="px-4 py-2 text-left">Player</th>
                  <th className="px-4 py-2 text-center">Handicap</th>
                  <th className="px-4 py-2 text-center">Total Points</th>
                  <th className="px-4 py-2 text-center">Rounds</th>
                  <th className="px-4 py-2 text-left">Round Scores</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {cumulativeLeaderboard.map((player) => (
                  <tr key={player.playerId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-2">
                      <span className="font-bold text-lg text-golf-green">#{player.rank}</span>
                    </td>
                    <td className="px-4 py-2 font-semibold">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{player.photo}</span>
                        <div>
                          <div>{player.playerName}</div>
                          <div className="text-xs text-gray-500">{player.nickname}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-center">{player.handicap}</td>
                    <td className="px-4 py-2 text-center font-bold text-golf-green">
                      {player.totalStableford}
                    </td>
                    <td className="px-4 py-2 text-center">{player.roundsCompleted}</td>
                    <td className="px-4 py-2 font-mono text-xs">
                      {player.roundScores.join(' - ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Next Day Groupings Preview */}
      {currentDay < 4 && nextDayGroupings.length > 0 && (
        <div className="card mb-8">
          <h2 className="text-lg font-bold text-golf-dark mb-4">
            📋 Day {currentDay + 1} Nomad Groupings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nextDayGroupings.map((group, groupIdx) => (
              <div key={groupIdx} className="bg-gray-50 rounded-lg p-4 border-2 border-golf-green">
                <p className="font-bold text-golf-dark mb-3">Group {groupIdx + 1}</p>
                <div className="space-y-2">
                  {group.map((player, idx) => (
                    <div key={player.playerId} className="flex items-center gap-2 bg-white p-2 rounded">
                      <span className="text-lg">{player.photo}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{player.playerName}</p>
                        <p className="text-xs text-gray-500">
                          {player.totalStableford} pts (HCP: {player.handicap})
                        </p>
                      </div>
                      <span className="text-lg font-bold text-golf-green">{idx + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="card bg-yellow-50 border-l-4 border-yellow-400">
        <h3 className="text-lg font-bold text-yellow-900 mb-3">📚 How Nomad Scoring Works</h3>
        <ul className="text-yellow-800 space-y-2 text-sm">
          <li>
            <strong>Day 1:</strong> Players begin in randomized or seed-based groupings. Scores recorded.
          </li>
          <li>
            <strong>After Day 1:</strong> Two groups are automatically created for Day 2:
            <ul className="ml-4 mt-1 space-y-1">
              <li>• Groups of 3 players sorted by Stableford points (highest first)</li>
              <li>• Leaders play together, mid-field players in middle groups, etc.</li>
            </ul>
          </li>
          <li>
            <strong>Days 2 & 3:</strong> Same process repeats - scores recorded, groupings regenerated
          </li>
          <li>
            <strong>Day 4:</strong> Final groupings locked. Winner based on cumulative Stableford points with tiebreaker rules.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TournamentBracket;
