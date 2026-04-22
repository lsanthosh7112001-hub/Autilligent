import React, { createContext, useState, useEffect } from 'react';

export const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('asd_app_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [gameLevels, setGameLevels] = useState(() => {
    const saved = localStorage.getItem('asd_app_levels');
    return saved ? JSON.parse(saved) : { emotion: 1, memory: 1, sound: 1, sequence: 1 };
  });

  useEffect(() => {
    localStorage.setItem('asd_app_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('asd_app_levels', JSON.stringify(gameLevels));
  }, [gameLevels]);

  const saveLevel = (gameId, level) => {
    setGameLevels(prev => ({ ...prev, [gameId]: level }));
  };

  const recordGame = (gameName, score, maxScore) => {
    const newRecord = {
      id: Date.now(),
      date: new Date().toISOString(),
      gameName,
      score,
      maxScore
    };
    setHistory(prev => [newRecord, ...prev].slice(0, 100)); // Keep last 100
  };

  return (
    <ProgressContext.Provider value={{ history, recordGame, gameLevels, saveLevel }}>
      {children}
    </ProgressContext.Provider>
  );
};
