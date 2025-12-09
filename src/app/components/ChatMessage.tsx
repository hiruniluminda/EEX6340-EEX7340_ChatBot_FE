import React from 'react';
import { Message } from '../types/index';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-3xl px-4 py-3 rounded-2xl ${
        message.type === 'user' 
          ? 'bg-indigo-600 text-white' 
          : 'bg-white border border-gray-200 text-gray-900'
      }`}>
        <p className="whitespace-pre-wrap">{message.content}</p>
        <p className={`text-xs mt-1 ${message.type === 'user' ? 'text-indigo-200' : 'text-gray-400'}`}>
          {message.timestamp.toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};