"use client";

import Link from "next/link";
import {
    AudioLines,
    BookOpen,
    ChevronDown,
    ChevronUp,
    Heart,
    House,
    LayoutGrid,
    ListMusic,
    Menu,
    Mic2,
    Music2,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
    const pathname = usePathname();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isCategoryOpen, setIsCategoryOpen] = useState(true);
    const categories = [
        { name: "All", icon: LayoutGrid },
        { name: "Music", icon: Music2 },
        { name: "Podcasts", icon: Mic2 },
        { name: "Audiobooks", icon: BookOpen },
    ];
    const mobileLinks = [
        { name: "Home", href: "/", icon: House },
        { name: "Browse", href: "/browse", icon: LayoutGrid },
        { name: "Playlists", href: "/playlists", icon: ListMusic },
        { name: "Liked Songs", href: "/liked-songs", icon: Heart },
    ];

    return (
        <header className="border-b border-white/10 bg-[#101014] text-white">
            <div className="mx-auto flex h-17 items-center gap-4 px-4 sm:h-19 md:gap-8 md:px-8 xl:px-17">
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2.5 rounded-xl px-2 py-1 transition-colors duration-300 ease-out sm:gap-3"
                    aria-label="MTune home"
                >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-violet-600 sm:size-11">
                        <AudioLines size={23} strokeWidth={2.5} />
                    </span>
                    <span className="font-heading text-xl font-bold tracking-[-0.04em] sm:text-2xl">MTune</span>
                </Link>

                <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
                    <Link
                        href="/"
                        className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 ${
                            pathname === "/"
                                ? "bg-violet-950/80 text-white"
                                : "text-zinc-300"
                        }`}
                        aria-current={pathname === "/" ? "page" : undefined}
                    >
                        <House size={20} className="text-violet-300" />
                        Home
                    </Link>
                    <Link
                        href="/browse"
                        className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 ${
                            pathname === "/browse"
                                ? "bg-violet-900/70 text-violet-200"
                                : "text-zinc-300"
                        }`}
                        aria-current={pathname === "/browse" ? "page" : undefined}
                    >
                        <LayoutGrid size={20} />
                        Browse
                    </Link>
                    <Link
                        href="/playlists"
                        className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 ${
                            pathname === "/playlists"
                                ? "bg-violet-950/80 text-white"
                                : "text-zinc-300"
                        }`}
                        aria-current={pathname === "/playlists" ? "page" : undefined}
                    >
                        <ListMusic size={20} />
                        Playlists
                    </Link>
                    <Link
                        href="/liked-songs"
                        className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 ${
                            pathname === "/liked-songs"
                                ? "bg-violet-950/80 text-white"
                                : "text-zinc-300"
                        }`}
                        aria-current={pathname === "/liked-songs" ? "page" : undefined}
                    >
                        <Heart size={20} />
                        Liked Songs
                    </Link>
                </nav>

                <div className="ml-auto flex shrink-0 items-center gap-2">
                    <div className="hidden items-center gap-1 sm:gap-2 lg:flex">
                        <Link
                            href="/login"
                            className="rounded-full px-3 py-2.5 font-semibold text-zinc-200 transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 sm:px-4"
                        >
                            Log in
                        </Link>
                        <Link
                            href="/register"
                            className="rounded-full bg-violet-600 px-4 py-2.5 font-semibold text-white transition-colors duration-300 ease-out hover:bg-violet-500 sm:px-5"
                        >
                            Sign up
                        </Link>
                    </div>

                    <Sheet>
                        <SheetTrigger
                            aria-label="Open menu"
                            className="flex size-9 items-center justify-center rounded-xl text-zinc-200 transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 lg:hidden"
                        >
                            <Menu size={23} />
                        </SheetTrigger>

                        <SheetContent
                            side="left"
                            className="w-[85vw] overflow-y-auto border-white/10 bg-[#15151b] p-0 text-white sm:max-w-sm"
                        >
                            <SheetHeader className="border-b border-white/10 px-6 py-5">
                                <SheetTitle className="flex items-center gap-3 font-heading text-xl font-bold text-white">
                                    <span className="flex size-10 items-center justify-center rounded-xl bg-violet-600">
                                        <AudioLines size={22} strokeWidth={2.5} />
                                    </span>
                                    MTune
                                </SheetTitle>
                            </SheetHeader>

                            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4">
                                {mobileLinks.map((link) => {
                                    const Icon = link.icon;
                                    const isActive = pathname === link.href;

                                    return (
                                        <SheetClose
                                            key={link.href}
                                            nativeButton={false}
                                            render={
                                                <Link
                                                    href={link.href}
                                                    aria-current={isActive ? "page" : undefined}
                                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 ${
                                                        isActive
                                                            ? link.href === "/browse"
                                                                ? "bg-violet-900/70 text-violet-200"
                                                                : "bg-violet-950/80 text-white"
                                                            : "text-zinc-300"
                                                    }`}
                                                />
                                            }
                                        >
                                            <Icon size={20} />
                                            {link.name}
                                        </SheetClose>
                                    );
                                })}
                            </nav>

                            <div className="mt-4 px-6 text-xs font-bold tracking-[0.16em] text-zinc-500">
                                LISTEN
                            </div>
                            <div className="flex flex-col gap-1 px-4">
                                {categories.slice(1).map((category) => {
                                    const Icon = category.icon;
                                    const isSelected = selectedCategory === category.name;

                                    return (
                                        <SheetClose
                                            key={category.name}
                                            render={
                                                <button
                                                    type="button"
                                                    aria-pressed={isSelected}
                                                    onClick={() => setSelectedCategory(category.name)}
                                                    className={`flex items-center gap-3 rounded-xl cursor-pointer px-4 py-3 text-left font-semibold transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 ${
                                                        isSelected
                                                            ? "bg-violet-950/80 text-white"
                                                            : "text-zinc-300"
                                                    }`}
                                                />
                                            }
                                        >
                                            <Icon size={20} />
                                            {category.name}
                                        </SheetClose>
                                    );
                                })}
                            </div>

                            <div className="mt-auto border-t border-white/10 p-4">
                                <div className="flex flex-col gap-2">
                                    <SheetClose
                                        nativeButton={false}
                                        render={
                                            <Link
                                                href="/login"
                                                className="rounded-xl bg-zinc-500/10 px-4 py-3 text-center font-semibold text-zinc-200 transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100"
                                            />
                                        }
                                    >
                                        Log in
                                    </SheetClose>
                                    <SheetClose
                                        nativeButton={false}
                                        render={
                                            <Link
                                                href="/register"
                                                className="rounded-xl bg-violet-600 px-4 py-3 text-center font-semibold text-white transition-colors duration-300 ease-out hover:bg-violet-500"
                                            />
                                        }
                                    >
                                        Sign up
                                    </SheetClose>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>

                    {!isCategoryOpen && (
                        <button
                            type="button"
                            aria-label="Show categories"
                            aria-controls="category-bar"
                            aria-expanded={isCategoryOpen}
                            onClick={() => setIsCategoryOpen(true)}
                            className="flex size-9 items-center justify-center rounded-full text-zinc-400 transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                        >
                            <ChevronDown size={20} />
                        </button>
                    )}
                </div>
            </div>
            <div
                id="category-bar"
                aria-hidden={!isCategoryOpen}
                inert={!isCategoryOpen}
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isCategoryOpen ? "max-h-14 translate-y-0 opacity-100" : "max-h-0 -translate-y-2 opacity-0"
                }`}
            >
                <div className="mx-auto flex h-14 items-center gap-1 px-4 sm:px-8 xl:px-17">
                    <div
                        role="group"
                        aria-label="Filter by content type"
                        className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto"
                    >
                        {categories.map((category) => {
                            const isSelected = selectedCategory === category.name;
                            const Icon = category.icon;

                            return (
                                <button
                                    key={category.name}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => setSelectedCategory(category.name)}
                                    className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ease-out ${
                                        isSelected
                                            ? "bg-violet-600 text-white hover:bg-violet-500"
                                            : "text-zinc-400 hover:bg-violet-950/40 hover:text-violet-100"
                                    }`}
                                >
                                    <Icon size={16} strokeWidth={2.25} />
                                    {category.name}
                                </button>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        aria-label="Hide categories"
                        aria-controls="category-bar"
                        aria-expanded={isCategoryOpen}
                        onClick={() => setIsCategoryOpen(false)}
                        className="flex size-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors duration-300 ease-out hover:bg-violet-950/40 hover:text-violet-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    >
                        <ChevronUp size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
}
