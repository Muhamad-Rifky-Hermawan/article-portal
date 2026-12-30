'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTopButton() {
    const [isVisible, setIsVisible] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const toggleVisibility = () => {
            // Tombol muncul setelah pengguna menggulir layar lebih dari 300px
            if (window.scrollY) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    if (!isVisible) {
        return null;
    }

    // Jika bukan di beranda, geser posisi sedikit ke atas agar tidak menumpuk dengan tombol Beranda
    const positionClass = pathname === '/' ? 'bottom-6 right-6' : 'bottom-20 right-6';

    return (
        <button
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
            className={`fixed ${positionClass} z-20 p-3 rounded-full border border-gray-300 dark:border-gray-700 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 shadow-lg hover:shadow-xl transition-all active:scale-95 cursor-pointer`}
        >
            <svg
                xmlns="http://w3.org"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5"
            >
                <path
                    fillRule="evenodd"
                    d="M9.47 6.47a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 1 1-1.06 1.06L10 8.06l-3.72 3.72a.75.75 0 0 1-1.06-1.06l4.25-4.25Z"
                    clipRule="evenodd"
                />
            </svg>
        </button>
    );
}
