// app/sitemap.ts

import { MY_HOST } from "@/function/myHost";
import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const apiUrl = process.env.NEXT_PUBLIC_API_URL || MY_HOST;

async function getPosts() {
    const res = await fetch(`${apiUrl}/getAllSlugs`, {
        next: {
            revalidate: 3600,
        },
    });

    return res.json();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getPosts();

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: baseUrl + "/home",
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 0.9,
        },
        ...posts.map((post: { slug: string; updatedAt: string }) => ({
            url: `${baseUrl}/bai-viet/${post.slug}`,
            lastModified: new Date(post.updatedAt),
            changeFrequency: "weekly" as const,
            priority: 0.7,
        })),
    ];
}