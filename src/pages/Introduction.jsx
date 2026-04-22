import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SettingsContext } from '../context/SettingsContext';
import { Brain, Target, Star, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

const Introduction = () => {
  const navigate = useNavigate();
  const { playSound, speak } = useContext(SettingsContext);

  useEffect(() => {
    speak('Welcome to Autilligent. Discover how we empower neurodivergent minds.');
  }, [speak]);

  const handleExplore = () => {
    playSound('click');
    speak('Let\'s explore the games');
    navigate('/games');
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Welcome to Autilligent</h1>
        <p style={styles.subtitle}>Empowering Neurodivergent Minds Through Play</p>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <Brain style={{...styles.icon, color: 'var(--primary-color)'}} />
          <h2 style={styles.sectionTitle}>Understanding Autism</h2>
        </div>
        <div className="card" style={styles.card}>
          <p style={styles.text}>
            Autism Spectrum Disorder (ASD) is a developmental disability caused by differences in the brain. 
            People with ASD may behave, communicate, interact, and learn in ways that are different from most other people. 
            Every autistic individual has a unique set of strengths and challenges.
          </p>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <Target style={{...styles.icon, color: 'var(--warning-color)'}} />
          <h2 style={styles.sectionTitle}>Learning Challenges</h2>
        </div>
        <div className="card" style={styles.card}>
          <ul style={styles.list}>
            <li style={styles.listItem}><strong>Sensory Overload:</strong> Bright colors, loud noises, and cluttered interfaces can be overwhelming and distracting.</li>
            <li style={styles.listItem}><strong>Attention & Focus:</strong> Difficulty sustaining attention on traditional, non-interactive learning materials.</li>
            <li style={styles.listItem}><strong>Communication:</strong> Recognizing emotions and interpreting social cues can require explicit, structured practice.</li>
            <li style={styles.listItem}><strong>Executive Functioning:</strong> Tasks involving working memory, pattern recognition, and sequencing can be challenging without clear visual aids.</li>
          </ul>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <Star style={{...styles.icon, color: 'var(--secondary-color)'}} />
          <h2 style={styles.sectionTitle}>How Autilligent Helps</h2>
        </div>
        <div className="grid-cards" style={{ width: '100%', maxWidth: '1000px' }}>
          <div className="card" style={styles.featureCard}>
            <ShieldCheck size={40} style={{ color: 'var(--primary-color)', marginBottom: '1rem' }} />
            <h3 style={styles.featureTitle}>Distraction-Free</h3>
            <p style={styles.featureText}>Calm, pastel colors and clean layouts prevent sensory overload.</p>
          </div>
          <div className="card" style={styles.featureCard}>
            <Brain size={40} style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }} />
            <h3 style={styles.featureTitle}>Targeted Games</h3>
            <p style={styles.featureText}>Activities designed to improve memory, sequencing, and emotion recognition.</p>
          </div>
          <div className="card" style={styles.featureCard}>
            <Heart size={40} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
            <h3 style={styles.featureTitle}>Positive Reinforcement</h3>
            <p style={styles.featureText}>Encouraging feedback and structured progression build confidence.</p>
          </div>
        </div>
      </div>

      <button onClick={handleExplore} className="btn btn-primary" style={styles.exploreBtn}>
        Explore Games <ArrowRight size={24} />
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '3rem',
    padding: '1rem 0 3rem 0',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '3rem',
    color: 'var(--primary-color)',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.5rem',
    color: 'var(--text-muted)',
    fontWeight: '600',
  },
  section: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  icon: {
    width: '36px',
    height: '36px',
  },
  sectionTitle: {
    fontSize: '2rem',
    color: 'var(--text-main)',
  },
  card: {
    padding: '2rem',
    lineHeight: '1.8',
  },
  text: {
    fontSize: '1.1rem',
    color: 'var(--text-main)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    paddingLeft: '2rem',
  },
  listItem: {
    fontSize: '1.1rem',
    color: 'var(--text-main)',
  },
  featureCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '2rem',
  },
  featureTitle: {
    fontSize: '1.3rem',
    marginBottom: '0.5rem',
    color: 'var(--text-main)',
  },
  featureText: {
    color: 'var(--text-muted)',
    lineHeight: '1.5',
  },
  exploreBtn: {
    marginTop: '2rem',
    padding: '1.25rem 3rem',
    fontSize: '1.5rem',
    borderRadius: '50px',
    boxShadow: 'var(--shadow-md)',
  }
};

export default Introduction;
