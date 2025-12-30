import React from 'react';
import { Button } from './Button';
import { MessageCircle, Share2, Users, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            {/* Navbar */}
            <nav className="flex justify-between items-center p-6 container mx-auto ">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 relative">
                        <Image src="/logo.png" alt="BhetGhat Logo" fill className="object-contain" />
                    </div>
                    <span className="text-2xl font-bold font-heading text-primary">BhetGhat</span>
                </div>
                <div className="flex gap-4">
                    <Link href="/login">
                        <Button variant="ghost" className="hidden sm:block">Login</Button>
                    </Link>
                    <Link href="/signup">
                        <Button variant="primary">Sign Up</Button>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="flex-1 flex flex-col justify-center items-center text-center px-4 py-20 bg-gradient-to-b from-white to-background">
                <h1 className="text-5xl md:text-7xl font-bold font-heading text-primary mb-6 animate-fade-in-up">
                    Connect. Share. <span className="text-secondary">Chat.</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
                    The place where moments bring people together. Join the community today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/home">
                        <Button size="lg" className="group">
                            Get Started <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                    <Button variant="outline" size="lg">Learn More</Button>
                </div>

                {/* Abstract shapes or preview could go here */}
                <div className="mt-16 w-full max-w-4xl h-64 bg-gray-100 rounded-2xl border border-gray-200 overflow-hidden shadow-xl relative flex items-center justify-center">
                    <p className="text-gray-400 font-semibold">App Preview / Hero Image Placeholder</p>
                </div>
            </header>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-heading font-bold text-center mb-12 text-gray-800">Why BhetGhat?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Share2 className="w-8 h-8 text-white" />}
                            title="Share Moments"
                            description="Post photos and stories to share your life highlights with friends."
                            color="bg-accent"
                        />
                        <FeatureCard
                            icon={<MessageCircle className="w-8 h-8 text-white" />}
                            title="Real-time Chat"
                            description="Instantly connect with friends using our lightning fast messaging."
                            color="bg-primary"
                        />
                        <FeatureCard
                            icon={<Users className="w-8 h-8 text-white" />}
                            title="Community"
                            description="Find new friends and communities that share your interests."
                            color="bg-secondary"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-gray-50 border-t border-gray-100 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} BhetGhat. All rights reserved.</p>
                <div className="flex justify-center gap-6 mt-4 text-sm">
                    <a href="#" className="hover:text-primary">About</a>
                    <a href="#" className="hover:text-primary">Privacy</a>
                    <a href="#" className="hover:text-primary">Contact</a>
                </div>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) => (
    <div className="p-8 border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6 shadow-lg shadow-gray-200`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold font-heading mb-3 text-gray-800">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
);

export default LandingPage;
