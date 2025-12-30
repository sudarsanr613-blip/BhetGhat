import React from 'react';
import AppLayout from '@/components/AppLayout';
import Image from 'next/image';
import { MapPin, Calendar, Heart } from 'lucide-react';
import { Button } from '@/components/Button';

export default function ProfilePage() {
    return (
        <AppLayout>
            <div className="relative">
                {/* Cover Photo */}
                <div className="h-48 md:h-64 bg-gradient-to-r from-primary to-secondary"></div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="-mt-12 sm:-mt-16 sm:flex sm:items-end sm:space-x-5">
                        <div className="flex">
                            <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-full ring-4 ring-white bg-white overflow-hidden">
                                {/* Placeholder for Profile Pic */}
                                <div className="w-full h-full bg-gray-200"></div>
                            </div>
                        </div>
                        <div className="mt-6 sm:flex-1 sm:min-w-0 sm:flex sm:items-center sm:justify-end sm:space-x-6 sm:pb-1">
                            <div className="sm:hidden md:block min-w-0 flex-1">
                                <h1 className="text-2xl font-bold text-gray-900 truncate">Sudarshan Rai</h1>
                            </div>
                            <div className="mt-6 flex flex-col justify-stretch space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4">
                                <Button>Edit Profile</Button>
                            </div>
                        </div>
                    </div>

                    <div className="hidden sm:block md:hidden mt-6 min-w-0 flex-1">
                        <h1 className="text-2xl font-bold text-gray-900 truncate">Sudarshan Rai</h1>
                    </div>

                    <div className="py-6">
                        {/* Details */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                            <h2 className="text-lg font-heading font-bold mb-4">About</h2>
                            <div className="space-y-3 text-gray-600">
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-gray-400" />
                                    <span>Lives in <strong>Adelaide, SA, Australia</strong></span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Heart className="w-5 h-5 text-gray-400" />
                                    <span>Born in <strong>Salyan, Nepal</strong></span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-gray-400" />
                                    <span>Joined December 2025</span>
                                </div>
                            </div>
                        </div>

                        {/* Posts Grid */}
                        <h2 className="text-lg font-heading font-bold mb-4">Posts</h2>
                        <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div key={item} className="aspect-square bg-gray-100 rounded-lg relative overflow-hidden group cursor-pointer">
                                    <Image
                                        src={`https://source.unsplash.com/random/400x400?sig=${item}`}
                                        alt="Post"
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
