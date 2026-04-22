import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('asd_app_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('asd_app_users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('asd_app_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('asd_app_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('asd_app_users', JSON.stringify(users));
  }, [users]);

  const signup = (name, email, mobile, password) => {
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered.' };
    }
    const newUser = { id: Date.now().toString(), name, email, mobile, password };
    setUsers(prev => [...prev, newUser]);
    return { success: true, message: 'Registration successful. Please log in.' };
  };

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      // Create a session object without the password
      const sessionUser = { id: user.id, name: user.name, email: user.email };
      setCurrentUser(sessionUser);
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password.' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
