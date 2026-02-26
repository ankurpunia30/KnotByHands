import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types";

interface CategoryGridProps {
    categories: Category[];
}

const categoryEmojis: Record<string, string> = {
    bags: "👜",
    "home-decor": "🏡",
    toys: "🧸",
    accessories: "🎀",
    clothing: "🧥",
};

// Fallback static categories if DB is empty
const fallbackCategories = [
    { id: "1", name: "Bags & Purses", slug: "bags", description: "Tote bags, sling bags & more" },
    { id: "2", name: "Home Décor", slug: "home-decor", description: "Planters, baskets & wall art" },
    { id: "3", name: "Toys & Amigurumi", slug: "toys", description: "Cute crocheted stuffed toys" },
    { id: "4", name: "Accessories", slug: "accessories", description: "Headbands, scrunchies & more" },
];

export default function CategoryGrid({ categories }: CategoryGridProps) {
    const displayCategories = categories.length ? categories : fallbackCategories;

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-wider mb-1">
                        Browse by
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
                        Shop by Category
                    </h2>
                </div>
                <Link
                    href="/shop"
                    className="hidden sm:flex items-center gap-1 text-sm font-medium text-[var(--primary)] hover:underline"
                >
                    View all <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {displayCategories.map((cat) => (
                    <Link
                        key={cat.id}
                        href={`/shop?category=${cat.slug}`}
                        className="group relative bg-[var(--muted)] rounded-2xl p-6 text-center hover:bg-[var(--accent)] transition-colors border border-[var(--border)] hover:border-[var(--primary)]"
                    >
                        <div className="text-4xl mb-3">
                            {categoryEmojis[cat.slug] ?? "🧶"}
                        </div>
                        <h3 className="font-semibold text-sm text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">
                            {cat.name}
                        </h3>
                        {cat.description && (
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{cat.description}</p>
                        )}
                    </Link>
                ))}
            </div>

            <div className="mt-4 sm:hidden text-center">
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)] hover:underline"
                >
                    View all products <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </section>
    );
}
