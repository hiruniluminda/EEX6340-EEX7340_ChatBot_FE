import { AuthResponse, ChatSession, Stats } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  async signup(email: string, username: string, password: string, fullName: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, username, password, full_name: fullName })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Signup failed');
    }
    return response.json();
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }
    return response.json();
  },

  async chat(message: string, token: string, sessionId?: number): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/chat/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ message, session_id: sessionId })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Chat failed');
    }
    return response.json();
  },

  async getSessions(token: string): Promise<{ sessions: ChatSession[] }> {
    const response = await fetch(`${API_BASE_URL}/chat/chats?limit=50`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch sessions');
    return response.json();
  },

  async createSession(token: string, sessionName?: string): Promise<{ session_id: number }> {
    const response = await fetch(`${API_BASE_URL}/chat/chats`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ session_name: sessionName })
    });
    if (!response.ok) throw new Error('Failed to create session');
    return response.json();
  },

  async getStats(token: string): Promise<Stats> {
    const response = await fetch(`${API_BASE_URL}/chat/stats?days=7`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
  }
};