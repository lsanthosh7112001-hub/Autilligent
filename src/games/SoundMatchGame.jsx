import React, { useState, useEffect, useContext } from 'react';
import { SettingsContext } from '../context/SettingsContext';
import { ProgressContext } from '../context/ProgressContext';
import RewardModal from '../components/RewardModal';
import LevelCompleteModal from '../components/LevelCompleteModal';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Dog, Cat, Bird, Bug, Car, Train, Ship, Plane, Bell, Phone, Clock, Mic, X, Rabbit, Turtle, Fish, Snail, Bike, Truck, Bus, Rocket, Camera, Keyboard, Drum, Hammer, RotateCcw } from 'lucide-react';

const soundCategories = {
  animals: {
    name: 'Animals',
    items: [
      { id: 'dog', name: 'Dog', icon: Dog, color: '#fb923c' },
      { id: 'cat', name: 'Cat', icon: Cat, color: '#a78bfa' },
      { id: 'bird', name: 'Bird', icon: Bird, color: '#38bdf8' },
      { id: 'bug', name: 'Bug', icon: Bug, color: '#4ade80' },
      { id: 'rabbit', name: 'Rabbit', icon: Rabbit, color: '#f472b6' },
      { id: 'turtle', name: 'Turtle', icon: Turtle, color: '#10b981' },
      { id: 'fish', name: 'Fish', icon: Fish, color: '#0ea5e9' },
      { id: 'snail', name: 'Snail', icon: Snail, color: '#d946ef' }
    ]
  },
  vehicles: {
    name: 'Vehicles',
    items: [
      { id: 'car', name: 'Car', icon: Car, color: '#ef4444' },
      { id: 'train', name: 'Train', icon: Train, color: '#64748b' },
      { id: 'ship', name: 'Ship', icon: Ship, color: '#0ea5e9' },
      { id: 'plane', name: 'Plane', icon: Plane, color: '#eab308' },
      { id: 'bike', name: 'Bike', icon: Bike, color: '#2dd4bf' },
      { id: 'truck', name: 'Truck', icon: Truck, color: '#f59e0b' },
      { id: 'bus', name: 'Bus', icon: Bus, color: '#f43f5e' },
      { id: 'rocket', name: 'Rocket', icon: Rocket, color: '#8b5cf6' }
    ]
  },
  objects: {
    name: 'Objects',
    items: [
      { id: 'bell', name: 'Bell', icon: Bell, color: '#f59e0b' },
      { id: 'phone', name: 'Phone', icon: Phone, color: '#10b981' },
      { id: 'clock', name: 'Clock', icon: Clock, color: '#6366f1' },
      { id: 'mic', name: 'Microphone', icon: Mic, color: '#ec4899' },
      { id: 'camera', name: 'Camera', icon: Camera, color: '#475569' },
      { id: 'keyboard', name: 'Keyboard', icon: Keyboard, color: '#14b8a6' },
      { id: 'drum', name: 'Drum', icon: Drum, color: '#a855f7' },
      { id: 'hammer', name: 'Hammer', icon: Hammer, color: '#64748b' }
    ]
  }
};

