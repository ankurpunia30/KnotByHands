"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Package, Mail, MessageCircle, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { CartItem, Customer } from "@/types";

interface OrderDetails {
  order_number: string;
  order_id: string;
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export default function OrderConfirmationView() {
  const searchParams = useSearchParams();
  const orderNum = searchParams.get("order");
  const [order, setOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("pending_order");
    if (stored) {
      setOrder(JSON.parse(stored));
      sessionStorage.removeItem("pending_order");
    }
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-5" />
      <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">Order Placed! 🎉</h1>
      <p className="text-gray-500 text-sm mb-1">
        Thank you{order?.customer?.name ? `, ${order.customer.name}` : ""}! Your order has been received.
      </p>
      {orderNum && (
        <div className="inline-block bg-[var(--accent)] text-[var(--primary)] font-mono font-bold px-4 py-2 rounded-full text-sm mt-2 mb-8">
          Order #{orderNum}
        </div>
      )}

      {/* What's next */}
      <div className="bg-white border border-[var(--border)] rounded-2xl p-6 text-left mb-6">
        <h2 className="font-bold text-[var(--foreground)] mb-4">What happens next?</h2>
        <div className="flex flex-col gap-4">
          {[
            { icon: Mail, text: `Invoice will be sent to ${order?.customer?.email ?? "your email"}` },
            { icon: MessageCircle, text: "You'll also get a WhatsApp update on your order status" },
            { icon: Package, text: "We'll dispatch your order within 3–5 business days" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-start gap-3 text-sm text-gray-600">
              <Icon className="w-4 h-4 text-[var(--primary)] mt-0.5 flex-shrink-0" />
              {text}
            </div>
          ))}
        </div>
      </div>

      {/* Order items summary */}
      {order?.items?.length && (
        <div className="bg-white border border-[var(--border)] rounded-2xl p-6 text-left mb-6">
          <h2 className="font-bold text-[var(--foreground)] mb-4">Order Summary</h2>
          <div className="flex flex-col gap-2 text-sm mb-4">
            {order.items.map((item) => {
              const price = item.product.price + (item.variant?.price_modifier ?? 0);
              return (
                <div key={item.variant?.id ?? item.product.id} className="flex justify-between text-gray-600">
                  <span>{item.product.name} {item.variant && `(${item.variant.value})`} × {item.quantity}</span>
                  <span className="font-medium">{formatPrice(price * item.quantity)}</span>
                </div>
              );
            })}
          </div>
          <div className="border-t border-[var(--border)] pt-3 flex justify-between font-bold text-[var(--foreground)]">
            <span>Total Paid</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors"
        >
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href={`/track-order?order=${orderNum ?? ""}`}
          className="inline-flex items-center justify-center gap-2 border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--accent)] px-6 py-3 rounded-full font-semibold text-sm transition-colors"
        >
          Track Order
        </Link>
      </div>
    </div>
  );
}
