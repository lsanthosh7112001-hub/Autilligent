import React, { useState, useEffect, useContext } from 'react';
import { SettingsContext } from '../context/SettingsContext';
import { ProgressContext } from '../context/ProgressContext';
import RewardModal from '../components/RewardModal';
import LevelCompleteModal from '../components/LevelCompleteModal';
import ProgressBar from '../components/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { Sun, Coffee, Shirt, School, Moon, CheckCircle, Droplets, Hand, Wind, Backpack, Bus, BookOpen, Pencil, X, RotateCcw } from 'lucide-react';

const sequences = [
  {
    title: 'Morning Routine',
    steps: [
      { id: 1, text: 'Wake up', icon: Sun },
      { id: 2, text: 'Brush teeth', icon: Coffee }, // Reusing coffee as a morning activity for simplicity
      { id: 3, text: 'Get dressed', icon: Shirt },
      { id: 4, text: 'Go to school', icon: School }
    ]
  },
  {
    title: 'Bedtime Routine',
    steps: [
      { id: 1, text: 'Have dinner', icon: Coffee },
      { id: 2, text: 'Take a bath', icon: Sun },
      { id: 3, text: 'Put on pajamas', icon: Shirt },
      { id: 4, text: 'Go to sleep', icon: Moon }
    ]
  },
  {
    title: 'Hand Washing Routine',
    steps: [
      { id: 1, text: 'Turn on water', icon: Droplets },
      { id: 2, text: 'Get some soap', icon: Hand },
      { id: 3, text: 'Scrub hands', icon: Sun }, // Reusing Sun as 'bubbles/scrubbing'
      { id: 4, text: 'Dry hands', icon: Wind }
    ]
  },
  {
    title: 'School Routine',
    steps: [
      { id: 1, text: 'Pack bag', icon: Backpack },
      { id: 2, text: 'Take the bus', icon: Bus },
      { id: 3, text: 'Read a book', icon: BookOpen },
      { id: 4, text: 'Write notes', icon: Pencil }
    ]
  }
];

