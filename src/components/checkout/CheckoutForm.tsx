"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { checkoutSchema, type CheckoutFormData } from "@/lib/checkoutSchema";
import FormField from "@/components/ui/FormField";
import RazorpayButton from "@/components/checkout/RazorpayButton";
import { formatPrice } from "@/lib/utils";
import { MapPin, User, ArrowRight, Loader2, Banknote, CreditCard } from "lucide-react";
import { useState } from "react";

const SHIPPING = 79;
const FREE_SHIPPING_THRESHOLD = 999;

export default function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">("razorpay");
  // After order is created, hold details for Razorpay step
  const [pendingOrder, setPendingOrder] = useState<{
    order_id: string;
    order_number: string;
    customer: CheckoutFormData;
  } | null>(null);

  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING;
  const orderTotal = totalPrice + shipping;

  const methods = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { whatsapp: "", notes: "" },
  });

  // Step 1: Create order in DB → move to payment step
  async function onSubmit(data: CheckoutFormData) {
    if (!items.length) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: data, items, subtotal: totalPrice, shipping, total: orderTotal }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Checkout failed");
      setPendingOrder({ order_id: json.order_id, order_number: json.order_number, customer: data });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  // Step 2: Called after Razorpay payment is verified
  function handlePaymentSuccess() {
    if (!pendingOrder) return;
    sessionStorage.setItem(
      "pending_order",
      JSON.stringify({ ...pendingOrder, items, subtotal: totalPrice, shipping, total: orderTotal })
    );
    clearCart();
    router.push(`/order-confirmation?order=${pendingOrder.order_number}`);
  }

  function handlePaymentError(msg: string) {
    alert(`Payment failed: ${msg}. Please try again.`);
  }

  async function handleCOD() {
    if (!pendingOrder) return;
    setIsSubmitting(true);
    try {
      // Mark order as COD confirmed
      await fetch("/api/payment/cod", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: pendingOrder.order_id }),
      });
    } catch {
      // non-blocking — still proceed to confirmation
    } finally {
      setIsSubmitting(false);
    }
    sessionStorage.setItem(
      "pending_order",
      JSON.stringify({ ...pendingOrder, items, subtotal: totalPrice, shipping, total: orderTotal, payment_method: "cod" })
    );
    clearCart();
    router.push(`/order-confirmation?order=${pendingOrder.order_number}`);
  }

  if (!items.length) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <a href="/shop" className="text-[var(--primary)] font-medium hover:underline">Browse products →</a>
      </div>
    );
  }

  // Step 2: Show payment panel after order is created in DB
  if (pendingOrder) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="bg-white rounded-2xl border border-[var(--border)] p-8 flex flex-col gap-6">
          <div className="text-center">
            <div className="text-4xl mb-3">🔒</div>
            <h2 className="font-bold text-xl text-[var(--foreground)]">Complete Your Payment</h2>
            <p className="text-sm text-gray-500 mt-1">Order <span className="font-medium text-[var(--foreground)]">{pendingOrder.order_number}</span></p>
          </div>

          {/* Order total */}
          <div className="bg-[var(--accent)] rounded-xl p-4 text-sm text-[var(--foreground)]">
            <div className="flex justify-between mb-1"><span className="text-gray-600">Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
            <div className="flex justify-between mb-1"><span className="text-gray-600">Shipping</span><span>{shipping === 0 ? <span className="text-green-600">FREE</span> : formatPrice(shipping)}</span></div>
            <div className="flex justify-between font-bold text-base border-t border-[var(--border)] pt-2 mt-2"><span>Total</span><span>{formatPrice(orderTotal)}</span></div>
          </div>

          {/* Payment method toggle */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("razorpay")}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-sm font-medium transition-colors ${
                paymentMethod === "razorpay"
                  ? "border-[var(--primary)] bg-[var(--accent)] text-[var(--foreground)]"
                  : "border-[var(--border)] text-gray-500 hover:border-[var(--primary)]"
              }`}
            >
              <CreditCard className="w-5 h-5" />
              Pay Online
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("cod")}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-sm font-medium transition-colors ${
                paymentMethod === "cod"
                  ? "border-[var(--primary)] bg-[var(--accent)] text-[var(--foreground)]"
                  : "border-[var(--border)] text-gray-500 hover:border-[var(--primary)]"
              }`}
            >
              <Banknote className="w-5 h-5" />
              Cash on Delivery
            </button>
          </div>

          {/* Action button */}
          {paymentMethod === "razorpay" ? (
            <RazorpayButton
              orderId={pendingOrder.order_id}
              amount={orderTotal}
              orderNumber={pendingOrder.order_number}
              customerName={pendingOrder.customer.name}
              customerEmail={pendingOrder.customer.email}
              customerPhone={pendingOrder.customer.phone}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />
          ) : (
            <button
              type="button"
              onClick={handleCOD}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-[var(--primary)] hover:opacity-90 disabled:opacity-60 text-white py-3.5 rounded-full font-semibold text-sm transition-colors"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Confirming...</>
              ) : (
                <>Confirm Order (Pay on Delivery) <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setPendingOrder(null)}
            className="text-sm text-gray-400 hover:text-gray-600 underline text-center"
          >
            ← Edit order details
          </button>
        </div>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Customer details */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Contact info */}
          <div className="bg-white rounded-2xl border border-[var(--border)] p-6">
            <h2 className="font-bold text-[var(--foreground)] flex items-center gap-2 mb-5">
              <User className="w-4 h-4 text-[var(--primary)]" /> Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Full Name" name="name" placeholder="Priya Sharma" required />
              <FormField label="Email" name="email" type="email" placeholder="priya@example.com" required />
              <FormField label="Phone" name="phone" type="tel" placeholder="9876543210" maxLength={10} required />
              <FormField label="WhatsApp (optional)" name="whatsapp" type="tel" placeholder="Same as phone" maxLength={10} />
            </div>
          </div>

          {/* Shipping address */}
          <div className="bg-white rounded-2xl border border-[var(--border)] p-6">
            <h2 className="font-bold text-[var(--foreground)] flex items-center gap-2 mb-5">
              <MapPin className="w-4 h-4 text-[var(--primary)]" /> Shipping Address
            </h2>
            <div className="flex flex-col gap-4">
              <FormField label="House / Flat / Street Address" name="address" placeholder="123, MG Road, Near Metro Station" required />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField label="City" name="city" placeholder="Mumbai" required />
                <FormField label="State" name="state" placeholder="Maharashtra" required />
                <FormField label="Pincode" name="pincode" placeholder="400001" maxLength={6} required />
              </div>
              <div>
                <label className="text-sm font-medium text-[var(--foreground)] block mb-1.5">
                  Order Notes <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  {...methods.register("notes")}
                  rows={3}
                  placeholder="Any special instructions for packaging or delivery..."
                  className="w-full px-4 py-2.5 text-sm border border-[var(--border)] rounded-xl focus:outline-none focus:border-[var(--primary)] resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Order summary */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-[var(--border)] p-6 flex flex-col gap-4">
            <h2 className="font-bold text-[var(--foreground)]">Order Summary</h2>
            <div className="flex flex-col gap-3 text-sm max-h-60 overflow-y-auto">
              {items.map((item) => {
                const price = item.product.price + (item.variant?.price_modifier ?? 0);
                return (
                  <div key={item.variant?.id ?? item.product.id} className="flex justify-between gap-2">
                    <span className="text-gray-600 line-clamp-1 flex-1">
                      {item.product.name}
                      {item.variant && ` (${item.variant.value})`} × {item.quantity}
                    </span>
                    <span className="font-medium flex-shrink-0">{formatPrice(price * item.quantity)}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-[var(--border)] pt-3 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span><span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600 font-medium">FREE</span> : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-bold text-[var(--foreground)] text-base pt-2 border-t border-[var(--border)]">
                <span>Total</span><span>{formatPrice(orderTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-dark)] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-full font-semibold text-sm transition-colors"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving Order...</>
              ) : (
                <>Continue to Payment <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
            <p className="text-xs text-gray-400 text-center">🔒 Secure checkout powered by Razorpay</p>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
