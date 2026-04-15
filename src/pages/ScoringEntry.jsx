import { useState, useEffect } from 'react';
import { usePlayers } from '../context/PlayersContext';
import { useScoring } from '../context/ScoringContext';
import { useCourse } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';

const ScoringEntry = () => {
  const { getAllPlayers } = usePlayers();
  const { addScore, getScore } = useScoring();
  const { getAllCourses } = useCourse();
  const { profile } = useAuth();

  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedRound, setSelectedRound] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [grossScore, setGrossScore] = useState('');
  const [holeByHole, setHoleByHole] = useState('');
  const [parByHole, setParByHole] = useState('');
  const [totalPutts, setTotalPutts] = useState('');
  const [fairwaysHit, setFairwaysHit] = useState('');
  const [girAchieved, setGirAchieved] = useState('');

  const rounds = [1, 2, 3];
  const players = getAllPlayers();
  const courses = getAllCourses();

  // Auto-select the authenticated player's profile if available
  useEffect(() => {
    if (profile?.player_id) {
      setSelectedPlayer(profile.player_id);
    }
  }, [profile]);

  // Auto-populate par when course is selected
  useEffect(() => {
    if (selectedCourse && selectedCourse.holes) {
      const parValues = selectedCourse.holes.map(hole => hole.par).join('-');
      setParByHole(parValues);
    }
  }, [selectedCourse, setParByHole]);

  const handleSubmitScore = (e) => {
    e.preventDefault();

    if (!selectedPlayer || !grossScore) {
      alert('Please select a player and enter a gross score');
      return;
    }

    // Convert comma/dash separated scores to array
    const holes = holeByHole.split(/[\s,\-]+/).map(s => parseInt(s)).filter(n => !isNaN(n));
    const pars = parByHole.split(/[\s,\-]+/).map(s => parseInt(s)).filter(n => !isNaN(n));

    if (holes.length !== 18) {
      alert('Please enter all 18 hole scores');
      return;
    }

    if (pars.length !== 18) {
      alert('Invalid par configuration');
      return;
    }

    addScore(selectedPlayer, selectedRound, {
      gross: parseInt(grossScore),
      holeByHole: holes,
      parByHole: pars,
      courseId: selectedCourse?.id || null,
      totalPutts: totalPutts ? parseInt(totalPutts) : 0,
      fairwaysHit: fairwaysHit ? parseInt(fairwaysHit) : 0,
      girAchieved: girAchieved ? parseInt(girAchieved) : 0
    });

    // Reset form
    setGrossScore('');
    setHoleByHole('');
    setTotalPutts('');
    setFairwaysHit('');
    setGirAchieved('');
    alert('Score saved successfully!');
  };

  const existingScore = selectedPlayer ? getScore(selectedPlayer, selectedRound) : null;

  return (
    <div>
      <h1 className="page-header">Score Entry</h1>

      <div className="card mb-8">
        <form onSubmit={handleSubmitScore} className="space-y-6">
          {/* Player Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Player *
              </label>
              <select
                value={selectedPlayer || ''}
                onChange={(e) => {
                  setSelectedPlayer(e.target.value ? parseInt(e.target.value) : null);
                  setGrossScore('');
                  setHoleByHole('');
                }}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
              >
                <option value="">-- Select a player --</option>
                {players.map(player => (
                  <option key={player.id} value={player.id}>
                    {player.name} (Handicap: {player.handicap})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Round *
              </label>
              <select
                value={selectedRound}
                onChange={(e) => {
                  setSelectedRound(parseInt(e.target.value));
                  setGrossScore('');
                  setHoleByHole('');
                }}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
              >
                {rounds.map(round => (
                  <option key={round} value={round}>
                    Round {round}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Course Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Course (optional) *
            </label>
            <select
              value={selectedCourse?.id || ''}
              onChange={(e) => {
                const courseId = e.target.value ? parseInt(e.target.value) : null;
                const course = courses.find(c => c.id === courseId);
                setSelectedCourse(course);
              }}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
            >
              <option value="">-- Select a course --</option>
              {courses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.name} (Par {course.par}, {course.length} yards)
                </option>
              ))}
            </select>
            {selectedCourse && (
              <p className="text-xs text-gray-600 mt-2">
                ✓ Course selected: Par {selectedCourse.par}, {selectedCourse.length} yards | Rating: {selectedCourse.rating}, Slope: {selectedCourse.slope}
              </p>
            )}
          </div>

          {/* Existing Score Alert */}
          {existingScore && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <p className="text-yellow-700">
                <strong>⚠️ Existing Score:</strong> This player already has a score for Round {selectedRound} (Gross: {existingScore.gross}). Submitting will overwrite it.
              </p>
            </div>
          )}

          {/* Gross Score */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Gross Score *
            </label>
            <input
              type="number"
              value={grossScore}
              onChange={(e) => setGrossScore(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
              placeholder="e.g., 72"
              min="0"
              max="150"
            />
          </div>

          {/* Hole-by-Hole Scores */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Hole-by-Hole Scores (separate by dash, comma, or space) *
            </label>
            <textarea
              value={holeByHole}
              onChange={(e) => setHoleByHole(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors font-mono text-sm h-20"
              placeholder="e.g., 4-4-3-4-5-4-4-4-4-4-4-4-4-3-4-4-4-4"
            />
            <p className="text-xs text-gray-500 mt-2">Enter exactly 18 scores separated by dashes, commas, or spaces</p>
          </div>

          {/* Shot Statistics */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-4">📊 Shot Statistics (Optional)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Total Putts */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Total Putts
                </label>
                <input
                  type="number"
                  value={totalPutts}
                  onChange={(e) => setTotalPutts(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., 28"
                  min="0"
                  max="72"
                />
              </div>

              {/* Fairways Hit */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fairways Hit (out of 14)
                </label>
                <input
                  type="number"
                  value={fairwaysHit}
                  onChange={(e) => setFairwaysHit(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., 12"
                  min="0"
                  max="14"
                />
              </div>

              {/* GIR Achieved */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Greens In Regulation (GIR)
                </label>
                <input
                  type="number"
                  value={girAchieved}
                  onChange={(e) => setGirAchieved(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors"
                  placeholder="e.g., 14"
                  min="0"
                  max="18"
                />
              </div>
            </div>
          </div>

          {/* Par Configuration */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Course Par (18 holes) {selectedCourse && <span className="text-golf-green">✓ Auto-filled from course</span>}
            </label>
            <textarea
              value={parByHole}
              onChange={(e) => setParByHole(e.target.value)}
              disabled={selectedCourse}
              className={`w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-golf-green focus:outline-none transition-colors font-mono text-sm h-20 ${selectedCourse ? 'bg-gray-100 text-gray-600 cursor-not-allowed' : ''}`}
              placeholder="e.g., 4-4-4-4-4-4-4-4-4-4-4-4-4-4-4-4-4-4"
            />
            <p className="text-xs text-gray-500 mt-2">
              {selectedCourse ? `Automatically populated from ${selectedCourse.name}` : 'Default is standard 72 par course. Edit manually or select a course to auto-fill.'}
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button type="submit" className="btn-primary flex-1">
              Save Score
            </button>
          </div>
        </form>
      </div>

      {/* Instructions */}
      <div className="card bg-blue-50 border-l-4 border-blue-400">
        <h3 className="text-lg font-bold text-blue-900 mb-3">📋 Scoring Instructions</h3>
        <ul className="text-blue-800 space-y-2">
          <li><strong>Gross Score:</strong> Total strokes for the round</li>
          <li><strong>Hole-by-Hole:</strong> Individual stroke count for each of 18 holes</li>
          <li><strong>Stableford Calculation:</strong> Automatically calculated based on handicap and par</li>
          <li><strong>Points Awarded:</strong>
            <ul className="ml-4 mt-1 space-y-1">
              <li>Albatross (3 under par): 5 points</li>
              <li>Eagle (2 under par): 4 points</li>
              <li>Birdie (1 under par): 3 points</li>
              <li>Par: 2 points</li>
              <li>Bogey (1 over par): 1 point</li>
              <li>Double bogey or worse: 0 points</li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ScoringEntry;
