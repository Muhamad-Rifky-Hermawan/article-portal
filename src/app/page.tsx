import { articles } from '@/src/data/articles';
import ArticleList from '@/src/components/ArticleList';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white">
          Artikel Terbaru
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2">
          Kumpulan tulisan seputar teknologi dan pengembangan web.
        </p>
      </header>

      <ArticleList articles={articles} />
    </main>
  );
}
