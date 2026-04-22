import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SettingsContext } from '../context/SettingsContext';
import { AuthContext } from '../context/AuthContext';
import { User, Home, Volume2, VolumeX, Type, Eye, LogOut } from 'lucide-react';

const Header = () => {
  const { theme, toggleTheme, soundEnabled, toggleSound, ttsEnabled, toggleTts, playSound, speak } = useContext(SettingsContext);
  const { currentUser, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    playSound('click');
    speak('Logging out');
    logout();
    navigate('/login');
  };

  const handleInteract = (action) => {
    playSound('click');
    if (action === 'home') speak('Go to home page');
    else if (action === 'dashboard') speak('Go to dashboard');
  };

  if (location.pathname === '/login' || location.pathname === '/signup') {
    return (
      <header style={{...styles.header, justifyContent: 'center'}}>
        <h1 style={{color: 'var(--primary-color)', margin: 0}}>Autilligent</h1>
      </header>
    );
  }

  return (
    <header style={styles.header}>
      <div style={styles.left}>
        {location.pathname !== '/games' && (
          <Link to="/games" onClick={() => handleInteract('home')} style={styles.iconBtn} aria-label="Home">
            <Home className="icon" />
          </Link>
        )}
      </div>

      <div style={styles.center}>
        {location.pathname === '/games' && (
          <h1 style={{color: 'var(--primary-color)', margin: 0, fontSize: '1.75rem'}}>Autilligent</h1>
        )}
      </div>

      <div style={styles.right}>
        <button onClick={() => { toggleSound(); playSound('click'); speak(soundEnabled ? 'Sound off' : 'Sound on'); }} style={styles.iconBtn} aria-label="Toggle Sound">
          {soundEnabled ? <Volume2 className="icon" /> : <VolumeX className="icon" />}
        </button>
        <button onClick={() => { toggleTts(); playSound('click'); speak(ttsEnabled ? 'Voice off' : 'Voice on'); }} style={styles.iconBtn} aria-label="Toggle Voice Instructions">
          <Type className="icon" style={{ opacity: ttsEnabled ? 1 : 0.5 }} />
        </button>
        <button onClick={() => { toggleTheme(); playSound('click'); speak('Toggle theme'); }} style={styles.iconBtn} aria-label="Toggle High Contrast Theme">
          <Eye className="icon" />
        </button>
        <Link to="/dashboard" onClick={() => handleInteract('dashboard')} style={styles.iconBtn} aria-label="Dashboard">
          <User className="icon" />
        </Link>
        <button onClick={handleLogout} style={{...styles.iconBtn, color: '#ef4444'}} aria-label="Logout">
          <LogOut className="icon" />
        </button>
      </div>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: 'var(--card-bg)',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--shadow-sm)',
    marginBottom: '2rem'
  },
  left: { flex: 1, display: 'flex', gap: '0.5rem' },
  center: { flex: 1, display: 'flex', justifyContent: 'center' },
  right: { flex: 1, display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' },
  iconBtn: {
    background: 'none',
    color: 'var(--text-main)',
    padding: '0.5rem',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    transition: 'background-color 0.2s'
  }
};

export default Header;
