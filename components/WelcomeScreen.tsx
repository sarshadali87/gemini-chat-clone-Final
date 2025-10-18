
import React from 'react';
import { Bot } from 'lucide-react';

interface WelcomeScreenProps {
    onPromptClick: (prompt: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onPromptClick }) => (
    <div className="flex flex-col items-center justify-center flex-grow p-4 text-center h-full">
        <Bot size={48} className="text-indigo-400 mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">How can I help you today?</h2>
        <p className="text-gray-400 mb-8">Start a conversation by typing your prompt below.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
            <button 
                className="p-4 bg-gray-800/70 text-left rounded-xl hover:bg-gray-700/70 transition-colors shadow-lg border border-gray-700"
                onClick={() => onPromptClick("Explain React state management like I'm five.")}
            >
                <p className="font-semibold text-gray-100">Explain a concept</p>
                <p className="text-sm text-gray-400">React state management...</p>
            </button>
            <button 
                className="p-4 bg-gray-800/70 text-left rounded-xl hover:bg-gray-700/70 transition-colors shadow-lg border border-gray-700"
                onClick={() => onPromptClick("Write a Python function for binary search.")}
            >
                <p className="font-semibold text-gray-100">Write a piece of code</p>
                <p className="text-sm text-gray-400">Python binary search...</p>
            </button>
        </div>
    </div>
);
