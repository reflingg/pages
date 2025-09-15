'use client';

import { useState } from 'react';
import {
    Image as ImageIcon,
    Video,
    Zap,
    Edit,
    Mic,
    Move,
    Sparkles,
    Settings,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';

const generateOptions = [
    {
        id: 'image',
        title: 'Image',
        description: 'Generate stunning AI images',
        icon: ImageIcon,
        gradient: 'from-blue-500 to-cyan-500',
        popular: true,
    },
    {
        id: 'video',
        title: 'Video',
        description: 'Create AI-powered videos',
        icon: Video,
        gradient: 'from-purple-500 to-pink-500',
        popular: false,
    },
    {
        id: 'realtime',
        title: 'Realtime',
        description: 'Live AI generation',
        icon: Zap,
        gradient: 'from-green-500 to-emerald-500',
        popular: true,
    },
    {
        id: 'edit',
        title: 'Edit',
        description: 'AI-powered editing tools',
        icon: Edit,
        gradient: 'from-orange-500 to-red-500',
        popular: false,
    },
    {
        id: 'lipsync',
        title: 'Video Lipsync',
        description: 'Sync audio to video',
        icon: Mic,
        gradient: 'from-indigo-500 to-purple-500',
        popular: false,
    },
    {
        id: 'motion',
        title: 'Motion Transfer',
        description: 'Transfer motion patterns',
        icon: Move,
        gradient: 'from-teal-500 to-cyan-500',
        popular: false,
    },
    {
        id: 'enhancer',
        title: 'Enhancer',
        description: 'Enhance image quality',
        icon: Sparkles,
        gradient: 'from-yellow-500 to-orange-500',
        popular: true,
    },
    {
        id: 'train',
        title: 'Train',
        description: 'Train custom models',
        icon: Settings,
        gradient: 'from-gray-500 to-slate-600',
        popular: false,
    },
];

export default function GenerateSection() {
    const [showAll, setShowAll] = useState(false);

    return (
        <section className="w-full py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Generate
                    </h2>
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                    >
                        {showAll ? 'Hide All' : 'Show All'}
                        {showAll ? (
                            <ChevronUp className="w-4 h-4" />
                        ) : (
                            <ChevronDown className="w-4 h-4" />
                        )}
                    </button>
                </div>

                {/* Grid of Cards */}
                {showAll && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        {generateOptions.map((option) => {
                            const IconComponent = option.icon;
                            return (
                                <button
                                    key={option.id}
                                    className="group relative p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-transparent hover:shadow-lg dark:hover:shadow-gray-900/25 transition-all duration-300 text-left overflow-hidden flex items-center gap-3"
                                >
                                    {/* Background Gradient (appears on hover) */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                                    {/* Popular Badge */}
                                    {option.popular && (
                                        <div className="absolute top-2 right-2">
                                            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
                                                Popular
                                            </span>
                                        </div>
                                    )}

                                    {/* Icon */}
                                    <div className={`relative w-8 h-8 rounded-lg bg-gradient-to-br ${option.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                                        <IconComponent className="w-4 h-4 text-white" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative flex-1">
                                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100">
                                            {option.title}
                                        </h3>
                                        <p className="text-xs text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 mt-0.5">
                                            {option.description}
                                        </p>
                                    </div>

                                    {/* Hover Arrow */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0">
                                        <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${option.gradient} flex items-center justify-center`}>
                                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Bottom CTA */}
                {showAll && (
                    <div className="text-left mt-8">
                        <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">
                            Need something specific? We have more tools available
                        </p>
                        <button className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium rounded-lg transition-all duration-300 hover:scale-105 text-sm">
                            Explore All Tools
                            <Sparkles className="w-3 h-3 ml-2" />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}