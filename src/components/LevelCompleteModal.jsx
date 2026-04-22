import React, { useEffect, useContext } from 'react';
import { CheckCircle } from 'lucide-react';
import { SettingsContext } from '../context/SettingsContext';

const LevelCompleteModal = ({ show, level, onNext, onQuit }) => {
  const { playSound, speak } = useContext(SettingsContext);

  useEffect(() => {
    if (show) {
      playSound('success');
      speak(`Level ${level} Complete! Great job!`);
    }
  }, [show, level, playSound, speak]);

  if (!show) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} className="card">
        <h2 style={styles.title}>Level {level} Complete!</h2>
        
        <div style={styles.iconContainer}>
          <CheckCircle className="icon-large" style={{ color: 'var(--success-color, #10b981)', animation: 'pop 0.5s forwards' }} />
        </div>
        
        <p style={styles.message}>Ready for the next one?</p>
        
        <div style={styles.buttonGroup}>
          <button className="btn btn-primary" onClick={onNext} style={styles.btn}>
            Next Level
          </button>
          <button className="btn btn-secondary" onClick={onQuit} style={styles.btnQuit}>
            Quit to Menu
          </button>
        </div>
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
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '100%'
  },
  btn: {
    width: '100%',
  },
  btnQuit: {
    width: '100%',
    backgroundColor: '#cbd5e1',
    color: '#334155'
  }
};

export default LevelCompleteModal;
