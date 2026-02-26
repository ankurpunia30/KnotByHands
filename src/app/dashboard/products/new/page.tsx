import { getCategories } from "@/lib/products";
import ProductForm from "@/components/dashboard/ProductForm";

export const metadata = { title: "Add Product — Dashboard" };

export default async function NewProductPage() {
  const categories = await getCategories();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-[var(--foreground)]">Add New Product</h2>
        <p className="text-sm text-gray-500 mt-0.5">Fill in the details below to add a product to your shop</p>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
