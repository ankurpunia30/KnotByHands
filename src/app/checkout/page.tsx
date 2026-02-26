import type { Metadata } from "next";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order. No account needed.",
};

export default function CheckoutPage() {
  return (
    <div className="bg-[var(--background)] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--foreground)]">Checkout</h1>
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
            <Shield className="w-3.5 h-3.5 text-green-500" />
            No account needed — fill your details and pay securely
          </div>
        </div>

        <CheckoutForm />
      </div>
    </div>
  );
}
