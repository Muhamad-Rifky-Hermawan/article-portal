'use client';

import { useState } from 'react';
import { Article } from '@/src/types/article';
import ArticleCard from './ArticleCard';

export default function ArticleList({ articles }: { articles: Article[] }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua');

    const categories = ['Semua', ...Array.from(new Set(articles.map((a) => a.category)))];

    const filteredArticles = articles.filter((article) => {
        const matchesCategory =
            selectedCategory === 'Semua' || article.category === selectedCategory;
        const matchesSearch =
            article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (
        <div>
            {/* Area Pencarian & Filter */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                {/* Tombol Kategori */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${selectedCategory === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Input Pencarian */}
                <div className="w-full md:w-72">
                    <input
                        type="text"
                        placeholder="Cari judul atau topik..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            {/* Daftar Artikel atau Pesan Kosong */}
            {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {filteredArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 border border-dashed border-gray-300 dark:border-gray-800 rounded-xl">
                    <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
                        Tidak ada artikel yang cocok dengan pencarian Anda.
                    </p>
                </div>
            )}
        </div>
    );
}
