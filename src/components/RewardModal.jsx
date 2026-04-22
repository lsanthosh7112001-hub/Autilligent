import React, { useEffect, useContext } from 'react';
import { Trophy } from 'lucide-react';
import { SettingsContext } from '../context/SettingsContext';

const RewardModal = ({ show, title, message, onContinue }) => {
  const { playSound, speak } = useContext(SettingsContext);

  useEffect(() => {
    if (show) {
      playSound('success');
      speak(`${title}. ${message}`);
    }
  }, [show, playSound, speak, title, message]);

  if (!show) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} className="card">
        <h2 style={styles.title}>{title}</h2>
        
        <div style={styles.iconContainer}>
          <Trophy className="icon-large" style={{ color: '#fbbf24', animation: `pop 0.5s forwards` }} />
        </div>
        
        <p style={styles.message}>{message}</p>
        
        <button className="btn btn-primary" onClick={onContinue} style={styles.btn}>
          Continue
        </button>
      </div>

      <style>
        {`
          @keyframes pop {
            0% { opacity: 0; transform: scale(0); }
            80% { opacity: 1; transform: scale(1.2); }
            100% { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
};

const styles = {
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
  },
  title: {
    fontSize: '2rem',
    color: 'var(--primary-color)',
  },
  iconContainer: {
    display: 'flex',
    justifyContent: 'center',
    margin: '1rem 0',
  },
  message: {
    fontSize: '1.25rem',
    color: 'var(--text-main)',
  },
  btn: {
    width: '100%',
    marginTop: '1rem'
  }
};

export default RewardModal;
