import { useMemo } from 'react';
import { useTournamentHistory } from '../context/TournamentHistoryContext';

const HallOfFame = () => {
  const { getAllHistory } = useTournamentHistory();
  const history = getAllHistory();

  const champions = useMemo(() => {
    return history
      .map(yearData => ({
        year: yearData.year,
        playerName: yearData.topThree[0]?.playerName || 'TBD',
        points: yearData.topThree[0]?.totalPoints || 0,
        grossScore: yearData.topThree[0]?.grossScore || 0
      }))
      .sort((a, b) => b.year - a.year);
  }, [history]);

  const championCounts = useMemo(() => {
    const counts = {};
    champions.forEach(champion => {
      counts[champion.playerName] = (counts[champion.playerName] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([playerName, wins]) => ({ playerName, wins }))
      .sort((a, b) => b.wins - a.wins || a.playerName.localeCompare(b.playerName));
  }, [champions]);

  return (
    <div>
      <h1 className="page-header">🏅 Hall of Fame</h1>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="card bg-golf-green text-white">
          <h2 className="text-xl font-bold mb-3">Legendary Champions</h2>
          <p className="text-sm leading-relaxed text-golf-light">
            Track every King of Swing champion and celebrate the players who own the course.
          </p>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Total Tournament Editions</div>
          <div className="text-3xl font-bold text-gray-900">{history.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Most Hall of Fame Wins</div>
          <div className="text-3xl font-bold text-gray-900">{championCounts[0]?.wins || 0}</div>
          <div className="text-sm text-gray-500 mt-1">{championCounts[0]?.playerName || 'No winners yet'}</div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Past Winners</h2>
          <p className="text-sm text-gray-500">Ordered newest to oldest</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3">Champion</th>
                <th className="px-4 py-3">Points</th>
                <th className="px-4 py-3">Gross Score</th>
              </tr>
            </thead>
            <tbody>
              {champions.map(entry => (
                <tr key={entry.year} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold">{entry.year}</td>
                  <td className="px-4 py-3">{entry.playerName}</td>
                  <td className="px-4 py-3">{entry.points}</td>
                  <td className="px-4 py-3">{entry.grossScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Champions by Wins</h3>
          <div className="space-y-3">
            {championCounts.map(entry => (
              <div key={entry.playerName} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                <span className="font-semibold">{entry.playerName}</span>
                <span className="text-golf-green font-bold">{entry.wins} win{entry.wins !== 1 ? 's' : ''}</span>
              </div>
            ))}
            {championCounts.length === 0 && (
              <div className="text-sm text-gray-500">No champions recorded yet.</div>
            )}
          </div>
        </div>

        <div className="card bg-blue-50">
          <h3 className="text-lg font-bold text-blue-900 mb-4">Hall of Fame Notes</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li>• This page highlights every official King of Swing champion from recorded history.</li>
            <li>• Top champions are ranked by total wins.</li>
            <li>• Use the History page to compare years and see full tournament results.</li>
            <li>• Add more historical data in the TournamentHistoryContext once new years are available.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HallOfFame;
