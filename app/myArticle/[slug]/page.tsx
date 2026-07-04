import { MY_HOST } from "@/function/myHost";
import { Metadata } from "next";
import axios from "axios";

import { articles } from "@/components/sidebar";
import { notFound } from "next/navigation";
import { cache } from "react";

type Props = {
    params: Promise<{ slug: string }>
}


const getPost = cache(async (slug: string) => {
    const { data } = await axios.get(`${MY_HOST}/article/${slug}`)
    console.log("DATA: ", data)
    return data
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const data = await getPost(slug)
    return {
        title: data.seo_title,
        description: data.meta_description,
    }
}

export default async function Page({ params }: Props) {
    const { slug } = await params
    const data = await getPost(slug)
    return (
        <main style={{ padding: 10 }}>
            <h1 style={{ fontSize: "25px", fontWeight: "800", color: "#111", marginTop: "24px", marginBottom: "12px", fontFamily: "system-ui", textAlign: 'center', textTransform: "capitalize" }}>{data.seo_title}</h1>
            <div dangerouslySetInnerHTML={{ __html: data.article_html }}></div>
            <div className="border-t border-gray-200 py-8 mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Câu hỏi thường gặp</h3>
                <div className="space-y-4">
                    {JSON.parse(data.faqs).map((faq: any, index: number) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold text-gray-800 mb-2">{faq.question}</h4>
                            <p className="text-gray-700">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}

// app/blog/[slug]/page.tsx



// type PageProps = {
//     params: Promise<{
//         slug: string;
//     }>;
// };

// export default async function ArticlePage({ params }: PageProps) {
//     const { slug } = await params;

//     const article = articles.find((article) => article.slug === slug);

//     if (!article) {
//         notFound();
//     }

//     return (
//         <main className="mx-auto max-w-3xl px-4 py-10 flex flex-col flex-1 h-full">
//             <p className="mb-2 text-sm text-gray-500">
//                 {article.category} · {article.date}
//             </p>

//             <h1 className="mb-4 text-4xl font-bold">{article.title}</h1>

//             <p className="text-lg text-gray-700">{article.description}</p>
//         </main>
//     );
// }