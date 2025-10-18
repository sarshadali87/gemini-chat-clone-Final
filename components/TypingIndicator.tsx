
import React from 'react';
import { Bot } from 'lucide-react';

export const TypingIndicator: React.FC = () => (
    <div className="p-4 md:p-6 border-b border-gray-700/50 bg-gray-800/50">
        <div className="max-w-4xl mx-auto flex space-x-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-green-500">
                <Bot size={18} className="text-white" />
            </div>
            <div className="flex items-center space-x-1.5 pt-1">
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
        </div>
    </div>
);
