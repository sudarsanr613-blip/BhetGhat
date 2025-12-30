import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Search, MessageCircle, User, Settings, Hash, MoreHorizontal } from 'lucide-react';
import { Button } from './Button';

const AppLayout = ({ children, showRightSidebar = true }: { children: React.ReactNode, showRightSidebar?: boolean }) => {
    return (
        <div className="min-h-screen bg-background flex justify-center">
            <div className="container max-w-7xl flex w-full">

                {/* Left Sidebar (Navigation) */}
                <aside className="hidden md:flex flex-col w-64 p-4 h-screen sticky top-0 border-r border-gray-100 bg-white">
                    <div className="flex items-center gap-2 mb-8 px-2">
                        <div className="w-8 h-8 relative">
                            <Image src="/logo.png" alt="BhetGhat" fill className="object-contain" />
                        </div>
                        <span className="text-xl font-bold font-heading text-primary">BhetGhat</span>
                    </div>

                    <nav className="flex-1 space-y-2">
                        <NavItem icon={<Home />} label="Home" active />
                        <NavItem icon={<Search />} label="Explore" />
                        <NavItem icon={<MessageCircle />} label="Chat" href="/chat" />
                        <NavItem icon={<User />} label="Profile" href="/profile" />
                        <NavItem icon={<Settings />} label="Settings" href="/settings" />
                    </nav>

                    <div className="p-4 border-t border-gray-100 mt-auto">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                            <div>
                                <p className="text-sm font-semibold">Sudarshan Rai</p>
                                <p className="text-xs text-gray-500">@sudarshanrai</p>
                            </div>
                            <MoreHorizontal className="ml-auto w-4 h-4 text-gray-400" />
                        </div>
                    </div>
                </aside>

                {/* Main Feed / Content */}
                <main className="flex-1 min-w-0 border-r border-gray-100 bg-white">
                    {children}
                </main>

                {/* Right Sidebar (Suggestions) */}
                {showRightSidebar && (
                    <aside className="hidden lg:block w-80 p-6 h-screen sticky top-0 bg-white">
                        <div className="mb-8">
                            <h3 className="font-heading font-bold text-gray-900 mb-4">Trending Hashtags</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">#BhetGhatLaunch</span>
                                <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">#Photography</span>
                                <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">#Nepal</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-heading font-bold text-gray-900 mb-4">Suggested for you</h3>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                            <span className="text-sm font-medium">New User {i}</span>
                                        </div>
                                        <Button size="sm" variant="outline" className="px-3 py-1 text-xs">Follow</Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                )}
            </div>

            {/* Mobile Bottom Nav */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-3 z-50">
                <Home className="text-primary" />
                <Search className="text-gray-400" />
                <MessageCircle className="text-gray-400" />
                <User className="text-gray-400" />
            </div>
        </div>
    );
};

const NavItem = ({ icon, label, active, href = "/home" }: { icon: React.ReactNode, label: string, active?: boolean, href?: string }) => (
    <Link href={href}>
        <div className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${active ? 'bg-primary/10 text-primary font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
            {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
            <span className="text-lg">{label}</span>
        </div>
    </Link>
);

export default AppLayout;
