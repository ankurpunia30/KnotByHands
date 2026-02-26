import { getDashboardCategories } from "@/lib/dashboard";
import CategoryManager from "@/components/dashboard/CategoryManager";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await getDashboardCategories();
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[var(--foreground)]">Categories</h2>
        <p className="text-sm text-gray-500 mt-1">Manage the product categories shown in your shop</p>
      </div>
      <CategoryManager categories={categories} />
    </div>
  );
}
