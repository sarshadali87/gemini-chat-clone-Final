
import React, { useState, useRef, useEffect } from 'react';
import { Menu, Plus } from 'lucide-react';
import { type Chat } from '@google/genai';

import { Sidebar } from './components/Sidebar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Message } from './components/Message';
import { TypingIndicator } from './components/TypingIndicator';
import { ChatInput } from './components/ChatInput';
import { type ChatMessage } from './types';
import { startChat } from './services/geminiService';

const App: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const chatRef = useRef<Chat | null>(null);

    useEffect(() => {
        chatRef.current = startChat();
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    const handleNewChat = () => {
        setMessages([]);
        setInput('');
        setIsLoading(false);
        chatRef.current = startChat();
    };

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chatRef.current) return;

        const userMessage: ChatMessage = { role: 'user', content: input.trim() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await chatRef.current.sendMessage({ message: userMessage.content });
            const modelResponseText = response.text || "Sorry, I encountered an error while processing your request.";
            setMessages(prev => [...prev, { role: 'assistant', content: modelResponseText }]);
        } catch (error) {
            console.error("Gemini API Error:", error);
            setMessages(prev => [...prev, { role: 'assistant', content: "An API error occurred. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                onNewChat={handleNewChat}
            />
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            <div className="flex flex-col flex-1 min-w-0">
                <header className="md:hidden flex items-center justify-between p-4 border-b border-gray-700 bg-gray-900">
                    <button onClick={() => setSidebarOpen(true)} className="text-gray-400 hover:text-white">
                        <Menu size={24} />
                    </button>
                    <h2 className="text-lg font-semibold text-white">New Chat</h2>
                    <button onClick={handleNewChat} className="text-gray-400 hover:text-white">
                        <Plus size={24} />
                    </button>
                </header>

                <main className="flex-1 overflow-y-auto">
                    {messages.length === 0 ? (
                        <WelcomeScreen onPromptClick={setInput} />
                    ) : (
                        messages.map((msg, index) => (
                            <Message key={index} message={msg} />
                        ))
                    )}
                    {isLoading && <TypingIndicator />}
                    <div ref={messagesEndRef} />
                </main>

                <ChatInput
                    input={input}
                    setInput={setInput}
                    sendMessage={sendMessage}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
};

export default App;
