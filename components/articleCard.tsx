'use client'
import { MY_HOST } from "@/function/myHost";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ArticleList() {

    const [articles, setArticles] = useState<any>([]);
    useEffect(() => {
        const getAll = async () => {
            const res = await fetch(`${MY_HOST}/get5Articles`);
            const data = await res.json();
            setArticles(data);
        }
        getAll();
    }, [])

    return (
        <section className="bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Bài viết mới nhất
                    </h2>
                    <p className="mt-2 text-slate-600">
                        Tổng hợp các bài viết nổi bật và nội dung mới được cập nhật.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article: any) => (
                        <article
                            key={article.id}
                            className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                                <img src={JSON.parse(article.image_url)[0]} style={{ width: "100%", height: "auto", aspectRatio: "16/10", objectFit: "cover" }} />
                            </div>

                            <div className="p-5">
                                <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">
                                    {article.seo_title}
                                </h3>

                                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                                    {article.meta_description}
                                </p>

                                <Link href={`/bai-viet/${article.slug}`} className="mt-5 inline-flex items-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                                    Xem chi tiết
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}