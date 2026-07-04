"use client";

import { Clock, PhoneCall, Search, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
    const [open, setOpen] = useState(false);

    const showMenu = () => {
        setOpen(true);
    };

    const hideMenu = () => {
        setOpen(false);
    };

    const toggleMenu = () => {
        setOpen((prev) => !prev);
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            {/* Top */}
            <div className="border-t-4 border-neutral-800 bg-gray-50">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-black">
                        <Clock size={18} />
                        <span>8:00 - 17:00</span>
                    </div>

                    <nav className="hidden items-center gap-8 text-sm font-bold text-black lg:flex">
                        <a href="/" className="hover:text-red-500">
                            Trang chủ
                        </a>
                        {/* <a href="#" className="hover:text-red-500">
                            Giới thiệu
                        </a>
                        <a href="#" className="flex items-center gap-1 hover:text-red-500">
                            Sản phẩm <ChevronDown size={14} />
                        </a> */}
                        <a href="/manageArticle" className="hover:text-red-500">
                            Quản lý bài viết
                        </a>
                        {/* <a href="#" className="hover:text-red-500">
                            Báo giá
                        </a> */}
                        <a href="/createPost" className="hover:text-red-500">
                            Tạo bài viết
                        </a>
                    </nav>

                    <button
                        type="button"
                        onClick={toggleMenu}
                        className="flex h-10 w-10 items-center justify-center rounded border border-gray-200 lg:hidden"
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Main header */}
            <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-5">
                <a href="/" className="shrink-0">
                    <div className="text-3xl font-black leading-none sm:text-4xl">
                        <span className="text-neutral-900">BAO BÌ</span>
                    </div>

                    <div className="text-center text-xs font-bold uppercase tracking-wide text-red-500">
                        BaoBi.com
                    </div>
                </a>

                <div className="hidden flex-1 md:block">
                    <div className="relative max-w-lg">
                        <input
                            placeholder="Từ khóa tìm kiếm"
                            className="h-11 w-full border border-gray-300 px-5 pr-12 text-sm outline-none focus:border-red-500"
                        />
                        <Search
                            size={24}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500"
                        />
                    </div>
                </div>

                <div className="ml-auto hidden items-center gap-3 xl:flex">
                    <Hotline text="0987.444.555" phone="0987444555" />
                    <Hotline text="0974.777.666" phone="0974777666" />

                    <a
                        href="#"
                        className="rounded bg-red-500 px-5 py-3 text-sm font-bold text-white hover:bg-red-600"
                    >
                        Báo giá
                    </a>
                </div>
            </div>

            {/* Mobile overlay */}
            {open && (
                <button
                    type="button"
                    onClick={hideMenu}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    aria-label="Close menu overlay"
                />
            )}

            {/* Mobile menu */}
            <aside
                className={`fixed right-0 top-0 z-50 h-screen w-[82%] max-w-sm bg-white shadow-2xl transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between border-b px-4 py-4">
                    <div>
                        <div className="text-2xl font-black leading-none">
                            <span className="text-neutral-900">BAO BÌ</span>
                        </div>
                        <div className="text-xs font-bold uppercase tracking-wide text-red-500">
                            BaoBi.com
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={hideMenu}
                        className="flex h-10 w-10 items-center justify-center rounded border border-gray-200"
                        aria-label="Close menu"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="space-y-1 px-4 py-4">
                    <MobileLink href="/" text="Trang chủ" onClick={hideMenu} />
                    {/* <MobileLink href="#" text="Giới thiệu" onClick={hideMenu} />
                    <MobileLink href="#" text="Sản phẩm" hasArrow onClick={hideMenu} /> */}
                    <MobileLink href="/manageArticle" text="Quản lý bài viết" onClick={hideMenu} />
                    {/* <MobileLink href="#" text="Báo giá" onClick={hideMenu} /> */}
                    <MobileLink
                        href="/createPost"
                        text="Tạo bài viết"
                        onClick={hideMenu}
                    />

                    <div className="pt-4">
                        <div className="relative">
                            <input
                                placeholder="Từ khóa tìm kiếm"
                                className="h-11 w-full border border-gray-300 px-4 pr-12 text-sm outline-none focus:border-red-500"
                            />
                            <Search
                                size={22}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500"
                            />
                        </div>
                    </div>

                    <div className="space-y-3 pt-4">
                        <Hotline text="0987.444.555" phone="0987444555" />
                        <Hotline text="0974.777.666" phone="0974777666" />
                    </div>

                    <button
                        type="button"
                        onClick={hideMenu}
                        className="mt-4 w-full rounded bg-red-500 px-5 py-3 text-sm font-bold text-white hover:bg-red-600"
                    >
                        Đóng menu
                    </button>
                </div>
            </aside>
        </header>
    );
}

function Hotline({ text, phone }: { text: string; phone: string }) {
    return (
        <a
            href={`tel:${phone}`}
            className="flex items-center justify-center gap-2 rounded bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700"
        >
            <PhoneCall size={21} />
            {text}
        </a>
    );
}

function MobileLink({
    href,
    text,
    hasArrow = false,
    onClick,
}: {
    href: string;
    text: string;
    hasArrow?: boolean;
    onClick: () => void;
}) {
    return (
        <a
            href={href}
            onClick={onClick}
            className="flex items-center justify-between rounded px-3 py-3 text-sm font-bold text-gray-800 hover:bg-gray-100 hover:text-red-500"
        >
            {text}
            {hasArrow && <ChevronDown size={16} />}
        </a>
    );
}