import { Suspense } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { articles } from '@/src/data/articles';
import { calculateReadingTime } from '@/src/utils/readingTime';
import ShareButtons from '@/src/components/ShareButtons';

export function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

async function ArticleContent({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const article = articles.find((item) => item.slug === slug);

    if (!article) {
        notFound();
    }

    const readingTime = calculateReadingTime(article.content);

    return (
        <>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3">
                <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-medium px-2.5 py-0.5 rounded">
                    {article.category}
                </span>
                <span>{article.publishedAt}</span>
                <span>•</span>
                <span>Oleh {article.author}</span>
                <span>•</span>
                <span>⏱️ {readingTime} menit baca</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                {article.title}
            </h1>

            <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden mb-8 bg-gray-100 dark:bg-gray-800">
                <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                />
            </div>

            <div className="text-base sm:text-lg text-gray-800 dark:text-gray-200 leading-relaxed space-y-4">
                <p>{article.content}</p>
            </div>

            <ShareButtons title={article.title} slug={article.slug} />
        </>
    );
}

export default function ArticleDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <Suspense
                fallback={
                    <div className="animate-pulse space-y-4">
                        <div className="h-4 w-48 bg-gray-200 dark:bg-gray-800 rounded" />
                        <div className="h-10 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
                        <div className="h-64 sm:h-80 w-full bg-gray-200 dark:bg-gray-800 rounded-xl" />
                    </div>
                }
            >
                <ArticleContent params={params} />
            </Suspense>
        </article>
    );
}
