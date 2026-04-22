import React, { useState, useContext, useEffect } from 'react';
import { SettingsContext } from '../context/SettingsContext';
import { ProgressContext } from '../context/ProgressContext';
import RewardModal from '../components/RewardModal';
import LevelCompleteModal from '../components/LevelCompleteModal';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { 
  X, RotateCcw,
  Dog, Cat, Bird, Bug,
  Car, Bus, Truck, Bike,
  Apple, Carrot, Pizza, Coffee,
  Shirt, Glasses, Watch, Umbrella
} from 'lucide-react';

const categories = {
  animals: {
    name: 'Animals',
    color: '#fb923c',
    items: [
      { id: 'dog', name: 'Dog', icon: Dog },
      { id: 'cat', name: 'Cat', icon: Cat },
      { id: 'bird', name: 'Bird', icon: Bird },
      { id: 'bug', name: 'Bug', icon: Bug }
    ]
  },
  vehicles: {
    name: 'Vehicles',
    color: '#38bdf8',
    items: [
      { id: 'car', name: 'Car', icon: Car },
      { id: 'bus', name: 'Bus', icon: Bus },
      { id: 'truck', name: 'Truck', icon: Truck },
      { id: 'bike', name: 'Bike', icon: Bike }
    ]
  },
  food: {
    name: 'Food',
    color: '#4ade80',
    items: [
      { id: 'apple', name: 'Apple', icon: Apple },
      { id: 'carrot', name: 'Carrot', icon: Carrot },
      { id: 'pizza', name: 'Pizza', icon: Pizza },
      { id: 'coffee', name: 'Coffee', icon: Coffee }
    ]
  },
  clothes: {
    name: 'Clothes',
    color: '#a78bfa',
    items: [
      { id: 'shirt', name: 'Shirt', icon: Shirt },
      { id: 'glasses', name: 'Glasses', icon: Glasses },
      { id: 'watch', name: 'Watch', icon: Watch },
      { id: 'umbrella', name: 'Umbrella', icon: Umbrella }
    ]
  }
};

const CategoryGame = () => {
  const { playSound, speak } = useContext(SettingsContext);
  const { gameLevels, saveLevel, recordGame } = useContext(ProgressContext);
  const navigate = useNavigate();

  const maxLevels = 50;
  const initialLevel = gameLevels['category'] || 1;

  const [level, setLevel] = useState(initialLevel);
  const [score, setScore] = useState(0);
  const [targetItem, setTargetItem] = useState(null);
  const [targetCategory, setTargetCategory] = useState('');
  const [activeCategories, setActiveCategories] = useState([]);
  
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    startLevel();
  }, [level]);

  const startLevel = () => {
    // Determine number of categories based on level (2, 3, or 4)
    let numCats = 2;
    if (level > 15) numCats = 3;
    if (level > 30) numCats = 4;

    const allCatKeys = Object.keys(categories);
    const shuffledKeys = [...allCatKeys].sort(() => Math.random() - 0.5).slice(0, numCats);
    
    // Pick one of the active categories as the target
    const targetCatKey = shuffledKeys[Math.floor(Math.random() * shuffledKeys.length)];
    const targetCat = categories[targetCatKey];
    
    // Pick a random item from that category
    const item = targetCat.items[Math.floor(Math.random() * targetCat.items.length)];

    setActiveCategories(shuffledKeys);
    setTargetCategory(targetCatKey);
    setTargetItem(item);

    speak(`Where does the ${item.name} belong?`);
  };

  const handleSelect = (selectedCatKey) => {
    if (selectedCatKey === targetCategory) {
      playSound('success');
      speak(`Correct! The ${targetItem.name} goes in ${categories[targetCategory].name}.`);
      setScore(prev => prev + 1);

      if (level < maxLevels) {
        setTimeout(() => {
          setShowLevelComplete(true);
        }, 1000);
      } else {
        setTimeout(() => {
          const finalScore = score + 1;
          recordGame('Category Game', finalScore, maxLevels);
          setShowReward(true);
        }, 1000);
      }
    } else {
      playSound('error');
      speak(`Oops, not there. Try again!`);
    }
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    saveLevel('category', nextLevel);
  };

  const handleReset = () => {
    setLevel(1);
    saveLevel('category', 1);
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

  if (!targetItem) return null;

  const TargetIcon = targetItem.icon;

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
      
      <div style={styles.targetArea}>
        <p style={styles.prompt}>Where does this belong?</p>
        <div style={styles.targetBox}>
          <TargetIcon size={80} style={{ color: 'var(--text-main)' }} />
          <p style={styles.targetName}>{targetItem.name}</p>
        </div>
      </div>

      <div style={styles.categoryGrid}>
        {activeCategories.map(catKey => {
          const cat = categories[catKey];
          return (
            <button
              key={catKey}
              style={{ ...styles.categoryBtn, borderColor: cat.color }}
              onClick={() => handleSelect(catKey)}
              aria-label={cat.name}
            >
              <div style={{ ...styles.colorIndicator, backgroundColor: cat.color }} />
              <span style={styles.categoryName}>{cat.name}</span>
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
        title="Amazing Job!"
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
  targetArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    margin: '2rem 0',
  },
  prompt: {
    fontSize: '1.5rem',
    color: 'var(--text-main)',
    fontWeight: 'bold',
  },
  targetBox: {
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    border: '4px solid #e2e8f0'
  },
  targetName: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--text-main)',
    margin: 0
  },
  categoryGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1.5rem',
    marginTop: '2rem',
  },
  categoryBtn: {
    padding: '1.5rem 2rem',
    borderRadius: '16px',
    borderWidth: '4px',
    borderStyle: 'solid',
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    cursor: 'pointer',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--text-main)',
    transition: 'transform 0.2s',
  },
  colorIndicator: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
  },
  categoryName: {
    margin: 0
  }
};

export default CategoryGame;
