import type { Metadata } from "next";
import { Suspense } from "react";
import TrackOrderView from "@/components/track-order/TrackOrderView";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Enter your order number to see the current status of your KnotsByHand order.",
};

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl">📦</span>
          <h1 className="text-2xl font-bold text-[var(--foreground)] mt-3 mb-1">Track Your Order</h1>
          <p className="text-gray-500 text-sm">Enter your order number to get real-time status updates</p>
        </div>
        <Suspense>
          <TrackOrderView />
        </Suspense>
      </div>
    </div>
  );
}
