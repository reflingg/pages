'use client';

import { ChevronLeft, ChevronRight, Star, Sparkles } from 'lucide-react';
import { useState, useRef } from 'react';
import Image from 'next/image';

const carouselItems = [
    {
        id: 1,
        title: 'WAN 2.2',
        subtitle: 'Image generation',
        description: 'Create stunning portraits and characters with our latest model',
        image: '/images/image 1.jpeg',
        gradient: 'from-blue-500 to-purple-600',
        badge: 'NEW',
    },
    {
        id: 2,
        title: 'FLUX.1',
        subtitle: 'Open Source',
        description: 'High-quality image generation with open-source flexibility',
        image: '/images/image 2.jpeg',
        gradient: 'from-amber-500 to-orange-600',
        badge: 'POPULAR',
    },
    {
        id: 3,
        title: 'Real-time',
        subtitle: 'Live generation',
        description: 'Watch your ideas come to life in real-time',
        image: '/images/image 3.jpeg',
        gradient: 'from-green-500 to-teal-600',
        badge: 'BETA',
    },
    {
        id: 4,
        title: 'AI Video',
        subtitle: 'Video generation',
        description: 'Transform your ideas into dynamic video content',
        image: '/images/image 4.jpeg',
        gradient: 'from-red-500 to-pink-600',
        badge: 'HOT',
    },
    {
        id: 5,
        title: 'Style Transfer',
        subtitle: 'Artistic transformation',
        description: 'Apply artistic styles to your images instantly',
        image: '/images/image 5.jpeg',
        gradient: 'from-indigo-500 to-blue-600',
        badge: 'TRENDING',
    },
    {
        id: 6,
        title: 'Face Swap',
        subtitle: 'Identity transformation',
        description: 'Seamlessly swap faces in images with AI precision',
        image: '/images/image 6.jpeg',
        gradient: 'from-purple-500 to-indigo-600',
        badge: 'PRO',
    },
    {
        id: 7,
        title: 'AI Upscale',
        subtitle: 'Image enhancement',
        description: 'Enhance and upscale your images with AI technology',
        image: '/images/image 7.jpeg',
        gradient: 'from-cyan-500 to-blue-600',
        badge: 'PREMIUM',
    },
];

export default function HeroCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scrollToIndex = (index: number) => {
        setCurrentIndex(index);
        if (scrollContainerRef.current) {
            const cardWidth = scrollContainerRef.current.scrollWidth / carouselItems.length;
            scrollContainerRef.current.scrollTo({
                left: cardWidth * index,
                behavior: 'smooth',
            });
        }
    };

    const nextSlide = () => {
        const nextIndex = (currentIndex + 1) % carouselItems.length;
        scrollToIndex(nextIndex);
    };

    const prevSlide = () => {
        const prevIndex = currentIndex === 0 ? carouselItems.length - 1 : currentIndex - 1;
        scrollToIndex(prevIndex);
    };

    return (
        <section className="w-full py-8 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto">
                <div className="relative">
                    {/* Carousel Container */}
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {carouselItems.map((item, index) => (
                            <div
                                key={item.id}
                                className="flex-none w-full sm:w-[480px] snap-center"
                            >
                                <div className={`relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} group cursor-pointer`}>
                                    {/* Background Image */}
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                        priority={index === 0}
                                    />

                                    {/* Dark Overlay for better text visibility */}
                                    <div className="absolute inset-0 bg-black/30" />

                                    {/* Badge */}
                                    <div className="absolute top-6 left-6 z-10">
                                        <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white/20 text-white backdrop-blur-sm">
                                            <Sparkles className="w-3 h-3 mr-1" />
                                            {item.badge}
                                        </span>
                                    </div>

                                    {/* Centered Content */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                                        <div className="text-white max-w-md">
                                            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                                                {item.title}
                                            </h3>
                                            <p className="text-white/90 text-lg sm:text-xl mb-3">
                                                {item.subtitle}
                                            </p>
                                            <p className="text-white/80 text-sm sm:text-base mb-8 max-w-sm mx-auto">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Action Button - Right Side */}
                                    <div className="absolute bottom-6 right-6 z-10">
                                        <button className="inline-flex items-center px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-white text-sm font-medium transition-all group-hover:scale-105 shadow-lg">
                                            Try {item.title}
                                            <ChevronRight className="w-4 h-4 ml-2" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center mt-6 space-x-2">
                        {carouselItems.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => scrollToIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                    ? 'bg-purple-500 w-6'
                                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Navigation Arrows - Right Side Below */}
                    <div className="flex justify-end mt-4 space-x-3">
                        <button
                            onClick={prevSlide}
                            className="w-10 h-10 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg hover:bg-white dark:hover:bg-gray-800 flex items-center justify-center transition-all hover:scale-105"
                            aria-label="Previous slide"
                        >
                            <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                        </button>

                        <button
                            onClick={nextSlide}
                            className="w-10 h-10 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg hover:bg-white dark:hover:bg-gray-800 flex items-center justify-center transition-all hover:scale-105"
                            aria-label="Next slide"
                        >
                            <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}