import { useState } from 'react';
import { useFantasy } from '../context/FantasyContext';

const FantasyPoolManagement = () => {
  const { 
    getAllPools, 
    createPool, 
    deletePool, 
    updatePoolStatus,
    getPoolTeams 
  } = useFantasy();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    teamSize: 5,
    scoringType: 'stableford'
  });

  const pools = getAllPools();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'teamSize' ? parseInt(value) : value
    }));
  };

  const handleCreatePool = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Please enter a pool name');
      return;
    }

    createPool({
      name: formData.name,
      description: formData.description,
      teamSize: formData.teamSize,
      scoringType: formData.scoringType
    });

    setFormData({
      name: '',
      description: '',
      teamSize: 5,
      scoringType: 'stableford'
    });
    setShowCreateForm(false);
    alert('Fantasy pool created successfully!');
  };

  const handleDeletePool = (poolId) => {
    if (window.confirm('Are you sure you want to delete this pool? All teams will be removed.')) {
      deletePool(poolId);
      alert('Pool deleted successfully');
    }
  };

  const handleStatusChange = (poolId, newStatus) => {
    updatePoolStatus(poolId, newStatus);
  };

  return (
    <div>
      <h1 className="page-header">Fantasy Pool Management</h1>

      {/* Create Pool Button */}
      <button
        onClick={() => setShowCreateForm(!showCreateForm)}
        className="btn-primary mb-8"
      >
        {showCreateForm ? 'Cancel' : '+ Create New Pool'}
      </button>

      {/* Create Pool Form */}
      {showCreateForm && (
        <div className="card mb-8 bg-gray-50">
          <h2 className="text-2xl font-bold text-golf-dark mb-6">Create Fantasy Pool</h2>
          <form onSubmit={handleCreatePool} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pool Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                placeholder="e.g., King of Swing Fantasy 2026"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors h-24"
                placeholder="Pool description and rules..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Players per Team *
                </label>
                <select
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                >
                  <option value={3}>3 Players</option>
                  <option value={4}>4 Players</option>
                  <option value={5}>5 Players</option>
                  <option value={6}>6 Players</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Scoring Type *
                </label>
                <select
                  name="scoringType"
                  value={formData.scoringType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                >
                  <option value="stableford">Stableford Points</option>
                  <option value="gross">Gross Score</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button type="submit" className="btn-primary flex-1">
                Create Pool
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pools List */}
      {pools.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-gray-600 text-lg mb-4">No fantasy pools created yet.</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary inline-block"
          >
            Create First Pool
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pools.map(pool => (
            <div key={pool.id} className="card">
              {/* Pool Header */}
              <div className="pb-4 border-b border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-golf-dark">{pool.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    pool.status === 'registration' ? 'bg-blue-100 text-blue-800' :
                    pool.status === 'active' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {pool.status.charAt(0).toUpperCase() + pool.status.slice(1)}
                  </span>
                </div>
                {pool.description && (
                  <p className="text-sm text-gray-600">{pool.description}</p>
                )}
              </div>

              {/* Pool Stats */}
              <div className="py-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Participants:</span>
                  <span className="font-semibold text-golf-green">{pool.participants}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Team Size:</span>
                  <span className="font-semibold">{pool.teamSize} players</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Scoring:</span>
                  <span className="font-semibold capitalize">{pool.scoringType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Created:</span>
                  <span className="font-semibold">
                    {new Date(pool.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Pool Actions */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <div className="flex gap-2">
                  <select
                    value={pool.status}
                    onChange={(e) => handleStatusChange(pool.id, e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border-2 border-golf-green rounded-lg focus:outline-none"
                  >
                    <option value="registration">Registration</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <a
                      href={`/fantasy/${pool.id}`}
                      className="flex-1 px-4 py-2 bg-golf-green text-white rounded-lg font-semibold hover:bg-golf-dark transition-colors text-center text-sm"
                    >
                      Teams
                    </a>
                    <a
                      href={`/fantasy/${pool.id}/leaderboard`}
                      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-center text-sm"
                    >
                      Leaderboard
                    </a>
                  </div>
                  <button
                    onClick={() => handleDeletePool(pool.id)}
                    className="w-full px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors text-sm"
                  >
                    Delete Pool
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Information */}
      <div className="card mt-8 bg-blue-50 border-l-4 border-blue-400">
        <h3 className="text-lg font-bold text-blue-900 mb-3">💡 Fantasy Pool Features</h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li>✓ Create multiple fantasy pools for different groups</li>
          <li>✓ Customizable team sizes (3-6 players)</li>
          <li>✓ Scoring options: Stableford points or gross score</li>
          <li>✓ Participants pick their teams before tournament starts</li>
          <li>✓ Fantasy points update automatically based on real player performance</li>
          <li>✓ Real-time fantasy leaderboard with rankings</li>
        </ul>
      </div>
    </div>
  );
};

export default FantasyPoolManagement;
