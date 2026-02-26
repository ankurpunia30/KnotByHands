import type { Order } from "@/types";
import { formatPrice } from "@/lib/utils";
import { StatusBadge, StatusSelector } from "@/components/dashboard/OrderStatus";
import OrderDetailAccordion from "@/components/dashboard/OrderDetailAccordion";

const PAYMENT_STYLES: Record<string, string> = {
  paid:    "text-green-600",
  cod:     "text-blue-600",
  pending: "text-yellow-600",
  failed:  "text-red-500",
};

export default function OrdersTable({ orders }: { orders: Order[] }) {
  if (!orders.length) {
    return (
      <div className="bg-white rounded-2xl border border-[var(--border)] p-12 text-center text-gray-400">
        No orders found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[var(--border)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[var(--background)] border-b border-[var(--border)]">
            <tr>
              {["Order", "Customer", "Items", "Total", "Payment", "Status", "Date", "Update", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <>
                <tr key={order.id} className="hover:bg-[var(--background)] transition-colors border-b border-[var(--border)]">
                  <td className="px-4 py-3 font-medium text-[var(--foreground)] whitespace-nowrap">{order.order_number}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[var(--foreground)]">{order.customer.name}</p>
                    <p className="text-xs text-gray-400">{order.customer.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</td>
                  <td className="px-4 py-3 font-semibold text-[var(--foreground)] whitespace-nowrap">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3">
                    <span className={`font-medium capitalize ${PAYMENT_STYLES[order.payment_status] ?? "text-gray-500"}`}>
                      {order.payment_status}
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                    {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3">
                    <StatusSelector orderId={order.id} currentStatus={order.status} />
                  </td>
                  <td className="px-4 py-3">
                    <OrderDetailAccordion order={order} />
                  </td>
                </tr>
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
