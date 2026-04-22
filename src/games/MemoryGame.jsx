import React, { useState, useEffect, useContext } from 'react';
import { SettingsContext } from '../context/SettingsContext';
import { ProgressContext } from '../context/ProgressContext';
import RewardModal from '../components/RewardModal';
import LevelCompleteModal from '../components/LevelCompleteModal';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, Star, Circle, Square, Triangle, Hexagon, 
  Sun, Moon, Cloud, Zap, Umbrella, Music, 
  Camera, Gift, Key, Anchor, Bell, Crown, 
  Diamond, Shield, X, RotateCcw
} from 'lucide-react';

const allIcons = [
  { id: 1, icon: Heart, color: '#f43f5e' },
  { id: 2, icon: Star, color: '#eab308' },
  { id: 3, icon: Circle, color: '#3b82f6' },
  { id: 4, icon: Square, color: '#22c55e' },
  { id: 5, icon: Triangle, color: '#a855f7' },
  { id: 6, icon: Hexagon, color: '#f97316' },
  { id: 7, icon: Sun, color: '#facc15' },
  { id: 8, icon: Moon, color: '#60a5fa' },
  { id: 9, icon: Cloud, color: '#94a3b8' },
  { id: 10, icon: Zap, color: '#fbbf24' },
  { id: 11, icon: Umbrella, color: '#ec4899' },
  { id: 12, icon: Music, color: '#8b5cf6' },
  { id: 13, icon: Camera, color: '#475569' },
  { id: 14, icon: Gift, color: '#ef4444' },
  { id: 15, icon: Key, color: '#eab308' },
  { id: 16, icon: Anchor, color: '#0ea5e9' },
  { id: 17, icon: Bell, color: '#f59e0b' },
  { id: 18, icon: Crown, color: '#fb923c' },
  { id: 19, icon: Diamond, color: '#06b6d4' },
  { id: 20, icon: Shield, color: '#64748b' }
];

const maxLevels = 50;

