'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function FloatingHomeButton() {
    const pathname = usePathname();

    // Sembunyikan tombol jika pengguna sudah berada di halaman Beranda
    if (pathname === '/') {
        return null;
    }

    return (
        <Link
            href="/"
            aria-label="Kembali ke Beranda"
            className="fixed bottom-6 right-6 z-20 flex items-center gap-2 px-4 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
            <svg
                xmlns="http://w3.org"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
            >
                <path
                    fillRule="evenodd"
                    d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                    clipRule="evenodd"
                />
            </svg>
        </Link>
    );
}
