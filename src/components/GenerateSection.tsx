'use client';
import {
    Image as ImageIcon,
    Video,
    Zap,
    Wand2,
    Edit,
    Mic,
    Navigation,
    Settings,
    ChevronDown,
    ArrowRight,
} from 'lucide-react';
import { useGenerateThemeStyles } from '@/hooks/useGenerateThemeStyles';

const generateOptions = [
    {
        id: 'image',
        title: 'Image',
        description: 'Generate stunning AI images',
        icon: ImageIcon,
        gradient: 'from-blue-500 to-cyan-500',
        isNew: true,
    },
    {
        id: 'video',
        title: 'Video',
        description: 'Create AI-powered videos',
        icon: Video,
        gradient: 'from-purple-500 to-pink-500',
        isNew: true,
    },
    {
        id: 'realtime',
        title: 'Realtime',
        description: 'Live AI generation',
        icon: Zap,
        gradient: 'from-green-500 to-emerald-500',
        isNew: true,
    },
    {
        id: 'enhancer',
        title: 'Enhance',
        description: 'Enhance image quality',
        icon: Wand2,
        gradient: 'from-yellow-500 to-orange-500',
        isNew: true,
    },
    {
        id: 'edit',
        title: 'Edit',
        description: 'AI-powered editing tools',
        icon: Edit,
        gradient: 'from-orange-500 to-red-500',
        isNew: true,
    },
    {
        id: 'lipsync',
        title: 'Video Lipsync',
        description: 'Sync audio to video',
        icon: Mic,
        gradient: 'from-indigo-500 to-purple-500',
        isNew: true,
    },
    {
        id: 'motion',
        title: 'Motion Transfer',
        description: 'Transfer motion patterns',
        icon: Navigation,
        gradient: 'from-teal-500 to-cyan-500',
        isNew: true,
    },
    {
        id: 'train',
        title: 'Train',
        description: 'Train custom models',
        icon: Settings,
        gradient: 'from-gray-500 to-slate-600',
        isNew: true,
    },
];

export default function GenerateSection() {
    const styles = useGenerateThemeStyles();

    return (
        <section className={`w-full py-8 px-4 sm:px-6 lg:px-8 ${styles.section}`}>
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className={`text-2xl font-bold ${styles.title}`}>
                        Generate
                    </h2>
                    <button
                        type="button"
                        className={`inline-flex items-center gap-2 px-2 py-1 text-sm font-semibold hover:underline ${styles.showAllText}`}
                    >
                        Show All
                        <ChevronDown className={`w-4 h-4 ${styles.chevron}`} />
                    </button>
                </div>

                {/* Show All band - always visible, follows site theme (light: gray, dark: black) */}
                <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen">
                    <div className={`${styles.band} px-4 sm:px-6 lg:px-8 py-6`}>
                        {/* Grid of Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                            {generateOptions.map((option) => {
                                const IconComponent = option.icon;
                                return (
                                    <div
                                        key={option.id}
                                        className={`group relative p-4 rounded-xl border transition-all duration-300 text-left overflow-hidden flex items-center gap-3 ${styles.card}`}
                                    >
                                        {/* Icon */}
                                        <div className={`relative w-8 h-8 rounded-lg bg-gradient-to-br ${option.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                                            <IconComponent className="w-4 h-4 text-white" />
                                        </div>

                                        {/* Content */}
                                        <div className="relative flex-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className={`text-sm font-semibold ${styles.cardTitle}`}>
                                                    {option.title}
                                                </h3>
                                                {/* New Badge */}
                                                {option.isNew && (
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles.newBadge}`}>New</span>
                                                )}
                                            </div>
                                            <p className={`text-xs mt-0.5 ${styles.cardDesc}`}>
                                                {option.description}
                                            </p>
                                        </div>

                                        {/* Open Button */}
                                        <button className={`relative flex-shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-200 ${styles.openBtn}`}>
                                            Open
                                        </button>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Bottom CTA */}

                    </div>
                </div>
            </div>
        </section>
    );
}