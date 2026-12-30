'use client';

import { useState } from 'react';

interface ShareButtonsProps {
    title: string;
    slug: string;
}

export default function ShareButtons({ title, slug }: ShareButtonsProps) {
    const [copied, setCopied] = useState(false);

    const getArticleUrl = () => {
        if (typeof window !== 'undefined') {
            return `${window.location.origin}/article/${slug}`;
        }
        return '';
    };

    const handleCopyLink = async () => {
        const url = getArticleUrl();
        if (!url) return;

        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShareWhatsApp = () => {
        const url = getArticleUrl();
        const message = encodeURIComponent(`Baca artikel ini: "${title}"\n${url}`);
        window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer');
    };


    return (
        <div className="flex flex-wrap items-center gap-3 pt-6 mt-10 border-t border-gray-200 dark:border-gray-800">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-1">
                Bagikan artikel:
            </span>

            <button
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
                {copied ? '✅ Tautan Tersalin!' : '🔗 Salin Tautan'}
            </button>

            <button
                onClick={handleShareWhatsApp}
                className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-green-600 hover:bg-green-700 text-white transition-colors cursor-pointer"
            >
                💬 Bagikan ke WhatsApp
            </button>
        </div>
    );
}
