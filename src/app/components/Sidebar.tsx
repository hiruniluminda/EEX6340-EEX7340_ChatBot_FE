import React from 'react';
import { LogOut, X, MessageSquare } from 'lucide-react';
import { User, ChatSession } from '../types/index';

interface SidebarProps {
  user: User;
  sessions: ChatSession[];
  sessionId: number | null;
  sidebarOpen: boolean;
  onNewChat: () => void;
  onSelectSession: (id: number) => void;
  onLogout: () => void;
  onToggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  sessions,
  sessionId,
  sidebarOpen,
  onNewChat,
  onSelectSession,
  onLogout,
  onToggleSidebar
}) => {
  return (
    <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out`}>
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{user.full_name}</h2>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
            </div>
            <button onClick={onToggleSidebar} className="lg:hidden">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <button
            onClick={onNewChat}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            New Chat
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Chats</h3>
          <div className="space-y-2">
            {sessions.map(session => (
              <button
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`w-full text-left p-3 rounded-lg transition ${
                  sessionId === session.id ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-sm text-gray-900 truncate">{session.session_name}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {session.message_count} messages
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 text-red-600 hover:bg-red-50 py-2 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};