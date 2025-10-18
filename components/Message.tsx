
import React from 'react';
import { User, Bot } from 'lucide-react';
import { type ChatMessage } from '../types';
import { CopyToClipboard } from './CopyToClipboard';

interface MessageProps {
  message: ChatMessage;
}

const renderAssistantContent = (content: string) => {
    const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
        const textBefore = content.substring(lastIndex, match.index).trim();
        if (textBefore) {
            parts.push(<p key={`text-${lastIndex}`} className="whitespace-pre-wrap mb-4">{textBefore}</p>);
        }

        const lang = match[1] || 'text';
        const code = match[2].trim();
        parts.push(
            <div key={`code-${match.index}`} className="relative my-4 rounded-lg overflow-hidden border border-gray-600">
                <div className="flex justify-between items-center px-4 py-2 bg-gray-800 text-sm text-gray-400">
                    <span>{lang}</span>
                </div>
                <pre className="p-4 pt-2 text-sm bg-gray-900 text-gray-100 overflow-x-auto whitespace-pre-wrap break-all">
                    <code>{code}</code>
                </pre>
                <CopyToClipboard text={code} />
            </div>
        );
        lastIndex = codeBlockRegex.lastIndex;
    }

    const textAfter = content.substring(lastIndex).trim();
    if (textAfter) {
        parts.push(<p key="text-end" className="whitespace-pre-wrap mb-4">{textAfter}</p>);
    }
    
    if (parts.length === 0 && content.trim()) {
        parts.push(<p key="text-fallback" className="whitespace-pre-wrap">{content.trim()}</p>);
    }

    return <>{parts}</>;
};

export const Message: React.FC<MessageProps> = ({ message }) => {
    const isUser = message.role === 'user';
    const Icon = isUser ? User : Bot;
    const bgColor = isUser ? 'bg-gray-900' : 'bg-gray-800/50';
    const textColor = isUser ? 'text-gray-100' : 'text-gray-200';
    const avatarColor = isUser ? 'bg-indigo-500' : 'bg-green-500';

    return (
        <div className={`p-4 md:p-6 border-b border-gray-700/50 ${bgColor}`}>
            <div className="max-w-4xl mx-auto flex space-x-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${avatarColor}`}>
                    <Icon size={18} className="text-white" />
                </div>
                <div className={`flex-1 min-w-0 ${textColor}`}>
                    {isUser ? (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                    ) : (
                        renderAssistantContent(message.content)
                    )}
                </div>
            </div>
        </div>
    );
};