const SequenceBuilder = () => {
  const { playSound, speak } = useContext(SettingsContext);
  const { addStars, recordGame, gameLevels, saveLevel } = useContext(ProgressContext);
  const navigate = useNavigate();

  const [currentSequence, setCurrentSequence] = useState(sequences[0]);
  const [shuffledSteps, setShuffledSteps] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [level, setLevel] = useState(gameLevels.sequence || 1);
  const [showReward, setShowReward] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const maxLevels = 50;

  useEffect(() => {
    startLevel(level);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const startLevel = (currentLevel) => {
    if (currentLevel > maxLevels) {
      // Game over
      const finalScore = maxLevels;
      recordGame('Sequence Builder', finalScore, maxLevels);
      addStars(finalScore * 2); // Double stars for sequence builder
      setShowReward(true);
      return;
    }

    // Pick a random sequence
    const seq = sequences[Math.floor(Math.random() * sequences.length)];
    setCurrentSequence(seq);
    setUserSequence([]);
    
    // Shuffle steps
    setShuffledSteps([...seq.steps].sort(() => 0.5 - Math.random()));
    speak(`Let's put the ${seq.title} in the right order.`);
  };

  const handleSelectStep = (step) => {
    if (userSequence.find(s => s.id === step.id)) return; // Already selected

    const nextExpectedId = userSequence.length + 1;
    
    if (step.id === nextExpectedId) {
      playSound('click');
      speak(step.text);
      const newSequence = [...userSequence, step];
      setUserSequence(newSequence);

      if (newSequence.length === currentSequence.steps.length) {
        playSound('success');
        speak(`Great job completing the ${currentSequence.title}!`);
        setTimeout(() => {
          setShowLevelComplete(true);
        }, 1500);
      }
    } else {
      playSound('click');
      speak(`Oops, ${step.text} is not the next step. Try again.`);
    }
  };

  const handleNextLevel = () => {
    setShowLevelComplete(false);
    const nextLevel = level + 1;
    setLevel(nextLevel);
    saveLevel('sequence', nextLevel);
  };

  const handleQuit = () => {
    saveLevel('sequence', level);
    navigate('/');
  };

  const handleReset = () => {
    setLevel(1);
    saveLevel('sequence', 1);
    startLevel(1);
  };

  const handleUndo = () => {
    if (userSequence.length > 0) {
      const newSeq = [...userSequence];
      newSeq.pop();
      setUserSequence(newSeq);
    }
  };

  const handleFinish = () => {
    setShowReward(false);
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerArea}>
        <button onClick={handleQuit} style={styles.quitBtn} aria-label="Quit game">
          <X size={24} />
        </button>
        <h2 style={styles.header}>Level {level} of {maxLevels}: {currentSequence.title}</h2>
        <button onClick={handleReset} style={styles.quitBtn} aria-label="Reset progress">
          <RotateCcw size={24} />
        </button>
      </div>

      <ProgressBar current={level} max={maxLevels} />
      
      {/* Target Area (Empty slots) */}
      <div style={styles.targetArea}>
        {currentSequence.steps.map((_, index) => {
          const placedStep = userSequence[index];
          return (
            <div key={index} style={styles.slot}>
              {placedStep ? (
                <div style={styles.placedItem} className="card">
                  <placedStep.icon size={32} color="var(--primary-color)" />
                  <span style={styles.stepText}>{placedStep.text}</span>
                  <CheckCircle style={styles.checkIcon} color="#22c55e" size={24} />
                </div>
              ) : (
                <div style={styles.emptySlot}>
                  <span style={styles.slotNumber}>{index + 1}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Options Area */}
      <div style={styles.optionsArea}>
        <p style={styles.instruction}>Click the next step:</p>
        <div style={styles.optionsGrid}>
          {shuffledSteps.map(step => {
            const isSelected = userSequence.some(s => s.id === step.id);
            return (
              <button 
                key={step.id}
                style={{
                  ...styles.optionBtn,
                  opacity: isSelected ? 0.3 : 1,
                  cursor: isSelected ? 'default' : 'pointer',
                  backgroundColor: 'var(--secondary-color)'
                }}
                className="btn"
                onClick={() => handleSelectStep(step)}
                disabled={isSelected}
              >
                <step.icon size={24} color="#000" />
                <span>{step.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {userSequence.length > 0 && userSequence.length < currentSequence.steps.length && (
        <button onClick={handleUndo} style={styles.undoBtn} className="btn">
          Undo Last Step
        </button>
      )}

      <LevelCompleteModal 
        show={showLevelComplete} 
        level={level} 
        onNext={handleNextLevel} 
        onQuit={handleQuit} 
      />

      <RewardModal 
        show={showReward}
        title="Sequence Master!"
        message={`You completed all ${maxLevels} levels.`}
        starsEarned={maxLevels * 2}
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
    fontSize: '2rem',
    color: 'var(--text-main)',
    textAlign: 'center'
  },
  targetArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '100%',
    maxWidth: '500px',
    backgroundColor: '#f8fafc',
    padding: '2rem',
    borderRadius: 'var(--border-radius)',
    border: '2px dashed var(--border-color)'
  },
  slot: {
    height: '80px'
  },
  emptySlot: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-color)',
    borderRadius: '12px',
    border: '2px solid var(--border-color)'
  },
  slotNumber: {
    fontSize: '1.5rem',
    color: 'var(--text-muted)',
    fontWeight: '800'
  },
  placedItem: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '0 1rem',
    gap: '1rem',
    backgroundColor: 'var(--card-bg)',
    animation: 'pop 0.3s ease-out'
  },
  stepText: {
    flex: 1,
    fontSize: '1.25rem',
    fontWeight: '700'
  },
  checkIcon: {
    marginLeft: 'auto'
  },
  optionsArea: {
    textAlign: 'center',
    width: '100%'
  },
  instruction: {
    fontSize: '1.25rem',
    marginBottom: '1rem',
    color: 'var(--text-main)'
  },
  optionsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    justifyContent: 'center'
  },
  optionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '1rem 1.5rem',
    borderRadius: '12px'
  },
  undoBtn: {
    backgroundColor: '#cbd5e1',
    color: '#334155'
  }
};

export default SequenceBuilder;
