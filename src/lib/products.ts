import { createClient } from "@/lib/supabase/server";
import type { Product, Category, ShopFilters } from "@/types";

export async function getFeaturedProducts(): Promise<Product[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select("*, category:categories(id, name, slug)")
        .eq("is_featured", true)
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(8);

    if (error) {
        console.error("Error fetching featured products:", error);
        return [];
    }
    return data as Product[];
}

export async function getProducts(filters: ShopFilters = {}): Promise<Product[]> {
    const supabase = await createClient();
    let query = supabase
        .from("products")
        .select("*, category:categories(id, name, slug)")
        .eq("is_active", true);

    if (filters.category) {
        query = query.eq("category.slug", filters.category);
    }
    if (filters.minPrice !== undefined) {
        query = query.gte("price", filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
        query = query.lte("price", filters.maxPrice);
    }
    if (filters.search) {
        query = query.ilike("name", `%${filters.search}%`);
    }

    switch (filters.sortBy) {
        case "price_asc":
            query = query.order("price", { ascending: true });
            break;
        case "price_desc":
            query = query.order("price", { ascending: false });
            break;
        default:
            query = query.order("created_at", { ascending: false });
    }

    const { data, error } = await query;
    if (error) {
        console.error("Error fetching products:", error);
        return [];
    }
    return data as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select("*, category:categories(id, name, slug), variants:product_variants(*)")
        .eq("slug", slug)
        .eq("is_active", true)
        .single();

    if (error) return null;
    return data as Product;
}

export async function getRelatedProducts(categoryId: string, excludeId: string): Promise<Product[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select("*, category:categories(id, name, slug)")
        .eq("category_id", categoryId)
        .eq("is_active", true)
        .neq("id", excludeId)
        .limit(4);

    if (error) return [];
    return data as Product[];
}

export async function getCategories(): Promise<Category[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name");

    if (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
    return data as Category[];
}
