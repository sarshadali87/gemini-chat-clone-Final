import React, { useRef, useEffect, useState } from 'react';
import { Loader, Send, Mic } from 'lucide-react';

// Fix: Add types for the Web Speech API which are not included in standard TypeScript DOM types.
// This prevents 'Cannot find name SpeechRecognition' and related errors.
interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
    readonly isFinal: boolean;
    readonly [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
    readonly transcript: string;
}

interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
}

interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    start(): void;
    stop(): void;
    onstart: () => void;
    onend: () => void;
    onerror: (event: SpeechRecognitionErrorEvent) => void;
    onresult: (event: SpeechRecognitionEvent) => void;
}

declare global {
    interface Window {
        SpeechRecognition: { new(): SpeechRecognition };
        webkitSpeechRecognition: { new(): SpeechRecognition };
    }
}

interface ChatInputProps {
    input: string;
    setInput: (value: string) => void;
    sendMessage: (e: React.FormEvent) => void;
    isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ input, setInput, sendMessage, isLoading }) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<SpeechRecognition | null>(null);
    const initialInputRef = useRef('');

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [input]);

    const handleToggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        recognition.continuous = false; // Stop when user stops talking
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            initialInputRef.current = input; // Save text typed before listening
            setIsListening(true);
        };

        recognition.onend = () => {
            setIsListening(false);
            recognitionRef.current = null;
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            if (event.error === 'not-allowed') {
                alert('Microphone access was denied. Please allow it in your browser settings.');
            }
            setIsListening(false);
        };

        recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map(result => result[0])
                .map(result => result.transcript)
                .join('');
            
            const separator = initialInputRef.current.trim() ? ' ' : '';
            setInput(initialInputRef.current + separator + transcript);
        };

        recognition.start();
    };

    // Cleanup on unmount to stop recognition
    useEffect(() => {
        return () => {
            recognitionRef.current?.stop();
        };
    }, []);

    return (
        <div className="p-4 md:p-6 bg-gray-900 border-t border-gray-700/50 shadow-2xl">
            <div className="max-w-4xl mx-auto">
                <form onSubmit={sendMessage} className="relative flex items-end bg-gray-800 rounded-xl shadow-lg border border-gray-700">
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                sendMessage(e);
                            }
                        }}
                        rows={1}
                        className="w-full max-h-48 resize-none py-3.5 pl-4 pr-24 text-base bg-transparent focus:outline-none placeholder-gray-500 rounded-xl"
                        placeholder={isListening ? "Listening..." : "Message AI Chat Clone..."}
                        disabled={isLoading}
                    />
                    <div className="absolute right-3 bottom-2 flex items-center space-x-1">
                        <button
                            type="button"
                            onClick={handleToggleListening}
                            className={`p-2 rounded-lg transition-colors ${
                                isListening ? 'bg-indigo-600 text-white animate-pulse' : 'text-gray-400 hover:bg-gray-700'
                            }`}
                            disabled={isLoading}
                            aria-label={isListening ? 'Stop listening' : 'Start listening'}
                        >
                            <Mic size={20} />
                        </button>
                        <button
                            type="submit"
                            className={`p-2 rounded-lg transition-colors ${
                                input.trim() && !isLoading ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                            }`}
                            disabled={!input.trim() || isLoading}
                            aria-label="Send message"
                        >
                            {isLoading ? <Loader size={20} className="animate-spin" /> : <Send size={20} />}
                        </button>
                    </div>
                </form>
                <p className="text-xs text-center text-gray-500 mt-2">
                    AI Chat Clone can make mistakes. Consider checking important information.
                </p>
            </div>
        </div>
    );
};
