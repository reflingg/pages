import ThemeToggle from '@/components/ThemeToggle';

export default function TestPage() {
    return (
        <main className="h-screen flex flex-col items-center justify-center bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
            <div className="text-center space-y-8">
                <h1 className="text-4xl font-bold">Dark Mode Test</h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                    This page should switch between light and dark themes
                </p>

                <div className="flex flex-col items-center space-y-4">
                    <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-semibold mb-4">Theme Toggle</h2>
                        <ThemeToggle />
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                        <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg">
                            <h3 className="font-semibold text-blue-800 dark:text-blue-200">Light: Blue 100</h3>
                            <p className="text-blue-600 dark:text-blue-300">Dark: Blue 900</p>
                        </div>
                        <div className="p-4 bg-red-100 dark:bg-red-900 rounded-lg">
                            <h3 className="font-semibold text-red-800 dark:text-red-200">Light: Red 100</h3>
                            <p className="text-red-600 dark:text-red-300">Dark: Red 900</p>
                        </div>
                    </div>
                </div>

                <div className="text-sm text-gray-500 dark:text-gray-400">
                    Click the toggle button above to switch themes
                </div>
            </div>
        </main>
    );
}