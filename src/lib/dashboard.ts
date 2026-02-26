import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";
import type { Order, Product, ProductVariant } from "@/types";

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  pendingOrders: number;
  paidOrders: number;
  revenueToday: number;
  ordersToday: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("total, payment_status, status, created_at");

  if (!orders) return { totalRevenue: 0, totalOrders: 0, pendingOrders: 0, paidOrders: 0, revenueToday: 0, ordersToday: 0 };

  const today = new Date().toISOString().slice(0, 10);
  return {
    totalRevenue: orders.reduce((s, o) => s + Number(o.total), 0),
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === "pending" || o.status === "confirmed").length,
    paidOrders: orders.filter((o) => o.payment_status === "paid" || o.payment_status === "cod").length,
    revenueToday: orders.filter((o) => o.created_at.startsWith(today)).reduce((s, o) => s + Number(o.total), 0),
    ordersToday: orders.filter((o) => o.created_at.startsWith(today)).length,
  };
}

export async function getOrders(
  page = 1,
  limit = 20,
  search = "",
  status = "",
): Promise<{ orders: Order[]; count: number }> {
  const supabase = await createClient();
  const from = (page - 1) * limit;

  let query = supabase
    .from("orders")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (status) query = query.eq("status", status);
  if (search) {
    // Search by order number (exact-ish) or customer name/phone via JSON fields
    query = query.or(
      `order_number.ilike.%${search}%,customer->>name.ilike.%${search}%,customer->>phone.ilike.%${search}%`
    );
  }

  const { data, count } = await query.range(from, from + limit - 1);
  return { orders: (data as Order[]) ?? [], count: count ?? 0 };
}

export async function updateOrderStatus(orderId: string, status: string): Promise<void> {
  const supabase = await createClient();
  await supabase.from("orders").update({ status }).eq("id", orderId);
}

// ─── Products ────────────────────────────────────────────────────────────────

export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  compare_price?: number;
  stock: number;
  category_id: string;
  images: string[];
  is_featured: boolean;
  is_active: boolean;
  variants: { name: string; value: string; stock: number; price_modifier: number }[];
}

export async function getDashboardProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, category:categories(id, name, slug), variants:product_variants(*)")
    .order("created_at", { ascending: false });
  return (data as Product[]) ?? [];
}

export async function createProduct(form: ProductFormData): Promise<string> {
  const supabase = await createClient();
  const slug = slugify(form.name);

  const { data, error } = await supabase
    .from("products")
    .insert({
      name: form.name,
      slug,
      description: form.description,
      price: form.price,
      compare_price: form.compare_price || null,
      stock: form.stock,
      category_id: form.category_id,
      images: form.images,
      is_featured: form.is_featured,
      is_active: form.is_active,
    })
    .select("id")
    .single();

  if (error) throw new Error(error.message);

  if (form.variants.length > 0) {
    await supabase.from("product_variants").insert(
      form.variants.map((v) => ({ ...v, product_id: data.id }))
    );
  }

  return data.id;
}

export async function toggleProductActive(productId: string, is_active: boolean): Promise<void> {
  const supabase = await createClient();
  await supabase.from("products").update({ is_active }).eq("id", productId);
}

export async function updateProduct(productId: string, form: ProductFormData): Promise<void> {
  const supabase = await createClient();

  await supabase.from("products").update({
    name: form.name,
    slug: slugify(form.name),
    description: form.description,
    price: form.price,
    compare_price: form.compare_price || null,
    stock: form.stock,
    category_id: form.category_id,
    images: form.images,
    is_featured: form.is_featured,
    is_active: form.is_active,
  }).eq("id", productId);

  // Replace variants: delete all old ones, insert new set
  await supabase.from("product_variants").delete().eq("product_id", productId);
  if (form.variants.length > 0) {
    await supabase.from("product_variants").insert(
      form.variants.map((v) => ({ ...v, product_id: productId }))
    );
  }
}

export async function deleteProduct(productId: string): Promise<void> {
  const supabase = await createClient();
  await supabase.from("products").delete().eq("id", productId);
}

// ─── Categories ──────────────────────────────────────────────────────────────

import type { Category } from "@/types";

export interface CategoryFormData {
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export async function getDashboardCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*, product_count:products(count)")
    .order("name");
  return (data as Category[]) ?? [];
}

export async function createCategory(form: CategoryFormData): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("categories").insert(form);
  if (error) throw new Error(error.message);
}

export async function updateCategory(id: string, form: CategoryFormData): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("categories").update(form).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
