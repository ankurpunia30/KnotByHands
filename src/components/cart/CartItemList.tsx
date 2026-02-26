"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/utils";

export default function CartItemList() {
  const { items, removeItem, updateQuantity } = useCart();

  if (!items.length) return null;

  return (
    <div className="flex flex-col divide-y divide-[var(--border)]">
      {items.map((item) => {
        const key = item.variant?.id ?? item.product.id;
        const price = item.product.price + (item.variant?.price_modifier ?? 0);

        return (
          <div key={key} className="flex gap-4 py-5">
            {/* Image */}
            <Link href={`/shop/${item.product.slug}`} className="flex-shrink-0">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-[var(--muted)] relative">
                {item.product.images?.[0] ? (
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">🧶</div>
                )}
              </div>
            </Link>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <Link href={`/shop/${item.product.slug}`}>
                <h3 className="text-sm font-semibold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors line-clamp-2">
                  {item.product.name}
                </h3>
              </Link>
              {item.variant && (
                <p className="text-xs text-gray-500 mt-0.5">
                  {item.variant.name}: {item.variant.value}
                </p>
              )}
              <p className="text-sm font-bold text-[var(--foreground)] mt-1">{formatPrice(price)}</p>

              {/* Qty + Remove */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center border border-[var(--border)] rounded-full overflow-hidden text-sm">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variant?.id)}
                    className="px-3 py-1.5 hover:bg-[var(--muted)] transition-colors"
                    aria-label="Decrease"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-3 py-1.5 font-medium min-w-[2rem] text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variant?.id)}
                    className="px-3 py-1.5 hover:bg-[var(--muted)] transition-colors"
                    aria-label="Increase"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.product.id, item.variant?.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Line total */}
            <div className="flex-shrink-0 text-right">
              <p className="text-sm font-bold text-[var(--foreground)]">
                {formatPrice(price * item.quantity)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
