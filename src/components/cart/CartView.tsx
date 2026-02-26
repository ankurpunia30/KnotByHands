"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/utils";
import CartItemList from "@/components/cart/CartItemList";

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_COST = 79;

export default function CartView() {
  const { items, totalPrice, clearCart } = useCart();

  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD || totalPrice === 0 ? 0 : SHIPPING_COST;
  const orderTotal = totalPrice + shipping;
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - totalPrice;

  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center px-4">
        <ShoppingBag className="w-16 h-16 text-gray-200 mb-5" />
        <h2 className="text-xl font-bold text-[var(--foreground)] mb-2">Your cart is empty</h2>
        <p className="text-sm text-gray-500 mb-7">Looks like you haven&apos;t added anything yet.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white px-7 py-3 rounded-full font-semibold text-sm transition-colors"
        >
          Start Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[var(--foreground)]">
          Your Cart <span className="text-base font-normal text-gray-400">({items.length} {items.length === 1 ? "item" : "items"})</span>
        </h1>
        <button onClick={clearCart} className="text-xs text-gray-400 hover:text-red-500 transition-colors">
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[var(--border)] px-6">
          <CartItemList />
        </div>

        {/* Order summary */}
        <div className="flex flex-col gap-4">
          {/* Free shipping nudge */}
          {totalPrice > 0 && amountToFreeShipping > 0 && (
            <div className="bg-[var(--accent)] rounded-2xl p-4 flex items-start gap-3">
              <Tag className="w-4 h-4 text-[var(--primary)] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-[var(--foreground)]">
                Add <strong>{formatPrice(amountToFreeShipping)}</strong> more for <strong>FREE shipping!</strong>
              </p>
            </div>
          )}

          {/* Summary card */}
          <div className="bg-white rounded-2xl border border-[var(--border)] p-6 flex flex-col gap-4">
            <h2 className="font-bold text-[var(--foreground)]">Order Summary</h2>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600 font-medium">FREE</span> : formatPrice(shipping)}</span>
              </div>
              <div className="border-t border-[var(--border)] pt-3 flex justify-between font-bold text-[var(--foreground)] text-base">
                <span>Total</span>
                <span>{formatPrice(orderTotal)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white py-3.5 rounded-full font-semibold text-sm transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/shop" className="text-center text-xs text-gray-500 hover:text-[var(--primary)] transition-colors">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
