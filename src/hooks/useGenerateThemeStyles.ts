'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function useGenerateThemeStyles() {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const isDark = mounted && resolvedTheme === 'dark';

    return {
        section: isDark ? 'bg-app-secondary text-app-primary' : 'bg-gray-100 text-black',
        band: isDark ? 'bg-app-secondary text-app-primary' : 'bg-gray-100 text-black',
        title: isDark ? 'text-white' : 'text-black',
        showAllText: isDark ? 'text-blue-400' : 'text-blue-600',
        chevron: isDark ? 'text-blue-400' : 'text-blue-600',
        card: isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-300 bg-gray-200',
        cardTitle: isDark ? 'text-white' : 'text-black',
        cardDesc: isDark ? 'text-gray-300' : 'text-gray-800',
        openBtn:
            isDark
                ? 'text-white bg-gray-700 hover:bg-gray-600'
                : 'text-black bg-gray-300 hover:bg-gray-400',
        newBadge: isDark ? 'bg-blue-500 text-white' : 'bg-blue-600 text-white',
    } as const;
}
