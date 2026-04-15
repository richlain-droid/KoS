import { createContext, useContext, useState } from 'react';

const PlayersContext = createContext();

// Sample initial players
const INITIAL_PLAYERS = [
  {
    id: 1,
    name: 'Tiger Park',
    nickname: 'The Tiger',
    handicap: 2,
    country: 'South Korea',
    bio: 'Professional golfer with 8 wins on the PGA Tour.',
    stats: { wins: 8, average: 71.2, bestRound: 64 },
    photo: '🐯'
  },
  {
    id: 2,
    name: 'Jordan Smith',
    nickname: 'J-Smith',
    handicap: 3,
    country: 'USA',
    bio: 'Rising star in professional golf circuit.',
    stats: { wins: 5, average: 71.8, bestRound: 65 },
    photo: '⛳'
  },
  {
    id: 3,
    name: 'Alex Chen',
    nickname: 'Ace Chen',
    handicap: 2,
    country: 'Canada',
    bio: 'Consistent performer in international tournaments.',
    stats: { wins: 6, average: 71.5, bestRound: 63 },
    photo: '🏌️'
  },
  {
    id: 4,
    name: 'Mike Johnson',
    nickname: 'Big Mike',
    handicap: 4,
    country: 'USA',
    bio: 'Veteran golfer with 20+ years experience.',
    stats: { wins: 12, average: 72.1, bestRound: 62 },
    photo: '👨'
  },
  {
    id: 5,
    name: 'Chris Williams',
    nickname: 'ChrisW',
    handicap: 3,
    country: 'England',
    bio: 'European tour champion.',
    stats: { wins: 7, average: 71.9, bestRound: 66 },
    photo: '🌟'
  },
  {
    id: 6,
    name: 'David Brown',
    nickname: 'D-Brown',
    handicap: 5,
    country: 'Australia',
    bio: 'Emerging talent in the golf circuit.',
    stats: { wins: 3, average: 72.3, bestRound: 67 },
    photo: '🦘'
  },
];

export const PlayersProvider = ({ children }) => {
  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [nextId, setNextId] = useState(7);

  const addPlayer = (playerData) => {
    const newPlayer = {
      id: nextId,
      ...playerData,
      stats: {
        wins: 0,
        average: 0,
        bestRound: 0
      }
    };
    setPlayers([...players, newPlayer]);
    setNextId(nextId + 1);
    return newPlayer;
  };

  const updatePlayer = (id, playerData) => {
    setPlayers(players.map(p => p.id === id ? { ...p, ...playerData } : p));
  };

  const deletePlayer = (id) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const getPlayerById = (id) => {
    return players.find(p => p.id === id);
  };

  const getAllPlayers = () => {
    return players;
  };

  return (
    <PlayersContext.Provider value={{
      players,
      addPlayer,
      updatePlayer,
      deletePlayer,
      getPlayerById,
      getAllPlayers
    }}>
      {children}
    </PlayersContext.Provider>
  );
};

export const usePlayers = () => {
  const context = useContext(PlayersContext);
  if (!context) {
    throw new Error('usePlayers must be used within a PlayersProvider');
  }
  return context;
};
