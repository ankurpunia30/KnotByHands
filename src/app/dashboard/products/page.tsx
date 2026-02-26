import { getDashboardProducts } from "@/lib/dashboard";
import { getCategories } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import ProductRowActions from "@/components/dashboard/ProductRowActions";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardProductsPage() {
  const [products, categories] = await Promise.all([getDashboardProducts(), getCategories()]);
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[var(--foreground)]">Products</h2>
          <p className="text-sm text-gray-500 mt-0.5">{products.length} products total</p>
        </div>
        <Link
          href="/dashboard/products/new"
          className="flex items-center gap-2 bg-[var(--primary)] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <PlusCircle className="w-4 h-4" /> Add Product
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-[var(--border)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--background)] border-b border-[var(--border)]">
              <tr>
                {["Product", "Category", "Price", "Stock", "Status", "Featured", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[var(--background)] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.images?.[0] && (
                        <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      )}
                      <span className="font-medium text-[var(--foreground)] line-clamp-1">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{categoryMap[p.category_id] ?? "—"}</td>
                  <td className="px-4 py-3 font-medium text-[var(--foreground)]">
                    {formatPrice(p.price)}
                    {p.compare_price && <span className="text-xs text-gray-400 line-through ml-1">{formatPrice(p.compare_price)}</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {p.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.is_featured ? "⭐ Yes" : "—"}</td>
                  <td className="px-4 py-3">
                    <ProductRowActions productId={p.id} isActive={p.is_active} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!products.length && (
            <div className="text-center py-16 text-gray-400">No products yet. <Link href="/dashboard/products/new" className="text-[var(--primary)] underline">Add one</Link></div>
          )}
        </div>
      </div>
    </div>
  );
}
