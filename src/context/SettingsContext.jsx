import React, { createContext, useState, useEffect } from 'react';

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [theme, setTheme] = useState('pastel'); // 'pastel' or 'high-contrast'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [ttsEnabled, setTtsEnabled] = useState(true);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'high-contrast') {
      document.body.setAttribute('data-theme', 'high-contrast');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'pastel' ? 'high-contrast' : 'pastel'));
  };

  const toggleSound = () => setSoundEnabled(prev => !prev);
  const toggleTts = () => setTtsEnabled(prev => !prev);

  // Simple Text-to-Speech utility
  const speak = (text) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // cancel current speech
    const utterance = new SpeechSynthesisUtterance(text);
    // Try to find a friendly sounding voice (often Google US English or similar)
    const voices = window.speechSynthesis.getVoices();
    const friendlyVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Female'));
    if (friendlyVoice) utterance.voice = friendlyVoice;
    
    utterance.rate = 0.9; // slightly slower for better comprehension
    utterance.pitch = 1.1; // slightly higher pitch for friendliness
    window.speechSynthesis.speak(utterance);
  };

  // Simple Audio utility
  const playSound = (type) => {
    if (!soundEnabled) return;
    // In a real app we'd use actual audio files. Here we can use Web Audio API for simple tones if needed, 
    // or just assume we have some basic sounds. For now we will mock it with a console log
    // and provide simple AudioContext tones as a fallback.
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.2); // C6
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.4, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch (e) {
      console.log('Audio error:', e);
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        theme,
        toggleTheme,
        soundEnabled,
        toggleSound,
        ttsEnabled,
        toggleTts,
        speak,
        playSound
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};
