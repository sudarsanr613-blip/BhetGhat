import React from 'react';
import AppLayout from '@/components/AppLayout';
import { User, Lock, Edit, ChevronRight } from 'lucide-react';

export default function SettingsPage() {
    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto p-4 md:p-8">
                <h1 className="text-2xl font-heading font-bold mb-8">Settings</h1>

                <div className="space-y-4">
                    <SettingsItem
                        icon={<User className="w-6 h-6 text-primary" />}
                        title="Change Personal Details"
                        description="Update your name, bio, and location."
                    />
                    <SettingsItem
                        icon={<Edit className="w-6 h-6 text-secondary" />}
                        title="Change Username"
                        description="Update your unique @username."
                    />
                    <SettingsItem
                        icon={<Lock className="w-6 h-6 text-accent" />}
                        title="Change Password"
                        description="Secure your account with a new password."
                    />
                </div>
            </div>
        </AppLayout>
    );
}

const SettingsItem = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition-colors group">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
            {icon}
        </div>
        <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
    </div>
);
