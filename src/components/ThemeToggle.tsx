'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
    const { theme, resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration issues
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center justify-center transition-colors">
                <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse" />
            </button>
        );
    }

    const toggleTheme = () => {
        const current = resolvedTheme ?? theme;
        setTheme(current === 'dark' ? 'light' : 'dark');
    };

    return (
        <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center justify-center transition-colors group"
            aria-label={`Switch to ${(resolvedTheme ?? theme) === 'dark' ? 'light' : 'dark'} mode`}
        >
            {(resolvedTheme ?? theme) === 'dark' ? (
                <Sun className="w-4 h-4 text-yellow-500 group-hover:text-yellow-400 transition-colors" />
            ) : (
                <Moon className="w-4 h-4 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" />
            )}
        </button>
    );
}