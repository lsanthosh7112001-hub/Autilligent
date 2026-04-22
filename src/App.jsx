import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import EmotionGame from './games/EmotionGame';
import MemoryGame from './games/MemoryGame';
import SoundMatchGame from './games/SoundMatchGame';
import SequenceBuilder from './games/SequenceBuilder';
import CategoryGame from './games/CategoryGame';
import PatternGame from './games/PatternGame';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Introduction from './pages/Introduction';
import { SettingsProvider } from './context/SettingsContext';
import { ProgressProvider } from './context/ProgressContext';
import { AuthProvider, AuthContext } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useContext(AuthContext);
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <ProgressProvider>
          <Router>
            <div className="app-container">
              <Header />
              <main className="main-content">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Introduction />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<SignUp />} />

                  {/* Protected Routes */}
                  <Route path="/games" element={
                    <ProtectedRoute><Home /></ProtectedRoute>
                  } />
                  <Route path="/dashboard" element={
                    <ProtectedRoute><Dashboard /></ProtectedRoute>
                  } />
                  <Route path="/game/emotion" element={
                    <ProtectedRoute><EmotionGame /></ProtectedRoute>
                  } />
                  <Route path="/game/memory" element={
                    <ProtectedRoute><MemoryGame /></ProtectedRoute>
                  } />
                  <Route path="/game/sound" element={
                    <ProtectedRoute><SoundMatchGame /></ProtectedRoute>
                  } />
                  <Route path="/game/sequence" element={
                    <ProtectedRoute><SequenceBuilder /></ProtectedRoute>
                  } />
                  <Route path="/game/category" element={
                    <ProtectedRoute><CategoryGame /></ProtectedRoute>
                  } />
                  <Route path="/game/pattern" element={
                    <ProtectedRoute><PatternGame /></ProtectedRoute>
                  } />
                </Routes>
              </main>
            </div>
          </Router>
        </ProgressProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}

export default App;
