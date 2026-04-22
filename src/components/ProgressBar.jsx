import React from 'react';

const ProgressBar = ({ current, max }) => {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));
  
  return (
    <div style={styles.container} aria-label={`Progress: ${current} out of ${max}`} role="progressbar" aria-valuenow={current} aria-valuemin="0" aria-valuemax={max}>
      <div style={{ ...styles.filler, width: `${percentage}%` }} />
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    height: '12px',
    backgroundColor: '#e2e8f0',
    borderRadius: '10px',
    overflow: 'hidden',
    marginTop: '0.5rem',
    marginBottom: '1.5rem',
  },
  filler: {
    height: '100%',
    backgroundColor: 'var(--primary-color)',
    borderRadius: '10px',
    transition: 'width 0.5s ease-in-out',
  }
};

export default ProgressBar;
