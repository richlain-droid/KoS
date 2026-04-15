import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePlayers } from '../context/PlayersContext';
import { useScoring } from '../context/ScoringContext';

const MyStats = () => {
  const { user, profile, loading } = useAuth();
  const { getPlayerById, getAllPlayers } = usePlayers();
  const { getPlayerScores, calculateRoundStableford } = useScoring();
  const [player, setPlayer] = useState(null);
  const [scores, setScores] = useState({});

  useEffect(() => {
    if (!loading && profile?.player_id) {
      const resolved = getPlayerById(profile.player_id);
      setPlayer(resolved);
      if (resolved) {
        setScores(getPlayerScores(resolved.id));
      }
    }
  }, [loading, profile, getPlayerById, getPlayerScores]);

  if (loading) {
    return <div className="page-header">Loading...</div>;
  }

  if (!user) {
    return <div className="page-header">Please sign in to view your stats.</div>;
  }

  if (!profile?.player_id || !player) {
    return (
      <div className="page-header">
        Your account is signed in as <strong>{user.email}</strong>, but no player profile is linked yet.
        <div className="mt-4 text-sm text-gray-600">Contact the tournament organizer to connect your profile.</div>
      </div>
    );
  }

  const scoreItems = Object.entries(scores || {}).sort((a,b)=> parseInt(a[0]) - parseInt(b[0]));

  return (
    <div>
      <h1 className="page-header">My Stats</h1>
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-2xl font-bold">{player.name}</div>
            <div className="text-sm text-gray-600">{player.nickname} • Handicap {player.handicap}</div>
          </div>
          <div className="text-sm text-gray-500">Signed in as {user.email}</div>
        </div>
      </div>

      {scoreItems.length === 0 ? (
        <div className="card text-gray-600">No rounds submitted yet. Use the Score Entry page to log your round.</div>
      ) : (
        <div className="space-y-4">
          {scoreItems.map(([round, score]) => (
            <div key={round} className="card">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Round {round}</h2>
                  <div className="text-sm text-gray-500">Gross: {score.gross} • Putts: {score.totalPutts || 'n/a'} • FIR: {score.fairwaysHit || 'n/a'} • GIR: {score.girAchieved || 'n/a'}</div>
                </div>
                <div className="text-xl font-bold text-golf-green">
                  {calculateRoundStableford(score.holeByHole, score.parByHole)} pts
                </div>
              </div>
              <div className="text-sm text-gray-700">Course ID: {score.courseId || 'Not selected'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyStats;
