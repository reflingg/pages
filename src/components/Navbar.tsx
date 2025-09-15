'use client';

import { Home, Image, Video, Wand2, Pipette, Navigation, Folder, Images, HelpCircle, Bell, User, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useState } from 'react';
import NextImage from 'next/image';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <nav className="w-full border-b border-app bg-app-primary dark:bg-app-secondary sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative flex items-center justify-between h-16">
                        {/* Left side - Logo */}
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center space-x-3">
                                {/* Krea AI Logo */}
                                <div className="w-8 h-8 flex items-center justify-center">
                                    <NextImage
                                        src="/images/logo%20black.png"
                                        alt="Krea AI"
                                        width={32}
                                        height={32}
                                        className="object-contain dark:hidden"
                                    />
                                    <NextImage
                                        src="/images/logo%20white.png"
                                        alt="Krea AI"
                                        width={32}
                                        height={32}
                                        className="object-contain hidden dark:block"
                                    />
                                </div>
                                {/* Gradient Circle */}
                                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
                                {/* Username */}
                                <span className="text-sm font-medium text-app-secondary dark:text-app-primary/80">
                                    mosesolayinkaa@gmail.com
                                </span>
                            </div>
                        </div>

                        {/* Center - Tool Bar (Desktop) perfectly centered */}
                        <div className="hidden md:block absolute inset-0 pointer-events-none">
                            <div className="h-full flex items-center justify-center">
                                <div className="bg-app-accent rounded-lg p-2 flex items-center space-x-4 pointer-events-auto">
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Home className="h-4 w-4 text-app-secondary" />
                                    </button>
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Image className="h-4 w-4 text-app-secondary" />
                                    </button>
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Video className="h-4 w-4 text-app-secondary" />
                                    </button>
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Wand2 className="h-4 w-4 text-app-secondary" />
                                    </button>
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Pipette className="h-4 w-4 text-app-secondary" />
                                    </button>
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Navigation className="h-4 w-4 text-app-secondary" />
                                    </button>
                                    <button className="p-2 hover:opacity-90 rounded-md transition-colors">
                                        <Folder className="h-4 w-4 text-app-secondary" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right side - Icons and Avatar */}
                        <div className="flex items-center space-x-4">
                            {/* Mobile Menu Button */}
                            <button
                                className="md:hidden w-9 h-9 rounded-lg border border-app bg-app-secondary hover:opacity-90 flex items-center justify-center transition-colors"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? (
                                    <X className="w-4 h-4 text-app-secondary" />
                                ) : (
                                    <Menu className="w-4 h-4 text-app-secondary" />
                                )}
                            </button>

                            {/* Gallery */}
                            <button className="flex items-center space-x-1 px-3 py-2 hover:opacity-90 rounded-lg transition-colors">
                                <Images className="w-4 h-4 text-app-secondary" />
                                <span className="text-sm text-app-secondary hidden sm:block">Gallery</span>
                            </button>

                            {/* Support */}
                            <button className="flex items-center space-x-1 px-3 py-2 hover:opacity-90 rounded-lg transition-colors">
                                <HelpCircle className="w-4 h-4 text-app-secondary" />
                                <span className="text-sm text-app-secondary hidden sm:block">Support</span>
                            </button>

                            {/* Notifications */}
                            <button className="w-9 h-9 rounded-lg border border-app bg-app-secondary hover:opacity-90 flex items-center justify-center transition-colors relative">
                                <Bell className="w-4 h-4 text-app-secondary" />
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                                    <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                                </span>
                            </button>

                            {/* Theme Toggle */}
                            <ThemeToggle />

                            {/* Avatar */}
                            <button className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 flex items-center justify-center transition-all">
                                <User className="w-4 h-4 text-white" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-app-primary dark:bg-app-secondary border-b border-app p-4">
                    <div className="bg-app-accent rounded-lg p-4">
                        <div className="grid grid-cols-3 gap-4">
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Home className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Home</span>
                            </button>
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Image className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Image</span>
                            </button>
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Video className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Video</span>
                            </button>
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Wand2 className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Enhancer</span>
                            </button>
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Pipette className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Edit</span>
                            </button>
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Navigation className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Realtime</span>
                            </button>
                            <button className="flex flex-col items-center space-y-2 p-3 hover:opacity-90 rounded-lg transition-colors">
                                <Folder className="h-5 w-5 text-app-secondary" />
                                <span className="text-xs text-app-secondary">Folder</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}