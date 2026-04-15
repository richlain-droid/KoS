import { createContext, useContext, useState } from 'react';

const FantasyContext = createContext();

export const FantasyProvider = ({ children }) => {
  const [pools, setPools] = useState([]);
  const [teams, setTeams] = useState({});
  const [nextPoolId, setNextPoolId] = useState(1);
  const [nextTeamId, setNextTeamId] = useState(1);

  // Create a new fantasy pool
  const createPool = (poolData) => {
    const newPool = {
      id: nextPoolId,
      ...poolData,
      createdAt: new Date(),
      status: 'registration', // registration, active, completed
      teamSize: poolData.teamSize || 5, // default 5 players per team
      scoringType: poolData.scoringType || 'stableford', // stableford or points-based
      participants: 0
    };
    setPools([...pools, newPool]);
    setNextPoolId(nextPoolId + 1);
    return newPool;
  };

  // Get all pools
  const getAllPools = () => pools;

  // Get pool by ID
  const getPoolById = (poolId) => pools.find(p => p.id === poolId);

  // Delete pool
  const deletePool = (poolId) => {
    setPools(pools.filter(p => p.id !== poolId));
    // Also delete all teams for this pool
    const newTeams = { ...teams };
    delete newTeams[poolId];
    setTeams(newTeams);
  };

  // Update pool status
  const updatePoolStatus = (poolId, status) => {
    setPools(pools.map(p => p.id === poolId ? { ...p, status } : p));
  };

  // Create a fantasy team
  const createFantasyTeam = (poolId, participantName, selectedPlayerIds) => {
    if (!teams[poolId]) {
      teams[poolId] = [];
    }

    const newTeam = {
      id: nextTeamId,
      poolId,
      participantName,
      selectedPlayerIds,
      totalFantasyPoints: 0,
      createdAt: new Date(),
      roundScores: {}
    };

    setTeams(prev => ({
      ...prev,
      [poolId]: [...(prev[poolId] || []), newTeam]
    }));

    // Update participant count
    setPools(pools.map(p => 
      p.id === poolId 
        ? { ...p, participants: (teams[poolId] || []).length + 1 }
        : p
    ));

    setNextTeamId(nextTeamId + 1);
    return newTeam;
  };

  // Get teams for a pool
  const getPoolTeams = (poolId) => teams[poolId] || [];

  // Get team by ID
  const getTeamById = (poolId, teamId) => {
    const poolTeams = teams[poolId] || [];
    return poolTeams.find(t => t.id === teamId);
  };

  // Delete fantasy team
  const deleteFantasyTeam = (poolId, teamId) => {
    setTeams(prev => ({
      ...prev,
      [poolId]: (prev[poolId] || []).filter(t => t.id !== teamId)
    }));

    // Update participant count
    setPools(pools.map(p => 
      p.id === poolId 
        ? { ...p, participants: Math.max(0, p.participants - 1) }
        : p
    ));
  };

  // Calculate fantasy points for a team based on player performance
  const calculateTeamFantasyPoints = (poolId, teamId, leaderboard) => {
    const team = getTeamById(poolId, teamId);
    if (!team) return 0;

    let totalPoints = 0;
    const pool = getPoolById(poolId);

    team.selectedPlayerIds.forEach(playerId => {
      const playerData = leaderboard.find(p => p.playerId === playerId);
      if (playerData) {
        if (pool.scoringType === 'stableford') {
          // Points-per-place scoring
          totalPoints += playerData.totalStableford;
        }
      }
    });

    return totalPoints;
  };

  // Get fantasy leaderboard for a pool
  const getFantasyLeaderboard = (poolId, leaderboard) => {
    const poolTeams = getPoolTeams(poolId);

    const fantasyStandings = poolTeams.map(team => {
      const fantasyPoints = calculateTeamFantasyPoints(poolId, team.id, leaderboard);
      return {
        teamId: team.id,
        participantName: team.participantName,
        selectedPlayers: team.selectedPlayerIds.length,
        fantasyPoints,
        selectedPlayerIds: team.selectedPlayerIds
      };
    });

    // Sort by fantasy points with tiebreaker
    return fantasyStandings
      .sort((a, b) => {
        if (b.fantasyPoints !== a.fantasyPoints) {
          return b.fantasyPoints - a.fantasyPoints;
        }
        // Tiebreaker: alphabetical by participant name
        return a.participantName.localeCompare(b.participantName);
      })
      .map((team, index) => ({
        ...team,
        rank: index + 1
      }));
  };

  // Update team's selected players
  const updateTeamPlayers = (poolId, teamId, playerIds) => {
    setTeams(prev => ({
      ...prev,
      [poolId]: (prev[poolId] || []).map(t => 
        t.id === teamId 
          ? { ...t, selectedPlayerIds: playerIds }
          : t
      )
    }));
  };

  // Get team roster with player details
  const getTeamRoster = (poolId, teamId, allPlayers) => {
    const team = getTeamById(poolId, teamId);
    if (!team) return [];

    return team.selectedPlayerIds
      .map(playerId => allPlayers.find(p => p.id === playerId))
      .filter(p => p !== undefined);
  };

  return (
    <FantasyContext.Provider value={{
      pools,
      teams,
      createPool,
      getAllPools,
      getPoolById,
      deletePool,
      updatePoolStatus,
      createFantasyTeam,
      getPoolTeams,
      getTeamById,
      deleteFantasyTeam,
      calculateTeamFantasyPoints,
      getFantasyLeaderboard,
      updateTeamPlayers,
      getTeamRoster
    }}>
      {children}
    </FantasyContext.Provider>
  );
};

export const useFantasy = () => {
  const context = useContext(FantasyContext);
  if (!context) {
    throw new Error('useFantasy must be used within a FantasyProvider');
  }
  return context;
};
