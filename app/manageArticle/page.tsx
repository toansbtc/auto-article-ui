"use client";

import { Trash2, Eye, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MY_HOST } from "@/function/myHost";

let dataPost: any[] = []
export default function ManagePostsPage() {
    const [posts, setPosts] = useState<any[]>([]);
    const [search, setSearch] = useState("");


    const getAllPosts = async () => {
        const res = await fetch(`${MY_HOST}/getAllArticles`);
        const data = await res.json();
        setPosts(data);
        dataPost = data;
    };

    useEffect(() => {
        getAllPosts();
    }, []);

    const filteredPosts = posts.filter((post) =>
        post.seo_title?.toLowerCase().includes(search.toLowerCase())
    );

    const getImage = (imageUrl: string) => {
        try {
            return JSON.parse(imageUrl)?.[0] || "";
        } catch {
            return "";
        }
    };

    async function handleDeletePost(slug: any): Promise<void> {
        if (confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
            // const res = await fetch(`${MY_HOST}/deleteArticle/${slug}`, {
            //     method: "DELETE",
            // });

            const newData = posts.filter((post) => post.slug !== slug);
            console.log("newData", newData);
            setPosts(newData);
            dataPost = newData;
        }
    }



    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="mx-auto max-w-7xl space-y-6">
                <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Quản lý bài viết
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Xem, chỉnh sửa và quản lý các bài viết đã đăng.
                        </p>
                    </div>

                    <Link
                        href="/createPost"
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        Thêm bài viết
                    </Link>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                    <Search size={20} className="text-slate-400" />
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            if (e.target.value === "") {
                                console.log("dataPost", dataPost);
                                setPosts(dataPost);
                            } else {

                                const filteredPosts = dataPost.filter((post) =>
                                    post.seo_title.toLowerCase().includes(e.target.value.toLowerCase())
                                );
                                setPosts(filteredPosts);
                            }
                        }}
                        placeholder="Tìm kiếm theo tiêu đề bài viết..."
                        className="w-full text-sm text-slate-700 outline-none"
                    />
                </div>

                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] border-collapse">
                            <thead className="bg-slate-100">
                                <tr className="text-left text-sm text-slate-600">
                                    <th className="px-5 py-4 font-semibold">Ảnh</th>
                                    <th className="px-5 py-4 font-semibold">Tiêu đề</th>
                                    <th className="px-5 py-4 font-semibold">Mô tả</th>
                                    <th className="px-5 py-4 font-semibold">Cập nhật</th>
                                    <th className="px-5 py-4 text-right font-semibold">
                                        Hành động
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredPosts.map((post) => (
                                    <tr
                                        key={post.id}
                                        className="border-t border-slate-100 transition hover:bg-slate-50"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="h-20 w-28 overflow-hidden rounded-xl bg-slate-100">
                                                <img
                                                    src={getImage(post.image_url)}
                                                    alt={post.seo_title}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        </td>

                                        <td className="max-w-[260px] px-5 py-4">
                                            <h2 className="line-clamp-2 font-semibold text-slate-900">
                                                {post.seo_title}
                                            </h2>
                                            <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                Đã đăng
                                            </span>
                                        </td>

                                        <td className="max-w-[360px] px-5 py-4">
                                            <p className="line-clamp-2 text-sm leading-6 text-slate-500">
                                                {post.meta_description}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-slate-500">
                                            {post.updatedAt.split('T')[0] || "Chưa có"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={`/bai-viet/${post.slug}`}
                                                    className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                                                >
                                                    <Eye size={16} />
                                                    Xem
                                                </Link>

                                                <button
                                                    onClick={() => handleDeletePost(post.slug)}
                                                    className="flex items-center justify-center rounded-xl bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredPosts.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-5 py-10 text-center text-sm text-slate-500"
                                        >
                                            Không tìm thấy bài viết nào.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}