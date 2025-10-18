
import React from 'react';
import { X, Plus, ChevronDown } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewChat: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNewChat }) => {
    return (
        <div
            className={`fixed inset-y-0 left-0 transform ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
            } md:relative md:translate-x-0 transition-transform duration-300 ease-in-out w-64 bg-gray-900 border-r border-gray-700 z-30 flex flex-col`}
        >
            <div className="p-4 flex justify-between items-center border-b border-gray-700">
                <h1 className="text-lg font-bold text-gray-100">AI Chat Clone</h1>
                <button onClick={onClose} className="p-1 md:hidden text-gray-400 hover:text-white">
                    <X size={24} />
                </button>
            </div>
            <div className="p-2">
                <button
                    onClick={() => { onNewChat(); onClose(); }}
                    className="w-full flex items-center justify-start space-x-2 p-3 text-sm font-medium text-white bg-gray-800 hover:bg-gray-700 transition-colors rounded-lg border border-gray-700"
                >
                    <Plus size={16} />
                    <span>New Chat</span>
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1 text-sm">
                <p className="text-gray-400 px-3 pt-3">Previous Chats (Placeholder)</p>
                <div className="flex items-center p-3 text-gray-300 hover:bg-gray-800 rounded-lg cursor-pointer">
                    Chat about React
                </div>
                <div className="flex items-center p-3 text-gray-300 hover:bg-gray-800 rounded-lg cursor-pointer">
                    Tailwind Styling Guide
                </div>
            </div>
            <div className="p-4 border-t border-gray-700">
                 <button className="flex items-center w-full p-2 text-sm text-gray-300 hover:bg-gray-800 rounded-lg justify-between">
                    <span>User Settings</span>
                    <ChevronDown size={16} />
                </button>
            </div>
        </div>
    );
};
