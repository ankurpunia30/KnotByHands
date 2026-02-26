"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, CreditCard } from "lucide-react";

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: RazorpayResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open: () => void };
  }
}

interface Props {
  orderId: string;
  amount: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  onSuccess: () => void;
  onError: (msg: string) => void;
}

export default function RazorpayButton({
  orderId, amount, orderNumber, customerName, customerEmail, customerPhone,
  onSuccess, onError,
}: Props) {
  const [loading, setLoading] = useState(false);
  const scriptLoaded = useRef(false);

  useEffect(() => {
    if (scriptLoaded.current) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    scriptLoaded.current = true;
  }, []);

  async function handlePayment() {
    setLoading(true);
    try {
      // Create Razorpay order on server
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId, amount }),
      });
      const rzpData = await res.json();
      if (!res.ok) throw new Error(rzpData.error ?? "Failed to initiate payment");

      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: rzpData.amount,
        currency: rzpData.currency,
        name: "KnotsByHand",
        description: `Order ${orderNumber}`,
        order_id: rzpData.razorpay_order_id,
        prefill: { name: customerName, email: customerEmail, contact: customerPhone },
        theme: { color: "#c17b4a" },
        handler: async (response: RazorpayResponse) => {
          // Verify payment on server
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...response, order_id: orderId }),
          });
          const verifyData = await verifyRes.json();
          if (!verifyRes.ok) {
            onError(verifyData.error ?? "Payment verification failed");
          } else {
            onSuccess();
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Payment failed");
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handlePayment}
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary-dark)] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-full font-semibold text-sm transition-colors"
    >
      {loading ? (
        <><Loader2 className="w-4 h-4 animate-spin" /> Opening Payment...</>
      ) : (
        <><CreditCard className="w-4 h-4" /> Pay Now</>
      )}
    </button>
  );
}
