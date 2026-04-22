import React, { useContext, useState } from 'react';
import { ProgressContext } from '../context/ProgressContext';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { history, gameLevels } = useContext(ProgressContext);
  const { currentUser } = useContext(AuthContext);

  // Simple stats
  const totalGames = history.length;
  const avgScore = totalGames > 0
    ? (history.reduce((acc, curr) => acc + (curr.score / curr.maxScore), 0) / totalGames * 100).toFixed(0)
    : 0;

  return (
    <div style={styles.container}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-color)', margin: 0 }}>Autilligent</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Parent & Teacher Dashboard</p>
      </div>

      {currentUser && (
        <div className="card" style={styles.profileCard}>
          <h2>Parent Profile</h2>
          <div style={styles.profileInfo}>
            <p><strong>Name:</strong> {currentUser.name}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
          </div>
        </div>
      )}

      <div style={styles.statsRow}>
        <div className="card" style={styles.statCard}>
          <h3>Games Played</h3>
          <p style={{ ...styles.statValue, color: 'var(--primary-color)' }}>{totalGames}</p>
        </div>
        <div className="card" style={styles.statCard}>
          <h3>Average Accuracy</h3>
          <p style={{ ...styles.statValue, color: 'var(--secondary-color)' }}>{avgScore}%</p>
        </div>
      </div>

      <div className="card" style={styles.progressCard}>
        <h2>Game Progress</h2>
        <div style={styles.progressGrid}>
          <div style={styles.progressItem}>
            <strong>Emotion Game</strong>
            <span>Level {gameLevels.emotion || 1} / 50</span>
          </div>
          <div style={styles.progressItem}>
            <strong>Memory Game</strong>
            <span>Level {gameLevels.memory || 1} / 50</span>
          </div>
          <div style={styles.progressItem}>
            <strong>Sound Match</strong>
            <span>Level {gameLevels.sound || 1} / 50</span>
          </div>
          <div style={styles.progressItem}>
            <strong>Sequence Builder</strong>
            <span>Level {gameLevels.sequence || 1} / 50</span>
          </div>
          <div style={styles.progressItem}>
            <strong>Category Sort</strong>
            <span>Level {gameLevels.category || 1} / 50</span>
          </div>
          <div style={styles.progressItem}>
            <strong>Pattern Memory</strong>
            <span>Level {gameLevels.pattern || 1} / 50</span>
          </div>
        </div>
      </div>

      <div className="card" style={styles.historyCard}>
        <h2>Recent Activity</h2>
        {history.length === 0 ? (
          <p style={styles.noData}>No games played yet. Let's play!</p>
        ) : (
          <ul style={styles.historyList}>
            {history.map(record => (
              <li key={record.id} style={styles.historyItem}>
                <div>
                  <strong>{record.gameName}</strong>
                  <div style={styles.date}>{new Date(record.date).toLocaleString()}</div>
                </div>
                <div style={styles.score}>
                  Score: {record.score} / {record.maxScore}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  },
  title: {
    fontSize: '2rem',
    color: 'var(--text-main)',
    textAlign: 'center'
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem'
  },
  statCard: {
    textAlign: 'center',
    padding: '2rem 1rem'
  },
  statValue: {
    fontSize: '3rem',
    fontWeight: '800',
    marginTop: '0.5rem'
  },
  profileCard: {
    padding: '2rem',
    backgroundColor: '#f8fafc',
    borderLeft: '5px solid var(--primary-color)'
  },
  profileInfo: {
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: '1.2rem'
  },
  progressCard: {
    padding: '2rem'
  },
  progressGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginTop: '1rem'
  },
  progressItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    padding: '1rem',
    backgroundColor: '#f1f5f9',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    textAlign: 'center',
    fontSize: '1.2rem'
  },
  historyCard: {
    padding: '2rem'
  },
  noData: {
    marginTop: '1rem',
    color: 'var(--text-muted)'
  },
  historyList: {
    listStyle: 'none',
    marginTop: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  historyItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '1rem',
    borderBottom: '1px solid var(--border-color)'
  },
  date: {
    fontSize: '0.875rem',
    color: 'var(--text-muted)',
    marginTop: '0.25rem'
  },
  score: {
    fontWeight: '700',
    fontSize: '1.25rem',
    color: 'var(--primary-color)'
  }
};

export default Dashboard;