const SoundMatchGame = () => {
  const { playSound, speak } = useContext(SettingsContext);
  const { addStars, recordGame, gameLevels, saveLevel } = useContext(ProgressContext);
  const navigate = useNavigate();

  const [category, setCategory] = useState(null);
  const [targetItem, setTargetItem] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(gameLevels.sound || 1);
  const [showReward, setShowReward] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const maxLevels = 50;

  useEffect(() => {
    speak('Choose a category to start listening.');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectCategory = (catKey) => {
    setCategory(catKey);
    startRound(catKey);
    speak(`Let's listen to ${soundCategories[catKey].name}!`);
  };

  const startRound = (catKey = category) => {
    const items = soundCategories[catKey].items;
    
    // Pick a random item
    const targetIndex = Math.floor(Math.random() * items.length);
    const target = items[targetIndex];
    setTargetItem(target);

    // Pick 3 other random options
    const otherOptions = items.filter(i => i.id !== target.id)
                              .sort(() => 0.5 - Math.random())
                              .slice(0, 3);
    
    const currentOptions = [target, ...otherOptions].sort(() => 0.5 - Math.random());
    setOptions(currentOptions);
  };

  const playTargetSound = () => {
    if (!targetItem) return;
    
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      
      switch(targetItem.id) {
        // ANIMALS
        case 'dog':
          osc.type = 'square';
          osc.frequency.setValueAtTime(150, now);
          osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.05);
          gain.gain.linearRampToValueAtTime(0, now + 0.15);
          osc.frequency.setValueAtTime(150, now + 0.2);
          osc.frequency.exponentialRampToValueAtTime(100, now + 0.3);
          gain.gain.setValueAtTime(0, now + 0.2);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.25);
          gain.gain.linearRampToValueAtTime(0, now + 0.35);
          osc.start(now);
          osc.stop(now + 0.4);
          break;
        case 'cat':
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(600, now);
          osc.frequency.exponentialRampToValueAtTime(300, now + 0.5);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
          gain.gain.linearRampToValueAtTime(0, now + 0.5);
          osc.start(now);
          osc.stop(now + 0.6);
          break;
        case 'bird':
          osc.type = 'sine';
          osc.frequency.setValueAtTime(2000, now);
          osc.frequency.linearRampToValueAtTime(2500, now + 0.1);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
          gain.gain.linearRampToValueAtTime(0, now + 0.1);
          osc.frequency.setValueAtTime(2000, now + 0.15);
          osc.frequency.linearRampToValueAtTime(2500, now + 0.25);
          gain.gain.setValueAtTime(0, now + 0.15);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
          gain.gain.linearRampToValueAtTime(0, now + 0.25);
          osc.start(now);
          osc.stop(now + 0.3);
          break;
        case 'bug':
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(100, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.1);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.9);
          gain.gain.linearRampToValueAtTime(0, now + 1.0);
          osc.start(now);
          osc.stop(now + 1.1);
          break;
        case 'rabbit': // Boing
          osc.type = 'sine';
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.exponentialRampToValueAtTime(800, now + 0.2);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.05);
          gain.gain.linearRampToValueAtTime(0, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.25);
          break;
        case 'turtle': // slow thud
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(100, now);
          osc.frequency.exponentialRampToValueAtTime(50, now + 0.5);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
          gain.gain.linearRampToValueAtTime(0, now + 0.5);
          osc.start(now);
          osc.stop(now + 0.6);
          break;
        case 'fish': // bubbles
          osc.type = 'sine';
          [0, 0.15, 0.3].forEach(t => {
            osc.frequency.setValueAtTime(400, now + t);
            osc.frequency.linearRampToValueAtTime(600, now + t + 0.1);
            gain.gain.setValueAtTime(0, now + t);
            gain.gain.linearRampToValueAtTime(0.3, now + t + 0.05);
            gain.gain.linearRampToValueAtTime(0, now + t + 0.1);
          });
          osc.start(now);
          osc.stop(now + 0.45);
          break;
        case 'snail': // slide
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(600, now);
          osc.frequency.linearRampToValueAtTime(800, now + 0.6);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.3);
          gain.gain.linearRampToValueAtTime(0, now + 0.6);
          osc.start(now);
          osc.stop(now + 0.65);
          break;
          
        // VEHICLES
        case 'car': // honk
          osc.type = 'square';
          osc.frequency.setValueAtTime(350, now);
          osc.frequency.setValueAtTime(400, now + 0.2);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.05);
          gain.gain.linearRampToValueAtTime(0, now + 0.4);
          osc.start(now);
          osc.stop(now + 0.4);
          break;
        case 'train': // whistle
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(500, now);
          osc.frequency.setValueAtTime(600, now + 0.4);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.2);
          gain.gain.linearRampToValueAtTime(0, now + 0.8);
          osc.start(now);
          osc.stop(now + 0.8);
          break;
        case 'ship': // foghorn
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(80, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.5);
          gain.gain.linearRampToValueAtTime(0.5, now + 1.5);
          gain.gain.linearRampToValueAtTime(0, now + 2.0);
          osc.start(now);
          osc.stop(now + 2.0);
          break;
        case 'plane': // engine roar
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(100, now);
          osc.frequency.linearRampToValueAtTime(200, now + 1.5);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.5);
          gain.gain.linearRampToValueAtTime(0, now + 1.5);
          osc.start(now);
          osc.stop(now + 1.5);
          break;
        case 'bike': // bell rings twice
          osc.type = 'sine';
          [0, 0.2].forEach(t => {
            osc.frequency.setValueAtTime(1200, now + t);
            gain.gain.setValueAtTime(0, now + t);
            gain.gain.linearRampToValueAtTime(0.4, now + t + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.01, now + t + 0.15);
          });
          osc.start(now);
          osc.stop(now + 0.4);
          break;
        case 'truck': // deep horn
          osc.type = 'square';
          osc.frequency.setValueAtTime(150, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.6);
          gain.gain.linearRampToValueAtTime(0, now + 0.8);
          osc.start(now);
          osc.stop(now + 0.85);
          break;
        case 'bus': // air brakes
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(100, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.05);
          gain.gain.linearRampToValueAtTime(0, now + 0.4);
          osc.start(now);
          osc.stop(now + 0.45);
          break;
        case 'rocket': // roar sweep
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(50, now);
          osc.frequency.exponentialRampToValueAtTime(300, now + 1.5);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.5);
          gain.gain.linearRampToValueAtTime(0, now + 1.5);
          osc.start(now);
          osc.stop(now + 1.6);
          break;
          
        // OBJECTS
        case 'bell':
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1200, now);
          osc.frequency.exponentialRampToValueAtTime(400, now + 1.0);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 1.0);
          osc.start(now);
          osc.stop(now + 1.0);
          break;
        case 'phone': // ringing
          osc.type = 'square';
          osc.frequency.setValueAtTime(800, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
          gain.gain.linearRampToValueAtTime(0, now + 0.25);
          osc.frequency.setValueAtTime(800, now + 0.35);
          gain.gain.setValueAtTime(0, now + 0.35);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.4);
          gain.gain.linearRampToValueAtTime(0.2, now + 0.55);
          gain.gain.linearRampToValueAtTime(0, now + 0.6);
          osc.start(now);
          osc.stop(now + 0.65);
          break;
        case 'clock': // ticking
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1000, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.01);
          gain.gain.linearRampToValueAtTime(0, now + 0.05);
          osc.frequency.setValueAtTime(800, now + 0.5);
          gain.gain.setValueAtTime(0, now + 0.5);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.51);
          gain.gain.linearRampToValueAtTime(0, now + 0.55);
          osc.start(now);
          osc.stop(now + 0.6);
          break;
        case 'mic': // vocal scale
          osc.type = 'sine';
          osc.frequency.setValueAtTime(261.63, now); // C4
          osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.5); // C5
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.2);
          gain.gain.linearRampToValueAtTime(0, now + 0.6);
          osc.start(now);
          osc.stop(now + 0.6);
          break;
        case 'camera': // click
          osc.type = 'square';
          osc.frequency.setValueAtTime(800, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.3, now + 0.02);
          gain.gain.linearRampToValueAtTime(0, now + 0.05);
          osc.start(now);
          osc.stop(now + 0.06);
          break;
        case 'keyboard': // typing
          osc.type = 'square';
          [0, 0.1, 0.18, 0.28, 0.4].forEach(t => {
            osc.frequency.setValueAtTime(600 + Math.random() * 200, now + t);
            gain.gain.setValueAtTime(0, now + t);
            gain.gain.linearRampToValueAtTime(0.2, now + t + 0.02);
            gain.gain.linearRampToValueAtTime(0, now + t + 0.04);
          });
          osc.start(now);
          osc.stop(now + 0.5);
          break;
        case 'drum': // deep thud
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(150, now);
          osc.frequency.exponentialRampToValueAtTime(40, now + 0.3);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
          osc.start(now);
          osc.stop(now + 0.35);
          break;
        case 'hammer': // ping
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1500, now);
          osc.frequency.exponentialRampToValueAtTime(800, now + 0.2);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.4, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.25);
          break;
          
        default:
          speak(`This is a ${targetItem.name}`);
      }
    } catch (e) {
      console.error('AudioContext failed:', e);
      speak(`This is a ${targetItem.name}`); // Fallback to TTS
    }
  };

  const handleSelect = (selectedId) => {
    if (selectedId === targetItem.id) {
      playSound('success');
      speak('Correct! Good listening!');
      setScore(prev => prev + 1);

      if (level < maxLevels) {
        setTimeout(() => {
          setShowLevelComplete(true);
        }, 1000);
      } else {
        setTimeout(() => {
          const finalScore = score + 1;
          recordGame(`Sound Match: ${soundCategories[category].name}`, finalScore, maxLevels);
          addStars(finalScore);
          setShowReward(true);
        }, 1000);
      }
    } else {
      playSound('error');
      speak('Oops, try listening again.');
    }
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    saveLevel('sound', nextLevel);
    startRound();
  };

  const handleQuit = () => {
    saveLevel('sound', level);
    navigate('/');
  };

  const handleReset = () => {
    setLevel(1);
    saveLevel('sound', 1);
    setScore(0);
    startRound();
  };

  const handleFinish = () => {
    setShowReward(false);
    navigate('/');
  };

  if (!category) {
    return (
      <div style={styles.container}>
        <h1 style={{ ...styles.header, marginBottom: '2rem' }}>Choose a Category</h1>
        <div style={styles.optionsGrid}>
          {Object.entries(soundCategories).map(([key, cat]) => (
            <button 
              key={key} 
              className="card"
              style={{ ...styles.optionBtn, backgroundColor: 'var(--primary-color)' }}
              onClick={() => selectCategory(key)}
            >
              <span style={{ fontSize: '1.5rem', color: '#fff', fontWeight: 'bold' }}>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.headerArea}>
        <button onClick={handleQuit} style={styles.quitBtn} aria-label="Quit game">
          <X size={24} />
        </button>
        <h2 style={styles.header}>Level {level} of {maxLevels} ({soundCategories[category].name})</h2>
        <button onClick={handleReset} style={styles.quitBtn} aria-label="Reset progress">
          <RotateCcw size={24} />
        </button>
      </div>

      <ProgressBar current={level} max={maxLevels} />
      
      <div style={styles.soundArea}>
        <button 
          onClick={playTargetSound} 
          style={styles.playButton} 
          className="btn btn-primary"
          aria-label="Play sound again"
        >
          <PlayCircle size={64} />
          <span>Play Sound</span>
        </button>
      </div>

      <div style={styles.optionsGrid}>
        {options.map((opt, index) => (
          <button 
            key={index}
            style={{...styles.optionBtn, backgroundColor: opt.color}}
            onClick={() => handleSelect(opt.id)}
            className="card"
            aria-label={opt.name}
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
        title="Great Listening!"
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
    color: 'var(--text-main)',
    textAlign: 'center'
  },
  soundArea: {
    textAlign: 'center',
    marginBottom: '2rem'
  },
  playButton: {
    padding: '2rem 3rem',
    borderRadius: '100px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    fontSize: '1.5rem'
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

export default SoundMatchGame;
