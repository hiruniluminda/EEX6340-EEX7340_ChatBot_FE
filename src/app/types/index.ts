export interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface User {
  user_id: string;
  email: string;
  username: string;
  full_name: string;
}

export interface AuthResponse {
  user_id: string;
  email: string;
  username: string;
  full_name: string;
  access_token: string;
  token_type: string;
}

export interface ChatSession {
  id: number;
  session_name: string;
  created_at: string;
  message_count: number;
}

export interface Stats {
  total_messages: number;
  total_sessions: number;
  average_messages_per_session: number;
}