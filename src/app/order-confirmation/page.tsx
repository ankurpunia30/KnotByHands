import type { Metadata } from "next";
import { Suspense } from "react";
import OrderConfirmationView from "@/components/checkout/OrderConfirmationView";

export const metadata: Metadata = {
  title: "Order Confirmed!",
  description: "Your order has been placed successfully.",
};

export default function OrderConfirmationPage() {
  return (
    <div className="bg-[var(--background)] min-h-screen">
      <Suspense fallback={
        <div className="flex items-center justify-center py-32">
          <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <OrderConfirmationView />
      </Suspense>
    </div>
  );
}
