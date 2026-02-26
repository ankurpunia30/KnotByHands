import { formatPrice } from "@/lib/utils";
import type { DashboardStats } from "@/lib/dashboard";
import { ShoppingBag, IndianRupee, Clock, CheckCircle } from "lucide-react";

const cards = (s: DashboardStats) => [
  { label: "Total Revenue", value: formatPrice(s.totalRevenue), sub: `${formatPrice(s.revenueToday)} today`, icon: IndianRupee, color: "bg-amber-50 text-amber-600" },
  { label: "Total Orders", value: s.totalOrders, sub: `${s.ordersToday} today`, icon: ShoppingBag, color: "bg-blue-50 text-blue-600" },
  { label: "Pending / Confirmed", value: s.pendingOrders, sub: "Need attention", icon: Clock, color: "bg-orange-50 text-orange-600" },
  { label: "Paid / COD", value: s.paidOrders, sub: "Payment received", icon: CheckCircle, color: "bg-green-50 text-green-600" },
];

export default function StatsCards({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards(stats).map((card) => (
        <div key={card.label} className="bg-white rounded-2xl border border-[var(--border)] p-5 flex flex-col gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}>
            <card.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--foreground)]">{card.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
            <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
