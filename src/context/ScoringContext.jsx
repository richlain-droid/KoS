import { createContext, useContext, useState } from 'react';

const ScoringContext = createContext();

export const ScoringProvider = ({ children }) => {
  const [scores, setScores] = useState({});
  const [courseInfo, setCourseInfo] = useState({
    par: 72,
    rating: 75.2,
    slope: 130
  });

  // Add or update a player's score for a round
  const addScore = (playerId, round, scoreData) => {
    setScores(prev => ({
      ...prev,
      [playerId]: {
        ...(prev[playerId] || {}),
        [round]: scoreData
      }
    }));
  };

  // Get all scores for a player
  const getPlayerScores = (playerId) => {
    return scores[playerId] || {};
  };

  // Get score for specific round
  const getScore = (playerId, round) => {
    return scores[playerId]?.[round] || null;
  };

  // Calculate Stableford points for a single hole
  const calculateHoleStableford = (holeScore, parValue) => {
    const diff = holeScore - parValue;
    if (diff === -3) return 5; // Albatross
    if (diff === -2) return 4; // Eagle
    if (diff === -1) return 3; // Birdie
    if (diff === 0) return 2;  // Par
    if (diff === 1) return 1;  // Bogey
    return 0; // Double bogey or worse
  };

  // Calculate round Stableford points
  const calculateRoundStableford = (holeByHole, parByHole) => {
    if (!holeByHole || !parByHole) return 0;
    
    const holes = Array.isArray(holeByHole) 
      ? holeByHole 
      : holeByHole.toString().split('-').map(Number);
    
    const pars = Array.isArray(parByHole) 
      ? parByHole 
      : parByHole.toString().split('-').map(Number);

    let points = 0;
    for (let i = 0; i < holes.length && i < pars.length; i++) {
      points += calculateHoleStableford(holes[i], pars[i]);
    }
    return points;
  };

  // Calculate net score (handicap adjustment)
  const calculateNetScore = (grossScore, handicap) => {
    return grossScore - handicap;
  };

  // Get all players' scores for a round with calculations
  const getLeaderboardForRound = (round, allPlayers) => {
    return allPlayers
      .map(player => {
        const playerScore = getScore(player.id, round);
        if (!playerScore) {
          return null;
        }

        const stablefordPoints = calculateRoundStableford(
          playerScore.holeByHole,
          playerScore.parByHole
        );

        return {
          playerId: player.id,
          playerName: player.name,
          nickname: player.nickname,
          handicap: player.handicap,
          grossScore: playerScore.gross,
          netScore: calculateNetScore(playerScore.gross, player.handicap),
          stablefordPoints,
          round
        };
      })
      .filter(entry => entry !== null)
      .sort((a, b) => b.stablefordPoints - a.stablefordPoints);
  };

  // Get cumulative leaderboard across multiple rounds with tiebreaker
  const getCumulativeLeaderboard = (rounds, allPlayers) => {
    const playerStats = {};

    // Aggregate scores across all rounds
    allPlayers.forEach(player => {
      const playerScores = getPlayerScores(player.id);
      let totalStableford = 0;
      let totalGross = 0;
      let roundsCompleted = 0;
      const roundly = [];

      rounds.forEach(roundNum => {
        const score = playerScores[roundNum];
        if (score) {
          const stableford = calculateRoundStableford(
            score.holeByHole,
            score.parByHole
          );
          totalStableford += stableford;
          totalGross += score.gross;
          roundsCompleted++;
          roundly.push(stableford);
        }
      });

      if (roundsCompleted > 0) {
        playerStats[player.id] = {
          playerId: player.id,
          playerName: player.name,
          nickname: player.nickname,
          handicap: player.handicap,
          photo: player.photo,
          totalStableford,
          totalGross,
          roundsCompleted,
          roundScores: roundly,
          countback: roundly.reverse() // For tiebreaker - most recent rounds first
        };
      }
    });

    // Sort with tiebreaker logic
    return Object.values(playerStats)
      .sort((a, b) => {
        // Primary sort: Total Stableford points
        if (b.totalStableford !== a.totalStableford) {
          return b.totalStableford - a.totalStableford;
        }

        // Tiebreaker 1: Best single round
        const maxRoundA = Math.max(...a.roundScores, 0);
        const maxRoundB = Math.max(...b.roundScores, 0);
        if (maxRoundB !== maxRoundA) {
          return maxRoundB - maxRoundA;
        }

        // Tiebreaker 2: Countback (sum of scores in reverse round order)
        const countbackA = a.countback.reduce((sum, score) => sum + score, 0);
        const countbackB = b.countback.reduce((sum, score) => sum + score, 0);
        if (countbackB !== countbackA) {
          return countbackB - countbackA;
        }

        // Tiebreaker 3: Lowest gross score
        if (b.totalGross !== a.totalGross) {
          return a.totalGross - b.totalGross;
        }

        // Final tiebreaker: alphabetical by name
        return a.playerName.localeCompare(b.playerName);
      })
      .map((player, index) => ({
        ...player,
        rank: index + 1
      }));
  };

  return (
    <ScoringContext.Provider value={{
      scores,
      courseInfo,
      setCourseInfo,
      addScore,
      getPlayerScores,
      getScore,
      calculateHoleStableford,
      calculateRoundStableford,
      calculateNetScore,
      getLeaderboardForRound,
      getCumulativeLeaderboard
    }}>
      {children}
    </ScoringContext.Provider>
  );
};

export const useScoring = () => {
  const context = useContext(ScoringContext);
  if (!context) {
    throw new Error('useScoring must be used within a ScoringProvider');
  }
  return context;
};
