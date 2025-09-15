'use client';

import NextImage from 'next/image';

export default function FooterSection() {
    return (
        <footer className="w-full bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                <div className="flex items-center justify-between">
                    {/* Left: Krea light logo + text */}
                    <div className="flex items-center space-x-4">
                        <NextImage
                            src="/images/logo%20white.png"
                            alt="krea AI"
                            width={80}
                            height={80}
                            className="object-contain"
                        />
                        <span className="text-2xl sm:text-3xl font-semibold tracking-wide">krea AI</span>
                    </div>

                    {/* Right: curated by + Mobbin dark logo */}
                    <div className="flex items-center space-x-4">
                        <span className="text-lg sm:text-xl text-gray-300">curated by</span>
                        <NextImage
                            src="/images/mobbin%20logo%20dark.png"
                            alt="Mobbin"
                            width={256}
                            height={64}
                            className="object-contain"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
}
