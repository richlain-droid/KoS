import { createContext, useContext, useState } from 'react';

const TournamentHistoryContext = createContext();

export const TournamentHistoryProvider = ({ children }) => {
  const [tournamentHistory, setTournamentHistory] = useState({
    2025: {
      year: 2025,
      winners: [
        { playerName: 'Tiger Park', points: 28 },
        { playerName: 'Alex Chen', points: 26 },
        { playerName: 'Jordan Smith', points: 24 }
      ],
      totalParticipants: 6,
      bestScore: 69,
      averageScore: '72.5',
      topThree: [
        { rank: 1, playerName: 'Tiger Park', totalPoints: 28, grossScore: 69 },
        { rank: 2, playerName: 'Alex Chen', totalPoints: 26, grossScore: 70 },
        { rank: 3, playerName: 'Jordan Smith', totalPoints: 24, grossScore: 71 }
      ]
    },
    2024: {
      year: 2024,
      winners: [
        { playerName: 'Mike Johnson', points: 31 },
        { playerName: 'Tiger Park', points: 29 },
        { playerName: 'Chris Williams', points: 27 }
      ],
      totalParticipants: 7,
      bestScore: 67,
      averageScore: '73.1',
      topThree: [
        { rank: 1, playerName: 'Mike Johnson', totalPoints: 31, grossScore: 67 },
        { rank: 2, playerName: 'Tiger Park', totalPoints: 29, grossScore: 68 },
        { rank: 3, playerName: 'Chris Williams', totalPoints: 27, grossScore: 70 }
      ]
    },
    2023: {
      year: 2023,
      winners: [
        { playerName: 'Jordan Smith', points: 30 },
        { playerName: 'Mike Johnson', points: 28 },
        { playerName: 'Alex Chen', points: 25 }
      ],
      totalParticipants: 6,
      bestScore: 68,
      averageScore: '72.8',
      topThree: [
        { rank: 1, playerName: 'Jordan Smith', totalPoints: 30, grossScore: 68 },
        { rank: 2, playerName: 'Mike Johnson', totalPoints: 28, grossScore: 69 },
        { rank: 3, playerName: 'Alex Chen', totalPoints: 25, grossScore: 71 }
      ]
    }
  });

  // Get all tournament history
  const getAllHistory = () => {
    return Object.values(tournamentHistory).sort((a, b) => b.year - a.year);
  };

  // Get specific year
  const getYearData = (year) => {
    return tournamentHistory[year];
  };

  // Save current tournament as history entry
  const saveTournamentYear = (year, leaderboardData, playerStatsData) => {
    const topThree = leaderboardData.slice(0, 3).map((entry, idx) => ({
      rank: idx + 1,
      playerName: entry.playerName,
      totalPoints: entry.totalStableford,
      grossScore: entry.grossScore
    }));

    const winners = topThree.map(entry => ({
      playerName: entry.playerName,
      points: entry.totalPoints
    }));

    const averageScore = (leaderboardData.reduce((sum, entry) => sum + entry.grossScore, 0) / leaderboardData.length).toFixed(1);

    setTournamentHistory(prev => ({
      ...prev,
      [year]: {
        year,
        winners,
        totalParticipants: leaderboardData.length,
        bestScore: leaderboardData[0]?.grossScore,
        averageScore,
        topThree
      }
    }));
  };

  // Get player's historical performance
  const getPlayerHistory = (playerName) => {
    const history = [];
    Object.values(tournamentHistory).forEach(yearData => {
      const playerInYear = yearData.topThree.find(entry => entry.playerName === playerName);
      if (playerInYear) {
        history.push({
          year: yearData.year,
          rank: playerInYear.rank,
          points: playerInYear.totalPoints,
          grossScore: playerInYear.grossScore
        });
      }
    });
    return history.sort((a, b) => b.year - a.year);
  };

  // Compare two years
  const compareYears = (year1, year2) => {
    const y1 = tournamentHistory[year1];
    const y2 = tournamentHistory[year2];
    
    if (!y1 || !y2) return null;

    return {
      year1: {
        data: y1,
        winner: y1.topThree[0]
      },
      year2: {
        data: y2,
        winner: y2.topThree[0]
      },
      comparison: {
        participantDiff: y1.totalParticipants - y2.totalParticipants,
        bestScoreDiff: y1.bestScore - y2.bestScore,
        avgScoreDiff: (parseFloat(y1.averageScore) - parseFloat(y2.averageScore)).toFixed(1)
      }
    };
  };

  return (
    <TournamentHistoryContext.Provider value={{
      tournamentHistory,
      getAllHistory,
      getYearData,
      saveTournamentYear,
      getPlayerHistory,
      compareYears
    }}>
      {children}
    </TournamentHistoryContext.Provider>
  );
};

export const useTournamentHistory = () => {
  const context = useContext(TournamentHistoryContext);
  if (!context) {
    throw new Error('useTournamentHistory must be used within TournamentHistoryProvider');
  }
  return context;
};
