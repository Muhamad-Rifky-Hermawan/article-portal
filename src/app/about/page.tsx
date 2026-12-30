import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tentang - Portal Artikel',
    description: 'Mengenal lebih dekat Portal Artikel dan tujuan pembuatannya.',
};

export default function AboutPage() {
    return (
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
                Tentang Portal Artikel
            </h1>

            <div className="space-y-6 text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                    <strong>Portal Artikel</strong> adalah platform bacaan digital yang menyajikan berbagai tulisan seputar perkembangan teknologi, pemrograman web modern, dan desain antarmuka (UI/UX).
                </p>

                <p>
                    Website ini dibangun menggunakan <strong>Next.js (App Router)</strong>, <strong>TypeScript</strong>, dan <strong>Tailwind CSS</strong> dengan fokus pada kecepatan akses, tampilan yang bersih, serta kenyamanan membaca di berbagai ukuran layar—mulai dari ponsel, tablet, hingga desktop.
                </p>

                {/* Kartu Profil Pembuat */}
                <div className="mt-10 p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                        Tentang Pembuat
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
                        Dikembangkan oleh <strong>Rifky</strong> sebagai bagian dari eksplorasi dan portofolio pengembangan frontend modern. Tertarik berdiskusi seputar web development? Jangan ragu untuk terhubung.
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-medium">
                        <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                            Frontend Developer
                        </span>
                        <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                            Next.js & React
                        </span>
                        <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                            Tailwind CSS
                        </span>
                    </div>
                </div>
            </div>
        </main>
    );
}
