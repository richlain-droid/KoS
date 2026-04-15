import { useState } from 'react';
import { usePlayers } from '../context/PlayersContext';

const Scoring = () => {
  const { getAllPlayers } = usePlayers();
  const [selectedRound, setSelectedRound] = useState(1);

  // Generate sample scores for players
  const generateRounds = () => {
    const players = getAllPlayers();
    const roundScores = [68, 69, 70, 71, 72].slice(0, players.length);
    
    return [
      {
        roundNumber: 1,
        date: 'April 10, 2026',
        status: 'Completed',
        scores: players.map((player, idx) => ({
          player: player.name,
          score: roundScores[idx] || 72,
          holeByHole: '4-3-4-5-4-3-4-4-5-3-4-4-3-5-4-4-4-4'
        }))
      },
      {
        roundNumber: 2,
        date: 'April 11, 2026',
        status: 'Completed',
        scores: players.map((player, idx) => ({
          player: player.name,
          score: (roundScores[idx] || 72) - 1,
          holeByHole: '4-3-4-5-4-3-5-4-4-3-4-4-4-5-4-4-4-3'
        }))
      },
      {
        roundNumber: 3,
        date: 'April 12, 2026',
        status: 'In Progress',
        scores: players.map((player, idx) => ({
          player: player.name,
          score: (roundScores[idx] || 72) - idx,
          holeByHole: '4-3-4-5-4-3-4-4-5-3-4-4-3-5-4-4-4-4'
        }))
      },
    ];
  };

  const rounds = generateRounds();

  const currentRound = rounds.find(r => r.roundNumber === selectedRound);

  return (
    <div>
      <h1 className="page-header">Scoring</h1>

      {/* Round Selector */}
      <div className="mb-8 flex space-x-2 flex-wrap">
        {rounds.map((round) => (
          <button
            key={round.roundNumber}
            onClick={() => setSelectedRound(round.roundNumber)}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              selectedRound === round.roundNumber
                ? 'bg-golf-green text-white'
                : 'bg-white text-golf-green border-2 border-golf-green hover:bg-golf-light'
            }`}
          >
            Round {round.roundNumber}
          </button>
        ))}
      </div>

      {/* Round Info */}
      <div className="card mb-8">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600">Date</p>
            <p className="text-2xl font-bold text-golf-dark">{currentRound.date}</p>
          </div>
          <div>
            <p className="text-gray-600">Status</p>
            <p className={`text-2xl font-bold ${currentRound.status === 'Completed' ? 'text-green-600' : 'text-orange-600'}`}>
              {currentRound.status}
            </p>
          </div>
        </div>
      </div>

      {/* Scores Table */}
      <div className="card overflow-hidden">
        <h2 className="text-xl font-bold text-golf-dark mb-4">Round {selectedRound} Scores</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-golf-green text-white">
              <tr>
                <th className="px-6 py-3 text-left font-semibold">Player</th>
                <th className="px-6 py-3 text-center font-semibold">Score</th>
                <th className="px-6 py-3 text-left font-semibold">Hole-by-Hole</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentRound.scores.map((scoreData, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{scoreData.player}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-lg font-bold text-golf-green">{scoreData.score}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 font-mono">
                    {scoreData.holeByHole}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Course Info */}
      <div className="card mt-8">
        <h2 className="text-xl font-bold text-golf-dark mb-4">Course Information</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-gray-600 text-sm">Course Name</p>
            <p className="text-lg font-semibold text-golf-dark">Championship Golf Club</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Par</p>
            <p className="text-lg font-semibold text-golf-dark">72</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Length</p>
            <p className="text-lg font-semibold text-golf-dark">7,256 yards</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Course Rating</p>
            <p className="text-lg font-semibold text-golf-dark">75.2</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoring;
