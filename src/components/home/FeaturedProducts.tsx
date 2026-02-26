import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";

interface FeaturedProductsProps {
    products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
    if (!products.length) {
        return (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center py-20 bg-[var(--muted)] rounded-2xl">
                    <div className="text-6xl mb-4">🧶</div>
                    <h2 className="text-xl font-semibold text-[var(--foreground)] mb-2">Products Coming Soon!</h2>
                    <p className="text-gray-500 text-sm">Check back soon for our handmade creations.</p>
                </div>
            </section>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-wider mb-1">
                        Handpicked for you
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
                        Featured Products
                    </h2>
                </div>
                <Link
                    href="/shop"
                    className="hidden sm:flex items-center gap-1 text-sm font-medium text-[var(--primary)] hover:underline"
                >
                    View all <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            <div className="mt-8 sm:hidden text-center">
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
