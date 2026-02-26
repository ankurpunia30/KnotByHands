"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";

interface ShopFiltersBarProps {
    categories: Category[];
}

const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
    { value: "popular", label: "Most Popular" },
];

export default function ShopFiltersBar({ categories }: ShopFiltersBarProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const activeCategory = searchParams.get("category") ?? "";
    const activeSort = searchParams.get("sort") ?? "newest";
    const activeSearch = searchParams.get("search") ?? "";

    function updateParam(key: string, value: string) {
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        router.push(`/shop?${params.toString()}`);
    }

    function clearAll() {
        router.push("/shop");
    }

    const hasFilters = activeCategory || activeSearch || activeSort !== "newest";

    return (
        <div className="bg-white border-b border-[var(--border)] sticky top-16 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                {/* Search + Sort row */}
                <div className="flex gap-3 items-center mb-3">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="search"
                            placeholder="Search products..."
                            defaultValue={activeSearch}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    updateParam("search", (e.target as HTMLInputElement).value);
                                }
                            }}
                            className="w-full pl-9 pr-4 py-2 text-sm border border-[var(--border)] rounded-full focus:outline-none focus:border-[var(--primary)] bg-[var(--muted)]"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <SlidersHorizontal className="w-4 h-4 text-gray-500 hidden sm:block" />
                        <select
                            value={activeSort}
                            onChange={(e) => updateParam("sort", e.target.value)}
                            className="text-sm border border-[var(--border)] rounded-full px-3 py-2 bg-[var(--muted)] focus:outline-none focus:border-[var(--primary)]"
                        >
                            {sortOptions.map((o) => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                        </select>

                        {hasFilters && (
                            <button
                                onClick={clearAll}
                                className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-500 border border-[var(--border)] rounded-full px-3 py-2 transition-colors"
                            >
                                <X className="w-3 h-3" /> Clear
                            </button>
                        )}
                    </div>
                </div>

                {/* Category pills */}
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    <button
                        onClick={() => updateParam("category", "")}
                        className={cn(
                            "flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors border",
                            !activeCategory
                                ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                                : "border-[var(--border)] text-gray-600 hover:border-[var(--primary)]"
                        )}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => updateParam("category", cat.slug)}
                            className={cn(
                                "flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors border",
                                activeCategory === cat.slug
                                    ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                                    : "border-[var(--border)] text-gray-600 hover:border-[var(--primary)]"
                            )}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
