'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppLayout from '@/components/AppLayout';
import ChatMessage, { Message } from '@/components/ChatMessage';
import { Send, Image as ImageIcon, ChevronLeft } from 'lucide-react';

interface Friend {
    id: string;
    name: string;
    status: 'online' | 'offline';
    lastMessage: string;
    lastMessageTime: string;
    avatarColor: string;
}

const NEPALI_FRIENDS: Friend[] = [
    { id: '1', name: 'Ramesh Adhikari', status: 'online', lastMessage: 'Namaste! K cha khabar?', lastMessageTime: '10:00 AM', avatarColor: 'bg-blue-200' },
    { id: '2', name: 'Sita Sharma', status: 'online', lastMessage: 'Hajur, sanchai hunuhuncha?', lastMessageTime: '09:45 AM', avatarColor: 'bg-pink-200' },
    { id: '3', name: 'Bishal Gurung', status: 'offline', lastMessage: 'Bhetghat ma aajo bhetumla.', lastMessageTime: 'Yesterday', avatarColor: 'bg-green-200' },
    { id: '4', name: 'Anjali Shrestha', status: 'online', lastMessage: 'Photo pathaideu na.', lastMessageTime: 'Yesterday', avatarColor: 'bg-purple-200' },
    { id: '5', name: 'Dorje Tamang', status: 'offline', lastMessage: 'Hiking janye haina ta?', lastMessageTime: '2 days ago', avatarColor: 'bg-yellow-200' },
    { id: '6', name: 'Pasang Sherpa', status: 'online', lastMessage: 'Good morning!', lastMessageTime: '3 days ago', avatarColor: 'bg-red-200' }
];

const INITIAL_MESSAGES: Record<string, Message[]> = {
    '1': [
        { id: '1', senderId: '1', content: 'Namaste! K cha khabar?', type: 'text', timestamp: '10:00 AM', seen: true }
    ],
    '2': [
        { id: '1', senderId: '2', content: 'Hajur, sanchai hunuhuncha?', type: 'text', timestamp: '09:45 AM', seen: true }
    ],
    '3': [], '4': [], '5': [], '6': []
};

// Simple response simulation
const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('hello') || lowerInput.includes('hai') || lowerInput.includes('namaste')) return "Namaste! Sanchai hunuhuncha?";
    if (lowerInput.includes('sanchai') || lowerInput.includes('k cha')) return "Ma thik chu, hajur lai kasto cha?";
    if (lowerInput.includes('khana') || lowerInput.includes('bhat')) return "Khana hami bhor khayera baseko. Hajur le khanu bhayo?";
    if (lowerInput.includes('good') || lowerInput.includes('thik')) return "Ramro sunera khusi lagyo!";
    if (lowerInput.includes('bye')) return "Huss, pachi kura garoula. Bye!";
    if (lowerInput.includes('love')) return "Maya ta sadhai cha ni!";

    // Default responses
    const randomResponses = [
        "Ho ra? Interesting kura garnu bhayo.",
        "Tei ta, ma pani tei sochdai thiye.",
        "Aaja ko din kasto hudai cha?",
        "Hajur ko ghar kata paryo re?",
        "Aru k cha ta naya naulo?",
        "Huss, bujhe maile."
    ];
    return randomResponses[Math.floor(Math.random() * randomResponses.length)];
};

export default function ChatPage() {
    const [activeFriendId, setActiveFriendId] = useState<string>(NEPALI_FRIENDS[0].id);
    const [messages, setMessages] = useState<Record<string, Message[]>>(INITIAL_MESSAGES);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const activeFriend = NEPALI_FRIENDS.find(f => f.id === activeFriendId);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, activeFriendId, isTyping]);

    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            senderId: 'me',
            content: inputText,
            type: 'text',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            seen: false
        };

        // Add user message
        setMessages(prev => ({
            ...prev,
            [activeFriendId]: [...(prev[activeFriendId] || []), newMessage]
        }));

        const userText = inputText;
        setInputText('');
        setIsTyping(true);

        // Simulate AI Response
        setTimeout(() => {
            const aiResponseText = getAIResponse(userText);
            const aiMessage: Message = {
                id: (Date.now() + 1).toString(),
                senderId: activeFriendId,
                content: aiResponseText,
                type: 'text',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                seen: true
            };

            setMessages(prev => ({
                ...prev,
                [activeFriendId]: [...(prev[activeFriendId] || []), aiMessage]
            }));
            setIsTyping(false);
        }, 1500 + Math.random() * 1000); // 1.5 to 2.5 seconds delay
    };

    return (
        <AppLayout showRightSidebar={false}>
            <div className="flex h-[calc(100vh-4rem)] md:h-screen bg-white">

                {/* Friend List (Sidebar) */}
                <div className={`${activeFriendId ? 'hidden md:flex' : 'flex'} w-full md:w-80 flex-col border-r border-gray-100`}>
                    <div className="p-4 border-b border-gray-100">
                        <h2 className="font-heading font-bold text-xl">Messages</h2>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {NEPALI_FRIENDS.map(friend => (
                            <div
                                key={friend.id}
                                onClick={() => setActiveFriendId(friend.id)}
                                className={`flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors ${activeFriendId === friend.id ? 'bg-primary/5' : ''}`}
                            >
                                <div className={`w-12 h-12 ${friend.avatarColor} rounded-full relative flex items-center justify-center text-gray-700 font-bold text-lg`}>
                                    {friend.name.charAt(0)}
                                    {friend.status === 'online' && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold truncate text-gray-900">{friend.name}</h4>
                                    <p className="text-sm text-gray-500 truncate">{friend.lastMessage}</p>
                                </div>
                                <span className="text-xs text-gray-400 whitespace-nowrap">{friend.lastMessageTime}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className={`${!activeFriendId ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-gray-50`}>
                    {activeFriend ? (
                        <>
                            {/* Header */}
                            <div className="p-4 bg-white border-b border-gray-100 flex items-center gap-3 shadow-sm sticky top-0 z-10">
                                <button onClick={() => setActiveFriendId('')} className="md:hidden text-gray-500">
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <div className={`w-10 h-10 ${activeFriend.avatarColor} rounded-full flex items-center justify-center font-bold text-gray-700`}>
                                    {activeFriend.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{activeFriend.name}</h3>
                                    {activeFriend.status === 'online' && (
                                        <p className="text-xs text-green-500 flex items-center gap-1">● Online</p>
                                    )}
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                {(messages[activeFriendId] || []).map(msg => (
                                    <ChatMessage key={msg.id} message={msg} isSender={msg.senderId === 'me'} />
                                ))}
                                {isTyping && (
                                    <div className="flex justify-start">
                                        <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>

                            {/* Input Area */}
                            <div className="p-4 bg-white border-t border-gray-100">
                                <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
                                    <button className="text-gray-500 hover:text-primary transition-colors">
                                        <ImageIcon className="w-6 h-6" />
                                    </button>
                                    <input
                                        type="text"
                                        placeholder="Type a message..."
                                        className="flex-1 bg-transparent outline-none py-1 text-gray-900 placeholder-gray-500"
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                    />
                                    <button
                                        onClick={handleSendMessage}
                                        className="bg-primary text-white p-2 rounded-full hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        disabled={!inputText.trim()}
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-500">
                            Select a friend to start chatting
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
