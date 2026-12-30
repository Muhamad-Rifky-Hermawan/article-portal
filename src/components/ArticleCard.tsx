import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/src/types/article';

export default function ArticleCard({ article }: { article: Article }) {
    return (
        <article className="flex flex-col justify-between overflow-hidden border border-gray-200 dark:border-gray-800 rounded-xl hover:shadow-md transition-all bg-white dark:bg-gray-900">
            <div>
                <Link href={`/article/${article.slug}`} className="block relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                </Link>

                <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
                        <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-medium px-2.5 py-0.5 rounded">
                            {article.category}
                        </span>
                        <span>{article.publishedAt}</span>
                    </div>
                    <Link href={`/article/${article.slug}`}>
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 mb-2 line-clamp-2">
                            {article.title}
                        </h2>
                    </Link>
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
                        {article.excerpt}
                    </p>
                </div>
            </div>

            <div className="px-5 sm:px-6 pb-5 pt-3 text-xs font-medium text-gray-700 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">
                By {article.author}
            </div>
        </article>
    );
}
