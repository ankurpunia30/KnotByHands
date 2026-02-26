import type { Product } from "@/types";
import ProductCard from "@/components/products/ProductCard";
import { PackageSearch } from "lucide-react";
import Link from "next/link";

interface ProductGridProps {
    products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
                <PackageSearch className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                    No products found
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                    Try adjusting your filters or search term.
                </p>
                <Link
                    href="/shop"
                    className="text-sm font-medium text-[var(--primary)] hover:underline"
                >
                    Clear all filters
                </Link>
            </div>
        );
    }

    return (
        <>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </>
    );
}
