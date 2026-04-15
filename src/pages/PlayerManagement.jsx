import { useState } from 'react';
import { usePlayers } from '../context/PlayersContext';

const PlayerManagement = () => {
  const { players, addPlayer, updatePlayer, deletePlayer } = usePlayers();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    nickname: '',
    handicap: '',
    country: 'USA',
    bio: '',
    photo: '⛳'
  });

  const photoOptions = ['⛳', '🐯', '🏌️', '👨', '👩', '🌟', '🦘', '🎯', '🏆', '⚾', '🎪', '🎨'];

  const resetForm = () => {
    setFormData({
      name: '',
      nickname: '',
      handicap: '',
      country: 'USA',
      bio: '',
      photo: '⛳'
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.nickname.trim() || !formData.handicap) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      updatePlayer(editingId, {
        ...formData,
        handicap: parseInt(formData.handicap)
      });
    } else {
      addPlayer({
        ...formData,
        handicap: parseInt(formData.handicap)
      });
    }

    resetForm();
  };

  const handleEdit = (player) => {
    setFormData({
      name: player.name,
      nickname: player.nickname,
      handicap: player.handicap.toString(),
      country: player.country,
      bio: player.bio,
      photo: player.photo
    });
    setEditingId(player.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      deletePlayer(id);
    }
  };

  return (
    <div>
      <h1 className="page-header">Player Management</h1>

      {/* Add Player Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="btn-primary mb-8"
      >
        {showForm ? 'Cancel' : '+ Add New Player'}
      </button>

      {/* Add/Edit Player Form */}
      {showForm && (
        <div className="card mb-8 bg-gray-50">
          <h2 className="text-2xl font-bold text-golf-dark mb-6">
            {editingId ? 'Edit Player' : 'Add New Player'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., Tiger Park"
                />
              </div>

              {/* Nickname */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nickname *
                </label>
                <input
                  type="text"
                  name="nickname"
                  value={formData.nickname}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., The Tiger"
                />
              </div>

              {/* Handicap */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Handicap *
                </label>
                <input
                  type="number"
                  name="handicap"
                  value={formData.handicap}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., 2"
                  min="0"
                  max="36"
                />
              </div>

              {/* Country */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., USA"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors h-24"
                placeholder="Player biography..."
              />
            </div>

            {/* Photo Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Profile Photo (Emoji)
              </label>
              <div className="flex flex-wrap gap-2">
                {photoOptions.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, photo: emoji }))}
                    className={`text-3xl p-3 rounded-lg border-2 transition-all ${
                      formData.photo === emoji
                        ? 'border-golf-green bg-golf-light'
                        : 'border-gray-300 hover:border-golf-green'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-2">Selected: {formData.photo}</p>
            </div>

            {/* Form Buttons */}
            <div className="flex gap-4 pt-4">
              <button type="submit" className="btn-primary flex-1">
                {editingId ? 'Update Player' : 'Add Player'}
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

      {/* Players List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.length === 0 ? (
          <div className="card col-span-full text-center py-8">
            <p className="text-gray-600 text-lg">No players registered yet. Add your first player!</p>
          </div>
        ) : (
          players.map(player => (
            <div key={player.id} className="card hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="text-6xl mb-3">{player.photo}</div>
                <h3 className="text-xl font-bold text-golf-dark">{player.name}</h3>
                <p className="text-sm text-gray-500 italic">"{player.nickname}"</p>
              </div>

              <div className="my-4 border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 font-semibold">Handicap:</span>
                  <span className="text-golf-green font-bold">{player.handicap}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 font-semibold">Country:</span>
                  <span className="text-gray-900">{player.country}</span>
                </div>
              </div>

              {player.bio && (
                <p className="text-sm text-gray-700 mb-4 italic border-t border-gray-200 pt-3">
                  "{player.bio}"
                </p>
              )}

              {player.stats && (
                <div className="bg-gray-50 rounded p-3 mb-4 text-sm space-y-1">
                  <p><span className="font-semibold">Wins:</span> {player.stats.wins}</p>
                  <p><span className="font-semibold">Avg Score:</span> {player.stats.average}</p>
                  <p><span className="font-semibold">Best Round:</span> {player.stats.bestRound}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(player)}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(player.id)}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PlayerManagement;
