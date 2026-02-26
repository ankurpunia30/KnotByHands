import { notFound } from "next/navigation";
import { getCategories } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";
import ProductForm from "@/components/dashboard/ProductForm";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [supabase, categories] = await Promise.all([createClient(), getCategories()]);

  const { data } = await supabase
    .from("products")
    .select("*, variants:product_variants(*)")
    .eq("id", id)
    .single();

  if (!data) notFound();
  const product = data as Product;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-[var(--foreground)]">Edit Product</h2>
        <p className="text-sm text-gray-500 mt-0.5">{product.name}</p>
      </div>
      <ProductForm categories={categories} product={product} />
    </div>
  );
}
