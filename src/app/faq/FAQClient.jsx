"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, X, Search } from "lucide-react";

export function FAQClient({ items = [] }) {
    const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [searchQuery, setSearchQuery] = useState("");
    const [openIndex, setOpenIndex] = useState(0);

    const categories = useMemo(() => {
        const unique = Array.from(new Set(items.map((item) => item.category)));
        return ["ALL", ...unique];
    }, [items]);

    const filteredItems = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return items.filter((item) => {
            const matchesCategory = selectedCategory === "ALL" || item.category === selectedCategory;
            const matchesSearch =
                !q ||
                item.question.toLowerCase().includes(q) ||
                item.answer.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });
    }, [items, selectedCategory, searchQuery]);

    const toggleItem = (idx) => {
        setOpenIndex((prev) => (prev === idx ? -1 : idx));
    };

    return (
        <main className="w-full min-h-screen pt-36 sm:pt-40 pb-24 font-poppins relative overflow-x-clip bg-slate-50 text-slate-900">
            {/* Subtle Ambient Radial Glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

            <div className="max-w-[1260px] mx-auto px-5 xl:px-0 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left Column: Title + Book a Call Card */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
                        <div className="space-y-3">
                            <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                                <span>FAQs</span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-josefin-sans tracking-tight text-slate-900 leading-[1.12]">
                                Frequently Asked Questions
                            </h1>
                        </div>

                        {/* Book a Call Card */}
                        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.08)] p-7 sm:p-8 space-y-5 max-w-md">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 shadow-md">
                                <Image
                                    src="/5.jpeg"
                                    alt="HMA Associates Engineering Consultation"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="space-y-2">
                                <h2 className="text-xl sm:text-2xl font-semibold font-josefin-sans text-slate-900 leading-snug">
                                    Book a 15 min call
                                </h2>
                                <p className="text-sm text-slate-500 leading-relaxed text-left!">
                                    If you have any questions about solar sizing, NEPRA net metering, or MEP services, book a free consultation with our engineers.
                                </p>
                            </div>

                            <Link
                                href="/quotation"
                                className="w-full py-3.5 px-6 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-sm flex items-center justify-center shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
                            >
                                Book a Free Call
                            </Link>
                        </div>

                        {/* Subtle Search & Category Filter */}
                        <div className="space-y-3 max-w-md pt-2">
                            <div className="relative">
                                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setOpenIndex(0);
                                    }}
                                    placeholder="Search questions..."
                                    className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 text-xs focus:outline-none focus:border-primary transition-colors shadow-xs"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        aria-label="Clear search"
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 min-w-0 min-h-0"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => {
                                            setSelectedCategory(cat);
                                            setOpenIndex(0);
                                        }}
                                        className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer min-h-0 min-w-0 ${
                                            selectedCategory === cat
                                                ? "bg-slate-900 text-white"
                                                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                                        }`}
                                    >
                                        {cat === "ALL" ? "All" : cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Clean Stacked Accordion Cards */}
                    <section aria-label="Frequently Asked Questions List" className="lg:col-span-7 space-y-3.5">
                        {filteredItems.length > 0 ? (
                            filteredItems.map((item, idx) => {
                                const isOpen = openIndex === idx;
                                return (
                                    <article
                                        key={item.question}
                                        className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_-8px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-slate-300"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleItem(idx)}
                                            aria-expanded={isOpen}
                                            className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                                        >
                                            <h2 className="text-[15px] sm:text-base leading-snug font-semibold font-poppins text-slate-900">
                                                {item.question}
                                            </h2>
                                            <span className="text-slate-700 shrink-0">
                                                {isOpen ? (
                                                    <X className="w-4 h-4" />
                                                ) : (
                                                    <Plus className="w-4 h-4" />
                                                )}
                                            </span>
                                        </button>

                                        {/* Keep answer in SSR DOM via CSS grid transition for crawler indexability */}
                                        <div
                                            className={`grid transition-all duration-200 ease-out ${
                                                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                            }`}
                                        >
                                            <div className="overflow-hidden">
                                                <p className="px-6 pb-5 pt-0 text-sm text-slate-500 leading-relaxed text-left!">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })
                        ) : (
                            <div className="text-center py-12 rounded-2xl bg-white border border-slate-200 space-y-3">
                                <p className="text-sm font-medium text-slate-700">No matching questions found.</p>
                                <button
                                    onClick={() => {
                                        setSearchQuery("");
                                        setSelectedCategory("ALL");
                                        setOpenIndex(0);
                                    }}
                                    className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}
