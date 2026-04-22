import React, { useState, useContext, useEffect, useRef } from 'react';
import { SettingsContext } from '../context/SettingsContext';
import { ProgressContext } from '../context/ProgressContext';
import RewardModal from '../components/RewardModal';
import LevelCompleteModal from '../components/LevelCompleteModal';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { X, RotateCcw, Circle, Square, Triangle, Hexagon, Star, Diamond } from 'lucide-react';

const shapes = [
  { id: 'circle', icon: Circle, color: '#ef4444' }, // red
  { id: 'square', icon: Square, color: '#3b82f6' }, // blue
  { id: 'triangle', icon: Triangle, color: '#22c55e' }, // green
  { id: 'hexagon', icon: Hexagon, color: '#eab308' }, // yellow
  { id: 'star', icon: Star, color: '#a855f7' }, // purple
  { id: 'diamond', icon: Diamond, color: '#f97316' } // orange
];

const PatternGame = () => {
  const { playSound, speak } = useContext(SettingsContext);
  const { gameLevels, saveLevel, recordGame } = useContext(ProgressContext);
  const navigate = useNavigate();

  const maxLevels = 50;
  const initialLevel = gameLevels['pattern'] || 1;

  const [level, setLevel] = useState(initialLevel);
  const [score, setScore] = useState(0);
  
  const [sequence, setSequence] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeShape, setActiveShape] = useState(null);
  
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [showReward, setShowReward] = useState(false);

  const audioCtxRef = useRef(null);

  // Initialize Audio Context for Beeps
  useEffect(() => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext && !audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
  }, []);

  const playBeep = (index) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Base frequency + (index * offset) for different tones
    osc.frequency.value = 200 + (index * 100); 
    osc.type = 'sine';
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.05);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  };

  useEffect(() => {
    startLevel();
  }, [level]);

  const startLevel = () => {
    setUserSequence([]);
    
    // Determine sequence length: starts at 2, increases every 5 levels
    const seqLength = Math.min(2 + Math.floor(level / 8), 7);
    
    // Determine number of shapes available (4 to 6)
    const numShapes = level > 25 ? 6 : (level > 10 ? 5 : 4);
    const availableShapes = shapes.slice(0, numShapes);

    const newSeq = [];
    for (let i = 0; i < seqLength; i++) {
      const randomShape = availableShapes[Math.floor(Math.random() * availableShapes.length)];
      newSeq.push(randomShape.id);
    }
    
    setSequence(newSeq);
    
    setTimeout(() => {
      speak('Watch the pattern carefully');
      setTimeout(() => {
        playSequence(newSeq);
      }, 1500);
    }, 500);
  };

  const playSequence = async (seq) => {
    setIsPlaying(true);
    for (let i = 0; i < seq.length; i++) {
      const shapeId = seq[i];
      const shapeIndex = shapes.findIndex(s => s.id === shapeId);
      
      setActiveShape(shapeId);
      playBeep(shapeIndex);
      
      await new Promise(r => setTimeout(r, 600)); // Flash duration
      setActiveShape(null);
      await new Promise(r => setTimeout(r, 200)); // Gap duration
    }
    setIsPlaying(false);
    speak('Your turn!');
  };

  const handleShapeClick = (shapeId) => {
    if (isPlaying) return; // Don't allow clicks during playback

    const shapeIndex = shapes.findIndex(s => s.id === shapeId);
    playBeep(shapeIndex);
    setActiveShape(shapeId);
    setTimeout(() => setActiveShape(null), 200);

    const newUserSeq = [...userSequence, shapeId];
    setUserSequence(newUserSeq);

    // Check if the latest click matches the sequence at this index
    const currentIndex = newUserSeq.length - 1;
    if (shapeId !== sequence[currentIndex]) {
      // Wrong choice
      playSound('error');
      speak('Oops, that wasn\'t right. Let\'s try again.');
      setUserSequence([]);
      setTimeout(() => playSequence(sequence), 1500);
      return;
    }

    // Check if sequence is complete
    if (newUserSeq.length === sequence.length) {
      playSound('success');
      speak('Great job! You remembered the pattern!');
      setScore(prev => prev + 1);

      if (level < maxLevels) {
        setTimeout(() => setShowLevelComplete(true), 1000);
      } else {
        setTimeout(() => {
          recordGame('Pattern Memory', score + 1, maxLevels);
          setShowReward(true);
        }, 1000);
      }
    }
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    saveLevel('pattern', nextLevel);
  };

  const handleReset = () => {
    setLevel(1);
    saveLevel('pattern', 1);
    setScore(0);
    startLevel();
  };

  const handleQuit = () => {
    navigate('/');
  };

  const handleFinish = () => {
    setShowReward(false);
    navigate('/');
  };

  const numShapes = level > 25 ? 6 : (level > 10 ? 5 : 4);
  const activeShapes = shapes.slice(0, numShapes);

  return (
    <div style={styles.container}>
      <div style={styles.headerArea}>
        <button onClick={handleQuit} style={styles.quitBtn} aria-label="Quit game">
          <X size={24} />
        </button>
        <h2 style={styles.header}>Level {level} of {maxLevels}</h2>
        <button onClick={handleReset} style={styles.quitBtn} aria-label="Reset progress">
          <RotateCcw size={24} />
        </button>
      </div>

      <ProgressBar current={level} max={maxLevels} />

      <div style={styles.statusArea}>
        <h3 style={styles.statusText}>
          {isPlaying ? "Watch carefully..." : "Your turn! Repeat the pattern."}
        </h3>
        <div style={styles.dots}>
          {sequence.map((_, i) => (
            <div 
              key={i} 
              style={{
                ...styles.dot, 
                backgroundColor: i < userSequence.length ? 'var(--primary-color)' : '#e2e8f0'
              }}
            />
          ))}
        </div>
      </div>

      <div style={styles.grid}>
        {activeShapes.map((shape) => {
          const ShapeIcon = shape.icon;
          const isActive = activeShape === shape.id;
          
          return (
            <button
              key={shape.id}
              onClick={() => handleShapeClick(shape.id)}
              disabled={isPlaying}
              style={{
                ...styles.shapeBtn,
                borderColor: shape.color,
                backgroundColor: isActive ? shape.color : 'white',
                transform: isActive ? 'scale(0.95)' : 'scale(1)',
                boxShadow: isActive ? `0 0 20px ${shape.color}` : '0 4px 6px rgba(0,0,0,0.1)'
              }}
              aria-label={`Shape ${shape.id}`}
            >
              <ShapeIcon 
                size={80} 
                style={{ 
                  color: isActive ? 'white' : shape.color,
                  transition: 'color 0.2s'
                }} 
              />
            </button>
          );
        })}
      </div>

      <LevelCompleteModal 
        show={showLevelComplete} 
        level={level} 
        onNext={handleNextLevel} 
        onQuit={handleQuit} 
      />

      <RewardModal
        show={showReward}
        title="Incredible Memory!"
        message="You finished all the levels!"
        onContinue={handleFinish}
      />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    width: '100%',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '1rem',
  },
  headerArea: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quitBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-main)',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  header: {
    fontSize: '1.5rem',
    color: 'var(--primary-color)',
    margin: 0,
    textAlign: 'center',
  },
  statusArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '2rem 0',
    gap: '1rem'
  },
  statusText: {
    fontSize: '1.5rem',
    color: 'var(--text-main)',
    margin: 0
  },
  dots: {
    display: 'flex',
    gap: '0.5rem'
  },
  dot: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    transition: 'background-color 0.3s'
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '2rem',
    maxWidth: '600px',
    margin: '0 auto'
  },
  shapeBtn: {
    width: '140px',
    height: '140px',
    borderRadius: '24px',
    borderWidth: '6px',
    borderStyle: 'solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
  }
};

export default PatternGame;
