import React from 'react';
import { MessageSquare } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="text-center py-12">
      <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
        <MessageSquare className="w-8 h-8 text-indigo-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to E commerce Support</h3>
      <p className="text-gray-600">Ask me anything about products, orders, shipping or policies!</p>
    </div>
  );
};