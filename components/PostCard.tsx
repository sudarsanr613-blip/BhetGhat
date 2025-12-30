import React from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';

export interface Post {
    id: string;
    username: string;
    userImage: string;
    imageUrl: string;
    caption: string;
    timestamp: string;
    likes: number;
    comments: number;
}

interface PostCardProps {
    post: Post;
    onHashtagClick?: (tag: string) => void;
}

const PostCard = ({ post, onHashtagClick }: PostCardProps) => {
    // Helper to render caption with clickable hashtags
    const renderCaption = (text: string) => {
        const parts = text.split(/(#\w+)/g);
        return parts.map((part, index) => {
            if (part.startsWith('#')) {
                return (
                    <span
                        key={index}
                        onClick={() => onHashtagClick?.(part)}
                        className="text-primary font-medium cursor-pointer hover:underline"
                    >
                        {part}
                    </span>
                );
            }
            return part;
        });
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 relative bg-gray-200 rounded-full overflow-hidden">
                        {/* Using a placeholder if no user image */}
                        <Image src={post.userImage || "/logo.png"} alt={post.username} fill className="object-cover" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{post.username}</h3>
                        <p className="text-xs text-gray-500">{post.timestamp}</p>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            {/* Post Image */}
            {post.imageUrl && (
                <div className="relative w-full aspect-square bg-gray-100">
                    <Image src={post.imageUrl} alt="Post content" fill className="object-cover" />
                </div>
            )}

            {/* Actions */}
            <div className="p-4">
                <div className="flex items-center gap-4 mb-3">
                    <button className="text-gray-600 hover:text-accent transition-colors flex items-center gap-1 group">
                        <Heart className="w-6 h-6 group-hover:fill-accent group-hover:text-accent font-medium transition-all" />
                        <span className="text-sm font-medium">{post.likes}</span>
                    </button>
                    <button className="text-gray-600 hover:text-primary transition-colors flex items-center gap-1">
                        <MessageCircle className="w-6 h-6" />
                        <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                    <button className="text-gray-600 hover:text-primary transition-colors ml-auto">
                        <Share2 className="w-6 h-6" />
                    </button>
                </div>

                {/* Caption */}
                <p className="text-gray-800 text-sm leading-relaxed">
                    <span className="font-semibold mr-2">{post.username}</span>
                    {renderCaption(post.caption)}
                </p>
            </div>
        </div>
    );
};

export default PostCard;
