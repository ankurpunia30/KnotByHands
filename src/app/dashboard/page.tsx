import { getDashboardStats, getOrders } from "@/lib/dashboard";
import StatsCards from "@/components/dashboard/StatsCards";
import OrdersTable from "@/components/dashboard/OrdersTable";
import OrdersToolbar from "@/components/dashboard/OrdersToolbar";
import { Package } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; status?: string }>;
}) {
  const { page: pageParam, search = "", status = "" } = await searchParams;
  const page = Math.max(1, parseInt(pageParam ?? "1"));

  const [stats, { orders, count }] = await Promise.all([
    getDashboardStats(),
    getOrders(page, 20, search, status),
  ]);

  const totalPages = Math.ceil(count / 20);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--foreground)]">Overview</h2>
          <p className="text-sm text-gray-500 mt-0.5">All your orders and revenue at a glance</p>
        </div>
        <a href="/shop" className="flex items-center gap-2 text-sm bg-white border border-[var(--border)] px-4 py-2 rounded-full hover:border-[var(--primary)] transition-colors">
          <Package className="w-4 h-4 text-[var(--primary)]" /> View Shop
        </a>
      </div>

      <StatsCards stats={stats} />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-bold text-lg text-[var(--foreground)]">
            Orders <span className="text-gray-400 font-normal text-base">({count})</span>
          </h3>
        </div>

        <OrdersToolbar search={search} status={status} />
        <OrdersTable orders={orders} />

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            {page > 1 && (
              <a href={`/dashboard?page=${page - 1}&search=${search}&status=${status}`}
                className="px-4 py-2 text-sm border border-[var(--border)] rounded-full hover:border-[var(--primary)] bg-white">
                ← Prev
              </a>
            )}
            <span className="text-sm text-gray-500">Page {page} of {totalPages}</span>
            {page < totalPages && (
              <a href={`/dashboard?page=${page + 1}&search=${search}&status=${status}`}
                className="px-4 py-2 text-sm border border-[var(--border)] rounded-full hover:border-[var(--primary)] bg-white">
                Next →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
