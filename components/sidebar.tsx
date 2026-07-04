// components/Sidebar.tsx

import Link from "next/link";

// data/articles.ts

export type Article = {
    id: number;
    title: string;
    slug: string;
    description: string;
    category: string;
    date: string;
};

export const articles: Article[] = [
    {
        id: 1,
        title: "Getting Started with Next.js App Router",
        slug: "getting-started-nextjs-app-router",
        description: "Learn the basic structure of the Next.js App Router.",
        category: "Next.js",
        date: "2026-06-20",
    },
    {
        id: 2,
        title: "Dynamic Metadata with Slug",
        slug: "dynamic-metadata-with-slug",
        description: "Use slug params to generate SEO metadata dynamically.",
        category: "SEO",
        date: "2026-06-22",
    },
    {
        id: 3,
        title: "Dynamic Sitemap in Next.js",
        slug: "dynamic-sitemap-nextjs",
        description: "Generate a sitemap from dynamic article data.",
        category: "Sitemap",
        date: "2026-06-24",
    },
];

export default function Sidebar() {
    const categories = [...new Set(articles.map((article) => article.category))];

    return (
        <aside className="rounded-lg border bg-white p-4">
            <h2 className="mb-4 text-lg font-semibold">Categories</h2>

            <ul className="space-y-2">
                {categories.map((category) => (
                    <li key={category}>
                        <Link
                            href={`/myArticle/${category.toLowerCase()}`}
                            className="text-sm text-gray-700 hover:text-blue-600"
                        >
                            {category}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mt-8">
                <h2 className="mb-4 text-lg font-semibold">Latest Articles</h2>

                <ul className="space-y-3">
                    {articles.slice(0, 3).map((article) => (
                        <li key={article.id}>
                            <Link
                                href={`/myArticle/${article.slug}`}
                                className="text-sm font-medium hover:text-blue-600"
                            >
                                {article.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}