import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SettingsContext } from '../context/SettingsContext';
import { Smile, LayoutGrid, Music, ListOrdered, Boxes, BrainCircuit } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { playSound, speak } = useContext(SettingsContext);

  useEffect(() => {
    speak('Welcome! Choose a game to play.');
  }, [speak]);

  const games = [
    { id: 'emotion', name: 'Emotion Game', icon: Smile, path: '/game/emotion', color: 'var(--primary-color)' },
    { id: 'memory', name: 'Memory Game', icon: LayoutGrid, path: '/game/memory', color: 'var(--secondary-color)' },
    { id: 'sound', name: 'Sound Match', icon: Music, path: '/game/sound', color: 'var(--accent-color)' },
    { id: 'sequence', name: 'Sequence Builder', icon: ListOrdered, path: '/game/sequence', color: 'var(--warning-color)' },
    { id: 'category', name: 'Category Sort', icon: Boxes, path: '/game/category', color: '#10b981' },
    { id: 'pattern', name: 'Pattern Memory', icon: BrainCircuit, path: '/game/pattern', color: '#8b5cf6' },
  ];

  const handleGameSelect = (game) => {
    if (game.disabled) {
      playSound('click');
      speak(`${game.name} is coming soon!`);
      return;
    }
    playSound('click');
    speak(`Let's play ${game.name}`);
    navigate(game.path);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Choose a Game</h1>
      
      <div className="grid-cards">
        {games.map(game => (
          <div 
            key={game.id} 
            className="card" 
            style={{ 
              ...styles.gameCard, 
              opacity: game.disabled ? 0.6 : 1,
              cursor: game.disabled ? 'not-allowed' : 'pointer',
              borderTop: `8px solid ${game.color}`
            }}
            onClick={() => handleGameSelect(game)}
            tabIndex={0}
            onKeyPress={(e) => { if (e.key === 'Enter') handleGameSelect(game); }}
            aria-label={game.disabled ? `${game.name}, coming soon` : `Play ${game.name}`}
          >
            <div style={{ ...styles.iconWrapper, backgroundColor: game.color }}>
              <game.icon className="icon-large" style={{ color: '#fff' }} />
            </div>
            <h2 style={styles.gameName}>{game.name}</h2>
            {game.disabled && <span style={styles.comingSoon}>Coming Soon</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2rem'
  },
  title: {
    fontSize: '2.5rem',
    color: 'var(--text-main)',
    textAlign: 'center'
  },
  gameCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1.5rem',
    padding: '3rem 2rem',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  },
  iconWrapper: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-md)'
  },
  gameName: {
    fontSize: '1.5rem',
    color: 'var(--text-main)',
    textAlign: 'center'
  },
  comingSoon: {
    fontSize: '1rem',
    color: 'var(--text-muted)',
    backgroundColor: '#f1f5f9',
    padding: '0.25rem 0.5rem',
    borderRadius: '12px'
  }
};

export default Home;
