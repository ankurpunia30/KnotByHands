"use client";

import { useState } from "react";
import type { Order } from "@/types";
import { formatPrice } from "@/lib/utils";
import { ChevronDown, ChevronUp, MapPin, Phone, Mail, X } from "lucide-react";
import { StatusBadge } from "@/components/dashboard/OrderStatus";

export default function OrderDetailAccordion({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1 text-xs text-[var(--primary)] hover:underline font-medium whitespace-nowrap"
      >
        <ChevronDown className="w-3.5 h-3.5" /> Details
      </button>

      {/* Drawer overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />

          {/* Panel */}
          <div className="relative bg-white w-full max-w-lg h-full shadow-2xl overflow-y-auto flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)] sticky top-0 bg-white z-10">
              <div>
                <p className="font-bold text-[var(--foreground)]">{order.order_number}</p>
                <p className="text-xs text-gray-400">
                  {new Date(order.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={order.status} />
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-6 p-5">
              {/* Items */}
              <section>
                <h3 className="font-semibold text-[var(--foreground)] mb-3 text-sm">Order Items</h3>
                <ul className="divide-y divide-[var(--border)]">
                  {order.items.map((item, i) => {
                    const linePrice = (item.product.price + (item.variant?.price_modifier ?? 0)) * item.quantity;
                    return (
                      <li key={i} className="py-3 flex items-center gap-3">
                        {item.product.images?.[0] && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.product.images[0]} alt={item.product.name}
                            className="w-12 h-12 rounded-xl object-cover border border-[var(--border)] flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--foreground)] text-sm truncate">{item.product.name}</p>
                          {item.variant && (
                            <p className="text-xs text-gray-400">{item.variant.name}: {item.variant.value}</p>
                          )}
                          <p className="text-xs text-gray-400">Qty {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-sm text-[var(--foreground)]">{formatPrice(linePrice)}</p>
                      </li>
                    );
                  })}
                </ul>

                {/* Totals */}
                <div className="mt-3 pt-3 border-t border-[var(--border)] space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span><span>{formatPrice(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span>{order.shipping === 0 ? <span className="text-green-600">Free</span> : formatPrice(order.shipping)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[var(--foreground)] pt-1 border-t border-[var(--border)]">
                    <span>Total</span><span>{formatPrice(order.total)}</span>
                  </div>
                </div>
              </section>

              {/* Customer */}
              <section>
                <h3 className="font-semibold text-[var(--foreground)] mb-3 text-sm">Customer</h3>
                <div className="bg-[var(--background)] rounded-xl p-4 space-y-2.5 text-sm text-gray-600">
                  <p className="font-semibold text-[var(--foreground)]">{order.customer.name}</p>
                  <a href={`tel:${order.customer.phone}`} className="flex items-center gap-2 hover:text-[var(--primary)]">
                    <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />{order.customer.phone}
                  </a>
                  {order.customer.email && (
                    <a href={`mailto:${order.customer.email}`} className="flex items-center gap-2 hover:text-[var(--primary)]">
                      <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />{order.customer.email}
                    </a>
                  )}
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span>{order.customer.address}, {order.customer.city}, {order.customer.state} — {order.customer.pincode}</span>
                  </div>
                </div>
              </section>

              {/* Payment */}
              <section>
                <h3 className="font-semibold text-[var(--foreground)] mb-3 text-sm">Payment</h3>
                <div className="bg-[var(--background)] rounded-xl p-4 text-sm space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Method</span>
                    <span className="font-medium capitalize">{order.payment_status}</span>
                  </div>
                  {(order as Order & { razorpay_payment_id?: string }).razorpay_payment_id && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Payment ID</span>
                      <span className="font-mono text-xs">{(order as Order & { razorpay_payment_id?: string }).razorpay_payment_id}</span>
                    </div>
                  )}
                </div>
              </section>

              {order.notes && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
                  <span className="font-medium">Note: </span>{order.notes}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

