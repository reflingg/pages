'use client';

import { Heart, ExternalLink, Sparkles } from 'lucide-react';

export default function GalleryFooter() {
    return (
        <footer className="w-full border-t border-gray-300 dark:border-gray-800 bg-gray-100 dark:bg-gray-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Content */}
                <div className="text-center mb-8">
                    {/* Branding */}
                    <div className="flex items-center justify-center mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-left">
                                <div className="flex items-center space-x-2">
                                    <span className="text-xl font-bold text-black dark:text-white">
                                        Krea AI
                                    </span>
                                    <span className="text-gray-600 dark:text-gray-500">×</span>
                                    <span className="text-lg font-semibold text-gray-800 dark:text-gray-300">
                                        Mobbin
                                    </span>
                                </div>
                                <p className="text-sm text-gray-700 dark:text-gray-400">
                                    Curated gallery
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
                        Discover Amazing AI Creations
                    </h3>
                    <p className="text-gray-800 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                        Explore a curated collection of the best AI-generated content from our community.
                        Get inspired and create your own masterpieces.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                        <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium rounded-xl transition-all duration-300 hover:scale-105">
                            <Heart className="w-4 h-4 mr-2" />
                            Explore Gallery
                        </button>
                        <button className="inline-flex items-center px-6 py-3 border border-gray-400 dark:border-gray-600 hover:border-gray-500 dark:hover:border-gray-500 text-black dark:text-gray-300 hover:text-black dark:hover:text-white font-medium rounded-xl transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-800">
                            Learn More
                            <ExternalLink className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-black dark:text-white mb-1">
                            50K+
                        </div>
                        <div className="text-sm text-gray-800 dark:text-gray-400">
                            AI Creations
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-black dark:text-white mb-1">
                            10K+
                        </div>
                        <div className="text-sm text-gray-800 dark:text-gray-400">
                            Active Creators
                        </div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-black dark:text-white mb-1">
                            1M+
                        </div>
                        <div className="text-sm text-gray-800 dark:text-gray-400">
                            Gallery Views
                        </div>
                    </div>
                </div>

                {/* Bottom Links */}
                <div className="border-t border-gray-300 dark:border-gray-700 pt-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between">
                        <div className="flex items-center space-x-6 mb-4 sm:mb-0">
                            <a href="#" className="text-sm text-gray-800 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                                About
                            </a>
                            <a href="#" className="text-sm text-gray-800 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="text-sm text-gray-800 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                                Terms
                            </a>
                            <a href="#" className="text-sm text-gray-800 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                                Support
                            </a>
                        </div>
                        <div className="text-sm text-gray-700 dark:text-gray-400">
                            © 2024 Krea AI. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}