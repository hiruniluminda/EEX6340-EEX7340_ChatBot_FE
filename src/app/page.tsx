'use client';

import React, { useState, useEffect } from 'react';
import { User, AuthResponse } from './types';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { Chatbot } from './components/Chatbot';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuth = (data: AuthResponse) => {
    setToken(data.access_token);
    const userData: User = {
      user_id: data.user_id,
      email: data.email,
      username: data.username,
      full_name: data.full_name
    };
    setUser(userData);
    setIsAuthenticated(true);
    
    localStorage.setItem('token', data.access_token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  if (!isAuthenticated) {
    return showRegister ? (
      <RegisterForm onRegister={handleAuth} onToggle={() => setShowRegister(false)} />
    ) : (
      <LoginForm onLogin={handleAuth} onToggle={() => setShowRegister(true)} />
    );
  }

  return <Chatbot user={user!} token={token!} onLogout={handleLogout} />;
}