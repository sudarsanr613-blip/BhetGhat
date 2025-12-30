'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import PostCard, { Post } from '@/components/PostCard';
import { Sparkles, X, Download } from 'lucide-react';
import Image from 'next/image';

const INITIAL_POSTS: Post[] = [
    {
        id: '1',
        username: 'NatureLover',
        userImage: '',
        imageUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        caption: 'Breathtaking sunrise in the mountains! 🌄 #Nature #Peace',
        timestamp: '2 hours ago',
        likes: 124,
        comments: 18
    },
    {
        id: '2',
        username: 'TechGeek',
        userImage: '',
        imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        caption: 'Working on my new setup. What do you think? 💻 #Workstation',
        timestamp: '5 hours ago',
        likes: 89,
        comments: 34
    },
    {
        id: '3',
        username: 'FoodExplorer',
        userImage: '',
        imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        caption: 'Best dumplings in town! 🥟 #Foodie #Yum',
        timestamp: '1 day ago',
        likes: 256,
        comments: 42
    }
];

export default function HomePage() {
    const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
    const [newPostText, setNewPostText] = useState('');

    // AI Generation State
    const [generatingTag, setGeneratingTag] = useState<string | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handlePost = () => {
        if (!newPostText.trim()) return;

        const newPost: Post = {
            id: Date.now().toString(),
            username: 'Sudarshan Rai',
            userImage: '',
            imageUrl: '', // Text-only post
            caption: newPostText,
            timestamp: 'Just now',
            likes: 0,
            comments: 0
        };

        setPosts([newPost, ...posts]);
        setNewPostText('');
    };

    const handleHashtagClick = (tag: string) => {
        setGeneratingTag(tag);
        setGeneratedImage(null);
        setIsGenerating(true);

        // Simulate AI generation delay
        setTimeout(() => {
            const query = tag.replace('#', '');
            // Use Unsplash source for "generated" result
            setGeneratedImage(`https://source.unsplash.com/1024x1024/?${query}`);
            setIsGenerating(false);
        }, 2500);
    };

    const closeGenerationModal = () => {
        setGeneratingTag(null);
        setGeneratedImage(null);
        setIsGenerating(false);
    };

    return (
        <AppLayout>
            <div className="p-4 md:p-8 max-w-2xl mx-auto">
                <h1 className="text-2xl font-heading font-bold mb-6">Home Feed</h1>

                {/* Create Post */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 flex gap-4 items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <input
                        type="text"
                        placeholder="What's on your mind?"
                        className="flex-1 bg-gray-50 rounded-full px-4 py-2 outline-none focus:ring-2 ring-primary/20"
                        value={newPostText}
                        onChange={(e) => setNewPostText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handlePost()}
                    />
                    <button
                        onClick={handlePost}
                        className="text-primary font-semibold hover:bg-primary/5 px-3 py-1 rounded-full transition-colors"
                    >
                        Post
                    </button>
                </div>

                <div className="space-y-6">
                    {posts.map(post => (
                        <PostCard
                            key={post.id}
                            post={post}
                            onHashtagClick={handleHashtagClick}
                        />
                    ))}
                </div>
            </div>

            {/* AI Generation Modal */}
            {generatingTag && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden relative animate-fade-in-up">
                        <button
                            onClick={closeGenerationModal}
                            className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="p-8 flex flex-col items-center text-center">
                            {isGenerating ? (
                                <div className="py-12 flex flex-col items-center">
                                    <div className="w-16 h-16 mb-6 relative">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full animate-spin blur-md opacity-75"></div>
                                        <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center z-10">
                                            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                                        Gemini AI is generating...
                                    </h3>
                                    <p className="text-gray-500">Creating a unique image for <span className="font-semibold text-gray-800">{generatingTag}</span></p>
                                </div>
                            ) : (
                                <div className="w-full flex flex-col items-center animate-fade-in">
                                    <div className="flex items-center gap-2 mb-6">
                                        <Sparkles className="w-5 h-5 text-secondary" />
                                        <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Generated with Gemini AI</span>
                                    </div>

                                    <div className="w-full aspect-square relative rounded-xl overflow-hidden shadow-lg mb-6 bg-gray-100 group">
                                        {generatedImage && (
                                            <Image
                                                src={generatedImage}
                                                alt={`Generated image for ${generatingTag}`}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{generatingTag}</h3>
                                    <p className="text-gray-500 text-sm mb-6">Here is an image inspired by your tag.</p>

                                    <button
                                        onClick={closeGenerationModal}
                                        className="bg-gray-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors w-full flex items-center justify-center gap-2"
                                    >
                                        Close
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
