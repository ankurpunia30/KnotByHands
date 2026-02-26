import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts, getCategories } from "@/lib/products";
import type { ShopFilters } from "@/types";
import ShopFiltersBar from "@/components/shop/ShopFiltersBar";
import ProductGrid from "@/components/shop/ProductGrid";

export const metadata: Metadata = {
    title: "Shop",
    description: "Browse all handmade crochet products — bags, home décor, toys, accessories and more.",
};

interface ShopPageProps {
    searchParams: Promise<{
        category?: string;
        sort?: string;
        search?: string;
        minPrice?: string;
        maxPrice?: string;
    }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
    const params = await searchParams;

    const filters: ShopFilters = {
        category: params.category,
        search: params.search,
        sortBy: params.sort as ShopFilters["sortBy"],
        minPrice: params.minPrice ? Number(params.minPrice) : undefined,
        maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    };

    const [products, categories] = await Promise.all([
        getProducts(filters),
        getCategories(),
    ]);

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Suspense fallback={<div className="h-24 bg-white border-b border-[var(--border)]" />}>
                <ShopFiltersBar categories={categories} />
            </Suspense>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--foreground)]">
                            {params.category
                                ? categories.find((c) => c.slug === params.category)?.name ?? "Products"
                                : "All Products"}
                        </h1>
                        <p className="text-sm text-gray-500 mt-0.5">
                            {products.length} {products.length === 1 ? "product" : "products"} found
                        </p>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                    <ProductGrid products={products} />
                </div>
            </div>
        </div>
    );
}
