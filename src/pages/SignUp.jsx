import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { SettingsContext } from '../context/SettingsContext';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { signup } = useContext(AuthContext);
  const { playSound, speak } = useContext(SettingsContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    playSound('click');
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.mobile || !formData.password) {
      setError('All fields are required.');
      speak('Please fill in all fields.');
      return;
    }

    const result = signup(formData.name, formData.email, formData.mobile, formData.password);
    
    if (result.success) {
      setSuccess(result.message);
      setError('');
      speak('Registration successful. You can now log in.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      setError(result.message);
      speak(result.message);
    }
  };

  return (
    <div style={styles.container}>
      <div className="card" style={styles.formCard}>
        <h1 style={styles.title}>Parent Registration</h1>
        <p style={styles.subtitle}>Create an account to track progress</p>
        
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="name">Parent Name</label>
            <input 
              style={styles.input} 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Enter your name"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="email">Email Address</label>
            <input 
              style={styles.input} 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="Enter your email"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="mobile">Mobile Number</label>
            <input 
              style={styles.input} 
              type="tel" 
              id="mobile" 
              name="mobile" 
              value={formData.mobile} 
              onChange={handleChange} 
              placeholder="Enter your mobile number"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="password">Password</label>
            <input 
              style={styles.input} 
              type="password" 
              id="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              placeholder="Create a password"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
            Create Account
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Log in here</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh',
    width: '100%',
  },
  formCard: {
    width: '100%',
    maxWidth: '450px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  title: {
    fontSize: '2rem',
    color: 'var(--primary-color)',
    textAlign: 'center',
    marginBottom: '0.5rem',
  },
  subtitle: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    marginBottom: '1rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontWeight: 'bold',
    color: 'var(--text-main)',
  },
  input: {
    padding: '0.75rem',
    borderRadius: '8px',
    border: '2px solid var(--border-color)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  submitBtn: {
    marginTop: '1rem',
    padding: '1rem',
    fontSize: '1.1rem',
  },
  error: {
    color: 'white',
    backgroundColor: '#ef4444',
    padding: '0.75rem',
    borderRadius: '8px',
    textAlign: 'center',
  },
  success: {
    color: 'white',
    backgroundColor: '#10b981',
    padding: '0.75rem',
    borderRadius: '8px',
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    marginTop: '1.5rem',
    color: 'var(--text-muted)',
  },
  link: {
    color: 'var(--primary-color)',
    fontWeight: 'bold',
    textDecoration: 'none',
  }
};

export default SignUp;
