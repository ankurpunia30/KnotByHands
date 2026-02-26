"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Package, CheckCircle2, Truck, Home, XCircle, Clock } from "lucide-react";
import type { Order } from "@/types";
import { formatPrice } from "@/lib/utils";

const STEPS = [
  { status: "pending",    label: "Order Placed",  icon: Clock },
  { status: "confirmed",  label: "Confirmed",     icon: CheckCircle2 },
  { status: "processing", label: "Processing",    icon: Package },
  { status: "shipped",    label: "Shipped",        icon: Truck },
  { status: "delivered",  label: "Delivered",      icon: Home },
];

const STATUS_ORDER = ["pending", "confirmed", "processing", "shipped", "delivered"];

function StatusStepper({ status }: { status: string }) {
  if (status === "cancelled") {
    return (
      <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
        <XCircle className="w-5 h-5 flex-shrink-0" />
        <span className="font-medium">This order has been cancelled.</span>
      </div>
    );
  }

  const currentIdx = STATUS_ORDER.indexOf(status);

  return (
    <div className="relative">
      <div className="flex items-start justify-between gap-1">
        {STEPS.map(({ status: s, label, icon: Icon }, idx) => {
          const done = idx <= currentIdx;
          const active = idx === currentIdx;
          return (
            <div key={s} className="flex flex-col items-center flex-1 text-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                done ? "bg-[var(--primary)] border-[var(--primary)] text-white"
                     : "bg-white border-[var(--border)] text-gray-300"
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              {idx < STEPS.length - 1 && (
                <div className={`absolute top-4 h-0.5 transition-colors ${done && idx < currentIdx ? "bg-[var(--primary)]" : "bg-[var(--border)]"}`}
                  style={{ left: `${(idx + 1) * (100 / STEPS.length) - 100 / STEPS.length / 2}%`, width: `${100 / STEPS.length}%` }} />
              )}
              <p className={`mt-2 text-[10px] font-medium leading-tight ${active ? "text-[var(--primary)]" : done ? "text-[var(--foreground)]" : "text-gray-400"}`}>
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TrackOrderView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [input, setInput] = useState(searchParams.get("order") ?? "");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim().toUpperCase();
    if (!q) return;
    setLoading(true);
    setError("");
    setOrder(null);
    router.replace(`/track-order?order=${q}`, { scroll: false });

    const res = await fetch(`/api/track-order?order=${encodeURIComponent(q)}`);
    const data = await res.json();
    setLoading(false);

    if (!res.ok || !data.order) {
      setError("No order found with that number. Please double-check and try again.");
    } else {
      setOrder(data.order);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. KBH-ABC123-XY12"
          className="flex-1 border border-[var(--border)] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] bg-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--primary)] text-white px-5 py-3 rounded-xl text-sm font-medium hover:opacity-90 disabled:opacity-60 flex items-center gap-2"
        >
          <Search className="w-4 h-4" />
          {loading ? "Searching…" : "Track"}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-4">{error}</div>
      )}

      {order && (
        <div className="bg-white border border-[var(--border)] rounded-2xl overflow-hidden">
          <div className="bg-[var(--accent)] px-6 py-4 flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Order Number</p>
              <p className="font-mono font-bold text-[var(--primary)]">{order.order_number}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Total</p>
              <p className="font-bold text-[var(--foreground)]">{formatPrice(order.total)}</p>
            </div>
          </div>

          <div className="px-6 py-6 space-y-6">
            <StatusStepper status={order.status} />

            <div>
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-2">Items in this order</h3>
              <ul className="divide-y divide-[var(--border)]">
                {order.items.map((item, i) => (
                  <li key={i} className="py-2 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                      {item.product.images?.[0] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover" />
                      )}
                      <div>
                        <p className="font-medium text-[var(--foreground)]">{item.product.name}</p>
                        {item.variant && <p className="text-xs text-gray-400">{item.variant.name}: {item.variant.value}</p>}
                        <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border)] pt-4">
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-2">Shipping to</h3>
              <p className="text-sm text-gray-600">
                {order.customer.name} · {order.customer.address}, {order.customer.city}, {order.customer.state} — {order.customer.pincode}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
