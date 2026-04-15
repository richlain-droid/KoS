import { createContext, useContext } from 'react';

const StatsContext = createContext();

export const StatsProvider = ({ children }) => {
  // Calculate average score for a player across rounds
  const getPlayerAverageScore = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length === 0) return 0;
    const scores = Object.values(playerScores).map(s => s.gross || 0);
    return (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
  };

  // Calculate average putts for a player
  const getPlayerAveragePutts = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length === 0) return 0;
    const putts = Object.values(playerScores)
      .filter(s => s.totalPutts)
      .map(s => s.totalPutts);
    
    if (putts.length === 0) return 0;
    return (putts.reduce((a, b) => a + b, 0) / putts.length).toFixed(1);
  };

  // Calculate best round for a player
  const getPlayerBestRound = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length === 0) return null;
    const rounds = Object.entries(playerScores).map(([round, score]) => ({
      round: parseInt(round),
      score: score.gross || 0,
      stableford: calculateRoundStableford(score.holeByHole, score.parByHole)
    }));
    return rounds.reduce((best, curr) => curr.score < best.score ? curr : best);
  };

  // Calculate worst round for a player
  const getPlayerWorstRound = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length === 0) return null;
    const rounds = Object.entries(playerScores).map(([round, score]) => ({
      round: parseInt(round),
      score: score.gross || 0,
      stableford: calculateRoundStableford(score.holeByHole, score.parByHole)
    }));
    return rounds.reduce((worst, curr) => curr.score > worst.score ? curr : worst);
  };

  // Calculate GIR percentage for a player
  const getPlayerGIRPercentage = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length === 0) return 0;
    
    const roundsWithGIR = Object.values(playerScores).filter(s => s.girAchieved);
    if (roundsWithGIR.length === 0) return 0;
    
    const totalGIR = roundsWithGIR.reduce((sum, s) => sum + s.girAchieved, 0);
    const totalHoles = roundsWithGIR.length * 18;
    
    return ((totalGIR / totalHoles) * 100).toFixed(1);
  };

  // Calculate fairways hit percentage
  const getPlayerFairwayPercentage = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length === 0) return 0;
    
    const roundsWithFairways = Object.values(playerScores).filter(s => s.fairwaysHit !== undefined);
    if (roundsWithFairways.length === 0) return 0;
    
    const totalFairways = roundsWithFairways.reduce((sum, s) => sum + s.fairwaysHit, 0);
    const totalOpportunities = roundsWithFairways.length * 14; // 14 par 4s and 5s per round
    
    return ((totalFairways / totalOpportunities) * 100).toFixed(1);
  };

  // Calculate scoring trend (improvement/decline over rounds)
  const getScoringTrend = (playerScores) => {
    if (!playerScores || Object.keys(playerScores).length < 2) return null;
    
    const rounds = Object.entries(playerScores)
      .map(([round, score]) => ({
        round: parseInt(round),
        score: score.gross || 0
      }))
      .sort((a, b) => a.round - b.round);
    
    if (rounds.length < 2) return null;
    
    const firstScore = rounds[0].score;
    const lastScore = rounds[rounds.length - 1].score;
    const difference = lastScore - firstScore;
    const trend = difference === 0 ? 'stable' : difference < 0 ? 'improving' : 'declining';
    
    return {
      firstScore,
      lastScore,
      difference,
      trend,
      rounds: rounds.map(r => r.score)
    };
  };

  // Calculate comprehensive player stats
  const getPlayerStats = (player, playerScores) => {
    return {
      playerId: player.id,
      playerName: player.name,
      nickname: player.nickname,
      handicap: player.handicap,
      country: player.country,
      photo: player.photo,
      averageScore: getPlayerAverageScore(playerScores),
      bestRound: getPlayerBestRound(playerScores),
      worstRound: getPlayerWorstRound(playerScores),
      averagePutts: getPlayerAveragePutts(playerScores),
      girPercentage: getPlayerGIRPercentage(playerScores),
      fairwayPercentage: getPlayerFairwayPercentage(playerScores),
      scoringTrend: getScoringTrend(playerScores),
      roundCount: Object.keys(playerScores).length
    };
  };

  // Stableford calculation helper
  const calculateHoleStableford = (holeScore, parValue) => {
    const diff = holeScore - parValue;
    if (diff === -3) return 5;
    if (diff === -2) return 4;
    if (diff === -1) return 3;
    if (diff === 0) return 2;
    if (diff === 1) return 1;
    return 0;
  };

  // Round Stableford helper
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

  // Get all players' stats
  const getAllPlayersStats = (allPlayers, allPlayerScores) => {
    return allPlayers.map(player => {
      const playerScores = allPlayerScores[player.id] || {};
      return getPlayerStats(player, playerScores);
    });
  };

  // Calculate year-over-year comparison data
  const getYearOverYearHistory = (allPlayers, historicalData) => {
    // historicalData format: { year: { playerId: { scores, stats } } }
    return Object.entries(historicalData || {})
      .sort((a, b) => parseInt(b[0]) - parseInt(a[0]))
      .map(([year, yearData]) => ({
        year: parseInt(year),
        winners: yearData.winners || [],
        totalParticipants: yearData.totalParticipants || 0,
        bestScore: yearData.bestScore,
        averageScore: yearData.averageScore,
        topThree: yearData.topThree || []
      }));
  };

  // Initialize year-over-year data for current year
  const createYearEntry = (year, leaderboard, averageScore) => {
    return {
      year,
      winners: leaderboard.slice(0, 3).map(entry => ({
        playerName: entry.playerName,
        points: entry.totalStableford
      })),
      totalParticipants: leaderboard.length,
      bestScore: leaderboard[0]?.grossScore,
      averageScore: averageScore.toFixed(1),
      topThree: leaderboard.slice(0, 3).map((entry, idx) => ({
        rank: idx + 1,
        playerName: entry.playerName,
        totalPoints: entry.totalStableford,
        grossScore: entry.grossScore
      }))
    };
  };

  return (
    <StatsContext.Provider value={{
      getPlayerStats,
      getAllPlayersStats,
      getPlayerAverageScore,
      getPlayerAveragePutts,
      getPlayerBestRound,
      getPlayerWorstRound,
      getPlayerGIRPercentage,
      getPlayerFairwayPercentage,
      getScoringTrend,
      getYearOverYearHistory,
      createYearEntry
    }}>
      {children}
    </StatsContext.Provider>
  );
};

export const useStats = () => {
  const context = useContext(StatsContext);
  if (!context) {
    throw new Error('useStats must be used within StatsProvider');
  }
  return context;
};
