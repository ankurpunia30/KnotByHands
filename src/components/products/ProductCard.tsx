import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Heart } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import AddToCartButton from "@/components/cart/AddToCartButton";

interface ProductCardProps {
    product: Product;
    className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
    const isOutOfStock = product.stock === 0;
    const hasDiscount = product.compare_price && product.compare_price > product.price;
    const discountPct = hasDiscount
        ? Math.round(((product.compare_price! - product.price) / product.compare_price!) * 100)
        : 0;

    return (
        <article
            className={cn(
                "group bg-white rounded-2xl overflow-hidden border border-[var(--border)] hover:shadow-md transition-shadow",
                className
            )}
        >
            {/* Image */}
            <Link href={`/shop/${product.slug}`} className="block relative aspect-square overflow-hidden bg-[var(--muted)]">
                {product.images?.[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">🧶</div>
                )}
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {hasDiscount && (
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            -{discountPct}%
                        </span>
                    )}
                    {product.is_featured && (
                        <span className="bg-[var(--primary)] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            Featured
                        </span>
                    )}
                    {isOutOfStock && (
                        <span className="bg-gray-700 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            Sold Out
                        </span>
                    )}
                </div>
            </Link>

            {/* Info */}
            <div className="p-4">
                {product.category && (
                    <p className="text-xs text-[var(--primary)] font-medium uppercase tracking-wide mb-1">
                        {product.category.name}
                    </p>
                )}
                <Link href={`/shop/${product.slug}`}>
                    <h3 className="font-semibold text-[var(--foreground)] text-sm leading-snug line-clamp-2 hover:text-[var(--primary)] transition-colors mb-2">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex items-center gap-2 mb-3">
                    <span className="text-base font-bold text-[var(--foreground)]">
                        {formatPrice(product.price)}
                    </span>
                    {hasDiscount && (
                        <span className="text-xs text-gray-400 line-through">
                            {formatPrice(product.compare_price!)}
                        </span>
                    )}
                </div>

                <AddToCartButton product={product} disabled={isOutOfStock} />
            </div>
        </article>
    );
}