const MemoryGame = () => {
  const { playSound, speak } = useContext(SettingsContext);
  const { addStars, recordGame, gameLevels, saveLevel } = useContext(ProgressContext);
  const navigate = useNavigate();

  const [level, setLevel] = useState(gameLevels.memory || 1);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);
  const [totalMoves, setTotalMoves] = useState(0); // Across all levels
  const [showReward, setShowReward] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);

  // Initialize Game on level change
  useEffect(() => {
    if (level === 1) {
      speak('Find the matching pairs. Level 1.');
    } else {
      speak(`Level ${level}. The difficulty has increased!`);
    }
    setupLevel(level);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const setupLevel = (currentLevel) => {
    // Difficulty scaling: Starts at 2 pairs, adds 1 pair every 2 levels. Max 12 pairs.
    // L1: 2, L2: 3, L3: 3, L4: 4, L5: 4...
    // Actually, let's just make it simpler: pairs = Math.min(2 + Math.floor(currentLevel / 2), 16)
    // L1: 2 pairs (4 cards)
    // L20: 12 pairs (24 cards)
    const pairsCount = Math.min(2 + Math.floor((currentLevel - 1) / 2), allIcons.length);
    
    // Select subset of icons for this level
    const subset = [...allIcons].sort(() => Math.random() - 0.5).slice(0, pairsCount);
    
    const shuffledCards = [...subset, ...subset]
      .sort(() => Math.random() - 0.5)
      .map(item => ({ ...item, uniqueId: Math.random() }));
    
    setCards(shuffledCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const handleCardClick = (index) => {
    if (disabled || flipped.includes(index) || matched.includes(index)) return;

    playSound('click');
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setDisabled(true);
      setMoves(m => m + 1);
      setTotalMoves(m => m + 1);
      
      const match = cards[newFlipped[0]].id === cards[newFlipped[1]].id;
      
      if (match) {
        playSound('success');
        setMatched(prev => [...prev, newFlipped[0], newFlipped[1]]);
        setFlipped([]);
        setDisabled(false);
        
        if (matched.length + 2 === cards.length) {
          // Level complete
          setTimeout(() => {
            playSound('success');
            if (level < maxLevels) {
              setShowLevelComplete(true);
            } else {
              speak('You finished all 50 levels! Amazing memory!');
              const score = Math.max(1, 100 - totalMoves); // simple score calculation
              recordGame('Memory Game', score, 100);
              addStars(score);
              setShowReward(true);
            }
          }, 1000);
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const nextLevel = () => {
    setShowLevelComplete(false);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    saveLevel('memory', nextLevel);
  };

  const handleQuit = () => {
    saveLevel('memory', level);
    navigate('/');
  };

  const handleReset = () => {
    setLevel(1);
    saveLevel('memory', 1);
    setTotalMoves(0);
    setMoves(0);
    setupLevel(1);
  };

  const handleFinish = () => {
    setShowReward(false);
    navigate('/');
  };

  // Determine grid columns based on number of cards
  const gridColumns = cards.length <= 4 ? 2 : cards.length <= 12 ? 4 : cards.length <= 20 ? 5 : cards.length <= 30 ? 6 : 8;
  const cardSize = cards.length > 30 ? '45px' : cards.length > 16 ? '60px' : '80px';
  const iconSize = cards.length > 30 ? 24 : cards.length > 16 ? 30 : 40;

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
      
      <div style={{...styles.grid, gridTemplateColumns: `repeat(${gridColumns}, 1fr)`}}>
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          const Icon = card.icon;
          
          return (
            <div 
              key={card.uniqueId} 
              style={{...styles.cardWrapper, width: cardSize}}
              onClick={() => handleCardClick(index)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => { if(e.key==='Enter') handleCardClick(index); }}
              aria-label={isFlipped ? "Card revealed" : "Card hidden"}
            >
              <div style={{...styles.cardInner, transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)'}}>
                {/* Back of card (Hidden) */}
                <div style={{...styles.cardFace, ...styles.cardBack}} className="card">
                  <Star color="#cbd5e1" size={iconSize} />
                </div>
                {/* Front of card (Revealed) */}
                <div style={{...styles.cardFace, ...styles.cardFront}} className="card">
                  <Icon color={card.color} size={iconSize} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <LevelCompleteModal 
        show={showLevelComplete} 
        level={level} 
        onNext={nextLevel} 
        onQuit={handleQuit} 
      />

      {/* Final Game Complete Modal */}
      <RewardModal 
        show={showReward}
        title="Memory Champion!"
        message={`You completed all 50 levels in ${totalMoves} total moves!`}
        starsEarned={Math.max(10, 100 - totalMoves)}
        onContinue={handleFinish}
      />
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '800px',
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
    padding: '0 2rem'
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
    color: 'var(--primary-color)',
    fontSize: '1.5rem'
  },
  movesText: {
    color: 'var(--text-muted)',
    fontSize: '1.25rem',
    fontWeight: 'bold'
  },
  grid: {
    display: 'grid',
    gap: '1rem',
    width: 'auto',
    justifyContent: 'center',
    padding: '1rem'
  },
  cardWrapper: {
    aspectRatio: '1',
    perspective: '1000px',
    cursor: 'pointer'
  },
  cardInner: {
    position: 'relative',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    transition: 'transform 0.6s',
    transformStyle: 'preserve-3d'
  },
  cardFace: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12px',
    padding: 0
  },
  cardBack: {
    backgroundColor: '#f8fafc',
    border: '4px solid #e2e8f0'
  },
  cardFront: {
    backgroundColor: 'var(--card-bg)',
    transform: 'rotateY(180deg)',
    border: '4px solid var(--primary-color)'
  },
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    width: '90%',
    maxWidth: '400px',
    textAlign: 'center',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.5rem',
  }
};

export default MemoryGame;
