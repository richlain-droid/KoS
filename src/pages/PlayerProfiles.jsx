import { useState } from 'react';
import { usePlayers } from '../context/PlayersContext';

const PlayerProfiles = () => {
  const { getAllPlayers } = usePlayers();
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const players = getAllPlayers();

  return (
    <div>
      <h1 className="page-header">Player Profiles</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => (
          <div
            key={player.id}
            className="card cursor-pointer hover:shadow-lg transition-shadow transform hover:scale-105 transition-transform"
            onClick={() => setSelectedPlayer(player)}
          >
            <div className="text-center mb-4">
              <div className="text-5xl mb-2">{player.photo}</div>
            </div>
            <h2 className="text-xl font-bold text-golf-dark mb-2">{player.name}</h2>
            <p className="text-sm text-gray-500 italic mb-3">"{player.nickname}"</p>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Country:</strong> {player.country}</p>
              <p><strong>Handicap:</strong> {player.handicap}</p>
              <p className="text-gray-500 italic mt-3">{player.bio}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Player Detail Modal */}
      {selectedPlayer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-golf-dark">{selectedPlayer.name}</h2>
              <button
                onClick={() => setSelectedPlayer(null)}
                className="text-2xl text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-gray-600 font-semibold">Country</p>
                <p className="text-lg text-golf-dark">{selectedPlayer.country}</p>
              </div>
              <div>
                <p className="text-gray-600 font-semibold">Handicap</p>
                <p className="text-lg text-golf-dark">{selectedPlayer.handicap}</p>
              </div>
              <div>
                <p className="text-gray-600 font-semibold">Career Wins</p>
                <p className="text-lg text-golf-green font-bold">{selectedPlayer.stats.wins}</p>
              </div>
              <div>
                <p className="text-gray-600 font-semibold">Average Score</p>
                <p className="text-lg text-golf-green font-bold">{selectedPlayer.stats.average}</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-600 font-semibold mb-2">Best Round</p>
              <p className="text-lg text-golf-dark font-bold">{selectedPlayer.stats.bestRound}</p>
            </div>

            <p className="text-gray-700 mb-6">{selectedPlayer.bio}</p>

            <button
              onClick={() => setSelectedPlayer(null)}
              className="btn-secondary w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayerProfiles;
