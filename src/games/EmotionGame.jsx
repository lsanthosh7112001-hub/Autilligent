import React, { useState, useContext, useEffect } from 'react';
import { Smile, Frown, Angry, Meh, X, RotateCcw } from 'lucide-react';
import { SettingsContext } from '../context/SettingsContext';
import { ProgressContext } from '../context/ProgressContext';
import RewardModal from '../components/RewardModal';
import LevelCompleteModal from '../components/LevelCompleteModal';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';

const emotions = [
  { id: 'happy', name: 'Happy', icon: Smile, color: '#4ade80' },
  { id: 'sad', name: 'Sad', icon: Frown, color: '#60a5fa' },
  { id: 'angry', name: 'Angry', icon: Angry, color: '#f87171' },
  { id: 'surprised', name: 'Surprised', icon: Meh, color: '#fbbf24' } // Reusing Meh as neutral/surprised for simplicity
];

const EmotionGame = () => {
  const { playSound, speak } = useContext(SettingsContext);
  const { addStars, recordGame, gameLevels, saveLevel } = useContext(ProgressContext);
  const navigate = useNavigate();

  const [currentEmotion, setCurrentEmotion] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(gameLevels.emotion || 1);
  const [showReward, setShowReward] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const maxLevels = 50;

  const startLevel = () => {
    // Pick a random emotion
    const targetIndex = Math.floor(Math.random() * emotions.length);
    const target = emotions[targetIndex];
    setCurrentEmotion(target);

    // Pick 2 other random options
    const otherOptions = emotions.filter(e => e.id !== target.id)
                                 .sort(() => 0.5 - Math.random())
                                 .slice(0, 2);
    
    // Mix them
    const currentOptions = [target, ...otherOptions].sort(() => 0.5 - Math.random());
    setOptions(currentOptions);

    speak(`Which one is ${target.name}?`);
  };

  useEffect(() => {
    startLevel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = (selectedId) => {
    if (selectedId === currentEmotion.id) {
      playSound('success');
      speak('Correct! Great job!');
      setScore(prev => prev + 1);

      if (level < maxLevels) {
        setTimeout(() => {
          setShowLevelComplete(true);
        }, 1000);
      } else {
        setTimeout(() => {
          const finalScore = score + 1;
          recordGame('Emotion Game', finalScore, maxLevels);
          addStars(finalScore);
          setShowReward(true);
        }, 1000);
      }
    } else {
      playSound('error');
      speak(`Oops, that was not ${currentEmotion.name}. Try again!`);
    }
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    saveLevel('emotion', nextLevel);
    startLevel();
  };

  const handleQuit = () => {
    saveLevel('emotion', level);
    navigate('/');
  };

  const handleReset = () => {
    setLevel(1);
    saveLevel('emotion', 1);
    setScore(0);
    startLevel();
  };

  const handleFinish = () => {
    setShowReward(false);
    navigate('/');
  };

  if (!currentEmotion) return null;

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
      
      <div style={styles.questionArea}>
        <p style={styles.prompt}>Find the emotion:</p>
        <h1 style={styles.targetEmotion}>{currentEmotion.name}</h1>
      </div>

      <div style={styles.optionsGrid}>
        {options.map((opt, index) => (
          <button 
            key={index}
            style={{...styles.optionBtn, backgroundColor: opt.color}}
            onClick={() => handleSelect(opt.id)}
            className="card"
          >
            <opt.icon size={80} color="#fff" />
          </button>
        ))}
      </div>

      <LevelCompleteModal 
        show={showLevelComplete} 
        level={level} 
        onNext={handleNextLevel} 
        onQuit={handleQuit} 
      />

      <RewardModal 
        show={showReward}
        title="Game Complete!"
        message={`You scored ${score} out of ${maxLevels}.`}
        starsEarned={score}
        onContinue={handleFinish}
      />
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '600px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2rem'
  },
  headerArea: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: '0 1rem'
  },
  quitBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
    color: 'var(--text-muted)'
  },
  questionArea: {
    textAlign: 'center',
    marginBottom: '1rem'
  },
  prompt: {
    fontSize: '1.5rem',
    color: 'var(--text-main)'
  },
  targetEmotion: {
    fontSize: '3rem',
    color: 'var(--primary-color)',
    textTransform: 'uppercase',
    letterSpacing: '2px'
  },
  optionsGrid: {
    display: 'flex',
    gap: '2rem',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  optionBtn: {
    width: '150px',
    height: '150px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--border-radius)',
    transition: 'transform 0.2s',
    border: 'none',
    cursor: 'pointer'
  }
};

export default EmotionGame;
