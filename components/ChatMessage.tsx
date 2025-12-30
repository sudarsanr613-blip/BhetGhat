import React from 'react';
import { clsx } from 'clsx';

export interface Message {
    id: string;
    senderId: string;
    content: string;
    type: 'text' | 'image';
    timestamp: string;
    seen: boolean;
}

interface ChatMessageProps {
    message: Message;
    isSender: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isSender }) => {
    return (
        <div className={clsx("flex w-full mb-4", isSender ? 'justify-end' : 'justify-start')}>
            <div className={clsx(
                "max-w-[70%] p-3 rounded-2xl break-words",
                isSender
                    ? 'bg-primary text-white rounded-br-none shadow-md shadow-primary/20'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none shadow-sm'
            )}>
                {message.type === 'image' ? (
                    <img src={message.content} alt="Sent attachment" className="rounded-lg mb-2 max-w-full" />
                ) : (
                    <p className="text-sm leading-relaxed">{message.content}</p>
                )}

                <div className={clsx(
                    "flex items-center justify-end gap-1 mt-1",
                    isSender ? "text-blue-100" : "text-gray-400"
                )}>
                    <span className="text-[10px]">{message.timestamp}</span>
                    {isSender && message.seen && <span className="text-[10px] font-bold">· Seen</span>}
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
