"use client";

import { MY_HOST } from "@/function/myHost";
import axios from "axios";
import { useState } from "react";

type ArticleResponse = {
    resultData: {
        seo_title?: string;
        meta_description?: string;
        slug?: string;
        article_html?: string;
        image_alt_texts?: string[];
        faqs?: {
            question: string;
            answer: string;
        }[]
    },
    image_urls?: string[];
};

export default function ArticleForm() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ArticleResponse | null>(null);
    const [error, setError] = useState("");
    const [changeFile, setChangeFile] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setLoading(true);
        setError("");
        setResult(null);

        const formData = new FormData(e.currentTarget);

        const title = formData.get("title");
        const keyword = formData.get("keyword");
        const content = formData.get("content");
        const tone = formData.get("tone");
        const language = formData.get("language");
        const wordCount = formData.get("wordCount");
        const images = formData.getAll("images");
        formData.append("changeFile", changeFile.toString());
        formData.append("imageUrlsList", JSON.stringify(result?.image_urls ?? []));

        const inputData = {
            title,
            keyword,
            content,
            tone,
            language,
            wordCount,
            images,
            changeFile,
            imageUrlsList: result?.image_urls,
        };
        console.log(inputData);


        try {
            const res = await axios.post(`${MY_HOST}/api/generate-article`, formData);


            const data = res.data;

            console.log(data)

            // if (res.status !== 200 && res.status !== 201) {
            //     throw new Error(data.error || "Failed to generate article");
            // }

            setResult(data);
        } catch (err: any) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
            setChangeFile(false)
        }
    }

    async function handleSaveArticle() {
        try {
            const res = await axios.post(`${MY_HOST}/saveArticle`, result);
            if (res.data.slug) {
                window.open(`/bai-viet/${res.data.slug}`, "_blank");
                setResult(null);
            } else {
                alert("Lưu thất bại!")
            }
        } catch (error) {
            console.error("Error saving article:", error);
            alert("Lưu thất bại!")
        }
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-10">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900">
                    Tạo bài viết
                </h1>

                <p className="mt-2 text-sm text-gray-600">
                    Nhập tiêu đề, nội dung, từ khóa, và hình ảnh để tạo bài viết SEO.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Tiêu đề bài viết
                        </label>
                        <input
                            name="title"
                            type="text"
                            required
                            placeholder="Example: Best Coffee Machines for Small Cafes"
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Từ khóa SEO
                        </label>
                        <input
                            name="keyword"
                            type="text"
                            required
                            placeholder="Example: best coffee machine"
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Nội dung / ghi chú
                        </label>
                        <textarea
                            name="content"
                            required
                            rows={8}
                            placeholder="Add your main ideas, product details, outline, facts, or instructions..."
                            className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Chọn ảnh
                        </label>
                        <input
                            name="images"
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={() => setChangeFile(true)}
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 file:mr-4 file:rounded-lg file:border-0 file:bg-black file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-gray-800"
                        />
                        <p className="mt-2 text-xs text-gray-500">
                            Chọn nhiều hình ảnh.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Loại bài viết
                            </label>
                            <select
                                name="tone"
                                defaultValue="professional"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                            >
                                <option value="professional">Chuyên nghiệp</option>
                                <option value="friendly">Thân thiện</option>
                                <option value="casual">Giản dị</option>
                                <option value="seo">Tối ưu SEO</option>
                                <option value="persuasive">Thuyết phục</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Ngôn ngữ
                            </label>
                            <select
                                name="language"
                                defaultValue="English"
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                            >
                                <option value="Vietnamese">Vietnamese</option>
                                <option value="English">English</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Tổng số từ
                            </label>
                            <input
                                name="wordCount"
                                type="number"
                                min={300}
                                max={3000}
                                defaultValue={1000}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-black focus:ring-2 focus:ring-black/10"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        // disabled={loading}
                        className="w-full rounded-xl bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Generating..." : "Generate Article"}
                    </button>
                </form>

                {error && (
                    <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}
            </div>

            {result && (
                <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm " style={{ fontFamily: "system-ui" }}>
                    <h2 className="text-xl font-bold text-gray-900">
                        {result.resultData.seo_title}
                    </h2>

                    {/* {result.resultData.meta_description && (
                        <p className="mt-3 text-sm text-gray-600">
                            <strong>Meta:</strong> {result.resultData.meta_description}
                        </p>
                    )} */}

                    {/* {result.resultData.slug && (
                        <p className="mt-2 text-sm text-gray-600">
                            <strong>Slug:</strong> {result.resultData.slug}
                        </p>
                    )} */}

                    {result.resultData.article_html && (
                        <article
                            className="prose prose-gray mt-6 max-w-none"
                            dangerouslySetInnerHTML={{ __html: result.resultData.article_html }}
                        />
                    )}

                    {/* {result.resultData.image_alt_texts?.length ? (
                        <div className="mt-6">
                            <h3 className="font-semibold text-gray-900">Image Alt Texts</h3>
                            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
                                {result.resultData.image_alt_texts.map((alt, index) => (
                                    <li key={index}>{alt}</li>
                                ))}
                            </ul>
                        </div>
                    ) : null} */}

                    {result.resultData.faqs?.length ? (
                        <div className="mt-6">
                            <h3 className="font-semibold text-gray-900">FAQs</h3>
                            <div className="mt-3 space-y-3">
                                {result.resultData.faqs.map((faq, index) => (
                                    <div key={index} className="rounded-xl bg-gray-50 p-4">
                                        <p className="font-medium text-gray-900">{faq.question}</p>
                                        <p className="mt-1 text-sm text-gray-700">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    <button
                        onClick={handleSaveArticle}
                        className="mt-6 w-full rounded-xl bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Lưu bài viết
                    </button>
                </div>
            )}
        </div>
    );
}