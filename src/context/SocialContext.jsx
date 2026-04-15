import { createContext, useContext, useState } from 'react';

const SocialContext = createContext();

export const SocialProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      playerId: 1,
      author: 'Tiger Park',
      body: 'Who has the longest drive going into Day 2? I feel good about the tee this week.',
      timestamp: new Date().toISOString(),
      reactions: { fire: 4, laugh: 1, thumbsUp: 3 }
    },
    {
      id: 2,
      playerId: 3,
      author: 'Alex Chen',
      body: 'Closest to the pin challenge is on hole 7. Get your sponsors ready.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      reactions: { fire: 2, laugh: 0, thumbsUp: 5 }
    }
  ]);

  const [awards, setAwards] = useState([
    {
      id: 1,
      category: 'Longest Drive',
      nominations: [
        { id: 101, playerId: 2, playerName: 'Jordan Smith', note: 'Monster drive on hole 12', votes: 3 },
        { id: 102, playerId: 4, playerName: 'Mike Johnson', note: 'Huge bomber down the 15th', votes: 2 }
      ]
    },
    {
      id: 2,
      category: 'Closest to Pin',
      nominations: [
        { id: 201, playerId: 5, playerName: 'Chris Williams', note: 'One foot from the flag on hole 3', votes: 4 }
      ]
    },
    {
      id: 3,
      category: 'Worst Shot of the Day',
      nominations: [
        { id: 301, playerId: 6, playerName: 'Sam Lee', note: 'Ball landed in the drinks cart on hole 9', votes: 5 }
      ]
    }
  ]);

  const [nextMessageId, setNextMessageId] = useState(3);
  const [nextNominationId, setNextNominationId] = useState(302);

  const addMessage = (author, playerId, body) => {
    setMessages(prev => [
      {
        id: nextMessageId,
        playerId,
        author,
        body,
        timestamp: new Date().toISOString(),
        reactions: { fire: 0, laugh: 0, thumbsUp: 0 }
      },
      ...prev
    ]);
    setNextMessageId(prevId => prevId + 1);
  };

  const addReaction = (messageId, type) => {
    setMessages(prev => prev.map(message => {
      if (message.id !== messageId) return message;
      return {
        ...message,
        reactions: {
          ...message.reactions,
          [type]: (message.reactions[type] || 0) + 1
        }
      };
    }));
  };

  const addAwardNomination = (category, playerId, playerName, note) => {
    setAwards(prev => prev.map(award => {
      if (award.category !== category) return award;
      return {
        ...award,
        nominations: [
          ...award.nominations,
          {
            id: nextNominationId,
            playerId,
            playerName,
            note,
            votes: 0
          }
        ]
      };
    }));
    setNextNominationId(prevId => prevId + 1);
  };

  const voteNomination = (categoryId, nominationId) => {
    setAwards(prev => prev.map(award => {
      if (award.id !== categoryId) return award;
      return {
        ...award,
        nominations: award.nominations.map(nom => {
          if (nom.id !== nominationId) return nom;
          return { ...nom, votes: nom.votes + 1 };
        })
      };
    }));
  };

  const getMessages = () => messages;
  const getAwards = () => awards;

  return (
    <SocialContext.Provider value={{
      messages,
      awards,
      getMessages,
      getAwards,
      addMessage,
      addReaction,
      addAwardNomination,
      voteNomination
    }}>
      {children}
    </SocialContext.Provider>
  );
};

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial must be used within SocialProvider');
  }
  return context;
};
