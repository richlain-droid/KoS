import { createContext, useContext, useState } from 'react';

const TournamentContext = createContext();

export const TournamentProvider = ({ children }) => {
  const [tournamentFormat] = useState('4-day-nomad');
  const [currentDay, setCurrentDay] = useState(1);
  const [groupings, setGroupings] = useState({});
  const [dayStarted, setDayStarted] = useState({
    1: false,
    2: false,
    3: false,
    4: false
  });

  const DAYS = [
    { day: 1, name: 'Day 1', round: 1, groupAfter: true },
    { day: 2, name: 'Day 2', round: 2, groupAfter: true },
    { day: 3, name: 'Day 3', round: 3, groupAfter: true },
    { day: 4, name: 'Day 4 (Final)', round: 4, groupAfter: false }
  ];

  // Generate nomad groupings based on cumulative leaderboard
  const generateNomadGroupings = (leaderboard, groupSize = 3) => {
    const groupings = [];
    let currentGroup = [];

    for (let i = 0; i < leaderboard.length; i++) {
      currentGroup.push(leaderboard[i]);

      if (currentGroup.length === groupSize || i === leaderboard.length - 1) {
        groupings.push(currentGroup);
        currentGroup = [];
      }
    }

    return groupings;
  };

  // Set groupings for a specific day (usually after the previous day completes)
  const setDayGroupings = (day, groupingArray) => {
    setGroupings(prev => ({
      ...prev,
      [day]: groupingArray
    }));
  };

  // Get groupings for a day
  const getDayGroupings = (day) => {
    return groupings[day] || [];
  };

  // Start a day
  const startDay = (day) => {
    setCurrentDay(day);
    setDayStarted(prev => ({
      ...prev,
      [day]: true
    }));
  };

  // End a day and prepare groupings for next day
  const endDay = (day, leaderboard) => {
    if (day < 4) {
      // Generate nomad groupings for next day based on current leaderboard
      const nextDayGroupings = generateNomadGroupings(leaderboard);
      setDayGroupings(day + 1, nextDayGroupings);
    }
  };

  // Get day info
  const getDayInfo = (day) => {
    return DAYS.find(d => d.day === day);
  };

  // Get all days
  const getAllDays = () => DAYS;

  return (
    <TournamentContext.Provider value={{
      tournamentFormat,
      currentDay,
      setCurrentDay,
      groupings,
      dayStarted,
      generateNomadGroupings,
      setDayGroupings,
      getDayGroupings,
      startDay,
      endDay,
      getDayInfo,
      getAllDays
    }}>
      {children}
    </TournamentContext.Provider>
  );
};

export const useTournament = () => {
  const context = useContext(TournamentContext);
  if (!context) {
    throw new Error('useTournament must be used within a TournamentProvider');
  }
  return context;
};
