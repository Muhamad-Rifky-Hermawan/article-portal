'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const pathname = usePathname();

    return (
        <nav className="sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                <Link
                    href="/"
                    className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white tracking-tight"
                >
                    Portal Artikel
                </Link>

                <div className="flex items-center gap-4 sm:gap-6">
                    <Link
                        href="/"
                        className={`text-xs sm:text-sm font-medium transition-colors ${pathname === '/'
                                ? 'text-blue-600 dark:text-blue-400 font-semibold'
                                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                            }`}
                    >
                        Beranda
                    </Link>

                    <Link
                        href="/about"
                        className={`text-xs sm:text-sm font-medium transition-colors ${pathname === '/about'
                                ? 'text-blue-600 dark:text-blue-400 font-semibold'
                                : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                            }`}
                    >
                        Tentang
                    </Link>

                    <button
                        onClick={toggleTheme}
                        suppressHydrationWarning
                        className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                        aria-label="Toggle Dark Mode"
                    >
                        {theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap'}
                    </button>
                </div>
            </div>
        </nav>
    );
}
