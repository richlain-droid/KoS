import { useState } from 'react';
import { usePlayers } from '../context/PlayersContext';
import { useSocial } from '../context/SocialContext';

const TrashTalk = () => {
  const { getAllPlayers } = usePlayers();
  const { messages, awards, addMessage, addReaction, addAwardNomination, voteNomination } = useSocial();
  const players = getAllPlayers();

  const [newAuthor, setNewAuthor] = useState(players[0]?.id || '');
  const [newMessage, setNewMessage] = useState('');
  const [awardCategory, setAwardCategory] = useState(awards[0]?.category || 'Longest Drive');
  const [awardPlayer, setAwardPlayer] = useState(players[0]?.id || '');
  const [awardNote, setAwardNote] = useState('');

  const handleSubmitMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !newAuthor) return;
    const player = players.find(p => p.id === parseInt(newAuthor));
    addMessage(player.name, player.id, newMessage.trim());
    setNewMessage('');
  };

  const handleSubmitNomination = (e) => {
    e.preventDefault();
    if (!awardCategory || !awardPlayer || !awardNote.trim()) return;
    const player = players.find(p => p.id === parseInt(awardPlayer));
    addAwardNomination(awardCategory, player.id, player.name, awardNote.trim());
    setAwardNote('');
  };

  return (
    <div>
      <h1 className="page-header">🗣️ Trash Talk Wall</h1>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Group Chat</h2>
            <form onSubmit={handleSubmitMessage} className="grid gap-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Player</label>
                  <select
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                  >
                    {players.map(player => (
                      <option key={player.id} value={player.id}> 
                        {player.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                    placeholder="Post your trash talk, callouts, or hype messages here"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full md:w-auto">
                Post Message
              </button>
            </form>

            <div className="space-y-4">
              {messages.map(message => {
                const author = players.find(player => player.id === message.playerId) || { name: message.author };
                return (
                  <div key={message.id} className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-800">{author.name}</div>
                        <div className="text-xs text-gray-500">{new Date(message.timestamp).toLocaleString()}</div>
                      </div>
                      <div className="text-sm text-gray-600">{author.nickname || ''}</div>
                    </div>
                    <p className="text-gray-700 mb-4 whitespace-pre-wrap">{message.body}</p>
                    <div className="flex flex-wrap gap-2 text-sm">
                      <button
                        type="button"
                        onClick={() => addReaction(message.id, 'fire')}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-red-200 text-red-700 bg-red-50 hover:bg-red-100"
                      >
                        🔥 {message.reactions.fire}
                      </button>
                      <button
                        type="button"
                        onClick={() => addReaction(message.id, 'thumbsUp')}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-green-200 text-green-700 bg-green-50 hover:bg-green-100"
                      >
                        👍 {message.reactions.thumbsUp}
                      </button>
                      <button
                        type="button"
                        onClick={() => addReaction(message.id, 'laugh')}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-yellow-200 text-yellow-800 bg-yellow-50 hover:bg-yellow-100"
                      >
                        😂 {message.reactions.laugh}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card bg-slate-50">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Awards & Nominations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {awards.map(category => {
                const topNomination = [...category.nominations].sort((a, b) => b.votes - a.votes)[0];
                return (
                  <div key={category.id} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                    <h3 className="font-semibold text-gray-900 mb-2">{category.category}</h3>
                    {topNomination ? (
                      <div className="text-sm text-gray-700">
                        <div className="font-semibold">Leading: {topNomination.playerName}</div>
                        <div className="text-gray-600">"{topNomination.note}"</div>
                        <div className="mt-3 text-xs text-gray-500">Votes: {topNomination.votes}</div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-500">No nominations yet.</div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-800 mb-3">Nominate a Player</h3>
              <form onSubmit={handleSubmitNomination} className="grid gap-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Award Category</label>
                    <select
                      value={awardCategory}
                      onChange={(e) => setAwardCategory(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                    >
                      {awards.map(award => (
                        <option key={award.id} value={award.category}>{award.category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nominated Player</label>
                    <select
                      value={awardPlayer}
                      onChange={(e) => setAwardPlayer(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                    >
                      {players.map(player => (
                        <option key={player.id} value={player.id}>{player.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Reason</label>
                    <input
                      value={awardNote}
                      onChange={(e) => setAwardNote(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none"
                      placeholder="Why are they nominated?"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full md:w-auto">
                  Submit Nomination
                </button>
              </form>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card bg-golf-green text-white">
            <h2 className="text-xl font-bold mb-4">Trash Talk Tips</h2>
            <ul className="space-y-3 text-sm">
              <li>• Keep it fun and respectful — celebrate the best shots and roast the worst safely.</li>
              <li>• Tag your player with the right name so everyone knows who you mean.</li>
              <li>• Use reactions to vote for the funniest moments.</li>
            </ul>
          </div>

          <div className="card bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Award Nomination Rules</h3>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>• Longest Drive: best tee shot distance or power.</li>
              <li>• Closest to Pin: tightest approach on a par 3.</li>
              <li>• Worst Shot of the Day: funniest or most disastrous stroke.</li>
              <li>• Votes decide the leading nomination.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default TrashTalk;
