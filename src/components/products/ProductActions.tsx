"use client";

import { useState } from "react";
import { ShoppingBag, Check, Minus, Plus, AlertTriangle, MessageCircle } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import type { Product, ProductVariant } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const FREE_SHIPPING_THRESHOLD = 999;

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const { addItem, totalPrice } = useCart();
  const router = useRouter();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const isOutOfStock = (selectedVariant?.stock ?? product.stock) === 0;
  const stockCount = selectedVariant?.stock ?? product.stock;
  const isLowStock = !isOutOfStock && stockCount <= 10;
  const price = product.price + (selectedVariant?.price_modifier ?? 0);

  // Free shipping progress
  const amountNeeded = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);
  const progress = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);
  const alreadyFree = totalPrice >= FREE_SHIPPING_THRESHOLD;

  const variantGroups = product.variants?.reduce<Record<string, ProductVariant[]>>(
    (acc, v) => ({ ...acc, [v.name]: [...(acc[v.name] ?? []), v] }),
    {}
  ) ?? {};

  function handleAddToCart() {
    if (isOutOfStock) return;
    for (let i = 0; i < quantity; i++) addItem(product, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    if (isOutOfStock) return;
    for (let i = 0; i < quantity; i++) addItem(product, selectedVariant);
    router.push("/checkout");
  }

  // WhatsApp pre-filled link
  const ownerPhone = "919876543210";
  const waText = encodeURIComponent(`Hi! I'm interested in "${product.name}" on KnotsByHand. Can you help me?`);
  const waLink = `https://wa.me/${ownerPhone}?text=${waText}`;

  return (
    <div className="flex flex-col gap-5">
      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-[var(--foreground)]">{formatPrice(price)}</span>
        {product.compare_price && product.compare_price > price && (
          <>
            <span className="text-lg text-gray-400 line-through">{formatPrice(product.compare_price)}</span>
            <span className="text-sm font-semibold text-green-600">
              {Math.round(((product.compare_price - price) / product.compare_price) * 100)}% off
            </span>
          </>
        )}
      </div>

      {/* Low stock urgency */}
      {isLowStock && (
        <div className="flex items-center gap-2 text-amber-600 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span className="text-xs font-semibold">Only {stockCount} left in stock — order soon!</span>
        </div>
      )}

      {/* Free shipping progress */}
      <div className="bg-[var(--accent)] rounded-xl px-4 py-3">
        {alreadyFree ? (
          <p className="text-xs font-semibold text-green-700">🎉 You qualify for FREE shipping!</p>
        ) : (
          <>
            <p className="text-xs text-[var(--foreground)] mb-2">
              Add <strong>{formatPrice(amountNeeded)}</strong> more to your cart for <strong>FREE shipping</strong>
            </p>
            <div className="w-full bg-white rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full bg-[var(--primary)] rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        )}
      </div>

      {/* Variant selectors */}
      {Object.entries(variantGroups).map(([groupName, variants]) => (
        <div key={groupName}>
          <p className="text-sm font-semibold text-[var(--foreground)] mb-2">
            {groupName}:{" "}
            <span className="font-normal text-gray-600">{selectedVariant?.value}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                disabled={v.stock === 0}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm border-2 transition-colors",
                  selectedVariant?.id === v.id
                    ? "border-[var(--primary)] bg-[var(--accent)] text-[var(--primary)] font-semibold"
                    : "border-[var(--border)] text-gray-600 hover:border-[var(--primary)]",
                  v.stock === 0 && "opacity-40 cursor-not-allowed line-through"
                )}
              >
                {v.value}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Quantity */}
      <div>
        <p className="text-sm font-semibold text-[var(--foreground)] mb-2">Quantity</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-[var(--border)] rounded-full overflow-hidden">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-[var(--muted)] transition-colors" aria-label="Decrease quantity">
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-4 py-2 font-semibold text-sm min-w-[2.5rem] text-center">{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)} className="px-3 py-2 hover:bg-[var(--muted)] transition-colors" aria-label="Increase quantity">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="text-xs text-gray-500">
            {isOutOfStock ? "Out of stock" : `${stockCount} available`}
          </span>
        </div>
      </div>

      {/* CTA Buttons — desktop */}
      <div className="hidden sm:flex flex-col sm:flex-row gap-3">
        <button onClick={handleBuyNow} disabled={isOutOfStock}
          className="flex-1 py-3.5 rounded-full font-semibold text-sm bg-[var(--foreground)] text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
          Buy Now
        </button>
        <button onClick={handleAddToCart} disabled={isOutOfStock}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-sm border-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
            added ? "bg-green-500 border-green-500 text-white" : "border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
          )}>
          {added ? <><Check className="w-4 h-4" /> Added!</> : <><ShoppingBag className="w-4 h-4" /> Add to Cart</>}
        </button>
      </div>

      {/* WhatsApp ask */}
      <a href={waLink} target="_blank" rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors py-2 border border-[var(--border)] rounded-full hover:border-green-400">
        <MessageCircle className="w-4 h-4" />
        Ask about this product on WhatsApp
      </a>

      {/* Sticky bar — mobile only */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[var(--border)] px-4 py-3 flex gap-3 shadow-xl">
        <button onClick={handleBuyNow} disabled={isOutOfStock}
          className="flex-1 py-3 rounded-full font-semibold text-sm bg-[var(--foreground)] text-white disabled:opacity-50 transition-colors">
          Buy Now
        </button>
        <button onClick={handleAddToCart} disabled={isOutOfStock}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-colors disabled:opacity-50",
            added ? "bg-green-500 text-white" : "bg-[var(--primary)] text-white"
          )}>
          {added ? <><Check className="w-4 h-4" /> Added!</> : <><ShoppingBag className="w-4 h-4" /> Add to Cart</>}
        </button>
      </div>

      {/* Spacer so sticky bar doesn't cover content on mobile */}
      <div className="sm:hidden h-16" />
    </div>
  );
}
