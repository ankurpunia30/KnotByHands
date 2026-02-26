"use client";

import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import type { Product, ProductVariant } from "@/types";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
    product: Product;
    variant?: ProductVariant;
    disabled?: boolean;
    size?: "sm" | "md";
}

export default function AddToCartButton({
    product,
    variant,
    disabled,
    size = "sm",
}: AddToCartButtonProps) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);

    function handleAdd() {
        if (disabled || added) return;
        addItem(product, variant);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    }

    return (
        <button
            onClick={handleAdd}
            disabled={disabled}
            className={cn(
                "w-full flex items-center justify-center gap-2 rounded-full font-semibold transition-colors",
                size === "sm" ? "py-2 text-xs" : "py-3 text-sm",
                disabled
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : added
                        ? "bg-green-500 text-white"
                        : "bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white"
            )}
        >
            {added ? (
                <>
                    <Check className="w-3.5 h-3.5" />
                    Added!
                </>
            ) : (
                <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    {disabled ? "Out of Stock" : "Add to Cart"}
                </>
            )}
        </button>
    );
}
