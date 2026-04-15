import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFantasy } from '../context/FantasyContext';
import { usePlayers } from '../context/PlayersContext';

const FantasyTeamBuilder = () => {
  const { poolId } = useParams();
  const navigate = useNavigate();
  const { 
    getPoolById,
    getPoolTeams,
    createFantasyTeam,
    updateTeamPlayers,
    getTeamById,
    deleteFantasyTeam
  } = useFantasy();
  const { getAllPlayers } = usePlayers();

  const pool = getPoolById(parseInt(poolId));
  const players = getAllPlayers();
  const poolTeams = getPoolTeams(parseInt(poolId));

  const [participantName, setParticipantName] = useState('');
  const [selectedPlayerIds, setSelectedPlayerIds] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState(null);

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

  const handlePlayerToggle = (playerId) => {
    if (selectedPlayerIds.includes(playerId)) {
      setSelectedPlayerIds(selectedPlayerIds.filter(id => id !== playerId));
    } else {
      if (selectedPlayerIds.length < pool.teamSize) {
        setSelectedPlayerIds([...selectedPlayerIds, playerId]);
      } else {
        alert(`Maximum ${pool.teamSize} players per team`);
      }
    }
  };

  const handleSubmitTeam = (e) => {
    e.preventDefault();

    if (!participantName.trim()) {
      alert('Please enter your name');
      return;
    }

    if (selectedPlayerIds.length !== pool.teamSize) {
      alert(`Please select exactly ${pool.teamSize} players`);
      return;
    }

    if (editingTeamId) {
      // Update existing team
      updateTeamPlayers(parseInt(poolId), editingTeamId, selectedPlayerIds);
      alert('Team updated successfully!');
    } else {
      // Create new team
      createFantasyTeam(
        parseInt(poolId),
        participantName,
        selectedPlayerIds
      );
      alert('Team created successfully! You have been added to the pool.');
    }

    resetForm();
  };

  const resetForm = () => {
    setParticipantName('');
    setSelectedPlayerIds([]);
    setShowForm(false);
    setEditingTeamId(null);
  };

  const handleEditTeam = (team) => {
    setParticipantName(team.participantName);
    setSelectedPlayerIds(team.selectedPlayerIds);
    setEditingTeamId(team.id);
    setShowForm(true);
  };

  const handleDeleteTeam = (teamId) => {
    if (window.confirm('Remove this team from the pool?')) {
      deleteFantasyTeam(parseInt(poolId), teamId);
      alert('Team removed successfully');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <button onClick={() => navigate('/fantasy')} className="text-golf-green hover:underline text-sm">
          ← Back to Pools
        </button>
      </div>

      <h1 className="page-header">{pool.name}</h1>

      {pool.description && (
        <div className="card mb-8 bg-blue-50 border-l-4 border-blue-400">
          <p className="text-gray-700">{pool.description}</p>
        </div>
      )}

      {/* Pool Info */}
      <div className="card mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <p className="text-gray-600 text-sm">Status</p>
          <p className="text-lg font-bold text-golf-dark capitalize">{pool.status}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Team Size</p>
          <p className="text-lg font-bold text-golf-dark">{pool.teamSize} players</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Participants</p>
          <p className="text-lg font-bold text-golf-green">{poolTeams.length}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Scoring</p>
          <p className="text-lg font-bold text-golf-dark capitalize">{pool.scoringType}</p>
        </div>
      </div>

      {/* Join/Edit Team Section */}
      {pool.status === 'registration' && (
        <>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary mb-8"
          >
            {showForm ? 'Cancel' : poolTeams.length === 0 ? '+ Join Pool' : '+ Add Another Team'}
          </button>

          {showForm && (
            <div className="card mb-8 bg-gray-50">
              <h2 className="text-2xl font-bold text-golf-dark mb-6">
                {editingTeamId ? 'Edit Your Team' : 'Build Your Fantasy Team'}
              </h2>

              <form onSubmit={handleSubmitTeam} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={participantName}
                    onChange={(e) => setParticipantName(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                    placeholder="Enter your name"
                    disabled={editingTeamId !== null}
                  />
                </div>

                {/* Player Selection */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      Select {pool.teamSize} Players *
                    </label>
                    <span className="text-sm font-semibold text-golf-green">
                      {selectedPlayerIds.length}/{pool.teamSize}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-96 overflow-y-auto border-2 border-gray-300 rounded-lg p-4">
                    {players.map(player => (
                      <label
                        key={player.id}
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedPlayerIds.includes(player.id)
                            ? 'border-golf-green bg-golf-light'
                            : 'border-gray-300 hover:border-golf-green'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedPlayerIds.includes(player.id)}
                          onChange={() => handlePlayerToggle(player.id)}
                          className="mr-2"
                        />
                        <span className="font-semibold">{player.name}</span>
                        <div className="text-xs text-gray-600">
                          HCP: {player.handicap} • {player.country}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Selected Team Preview */}
                {selectedPlayerIds.length > 0 && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm font-semibold text-blue-900 mb-2">Your Selected Team:</p>
                    <div className="space-y-1">
                      {selectedPlayerIds.map((playerId, idx) => {
                        const player = players.find(p => p.id === playerId);
                        return (
                          <div key={playerId} className="text-sm">
                            <span className="font-semibold">
                              {idx + 1}. {player.name}
                            </span>
                            <span className="text-gray-600"> ({player.nickname})</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button type="submit" className="btn-primary flex-1">
                    {editingTeamId ? 'Update Team' : 'Join Pool'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </>
      )}

      {pool.status !== 'registration' && (
        <div className="card mb-8 bg-yellow-50 border-l-4 border-yellow-400">
          <p className="text-yellow-800">
            <strong>⚠️ Pool Closed:</strong> This pool is no longer accepting new entries. Team registration has ended.
          </p>
        </div>
      )}

      {/* Registered Teams */}
      <div className="card">
        <h2 className="text-2xl font-bold text-golf-dark mb-6">Registered Teams</h2>

        {poolTeams.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No teams registered yet. Be the first to join!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {poolTeams.map((team, idx) => (
              <div key={team.id} className="border-2 border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-sm text-gray-600">Team #{idx + 1}</p>
                    <h3 className="text-lg font-bold text-golf-dark">{team.participantName}</h3>
                  </div>
                  {pool.status === 'registration' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditTeam(team)}
                        className="px-2 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteTeam(team.id)}
                        className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 rounded p-3 space-y-2">
                  {team.selectedPlayerIds.map((playerId, idx) => {
                    const player = players.find(p => p.id === playerId);
                    return player ? (
                      <div key={playerId} className="flex items-center gap-2 text-sm">
                        <span className="text-lg">{player.photo}</span>
                        <div className="flex-1">
                          <span className="font-semibold">{player.name}</span>
                          <span className="text-gray-500 text-xs ml-1">({player.nickname})</span>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FantasyTeamBuilder;
