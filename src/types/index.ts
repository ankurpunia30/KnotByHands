export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    compare_price?: number;
    images: string[];
    category_id: string;
    category?: Category;
    stock: number;
    variants?: ProductVariant[];
    is_featured: boolean;
    is_active: boolean;
    created_at: string;
}

export interface ProductVariant {
    id: string;
    product_id: string;
    name: string;       // e.g. "Color", "Size"
    value: string;      // e.g. "Red", "Medium"
    stock: number;
    price_modifier: number;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
    variant?: ProductVariant;
}

export interface Customer {
    name: string;
    email: string;
    phone: string;
    whatsapp?: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
}

export interface Order {
    id: string;
    order_number: string;
    customer: Customer;
    items: CartItem[];
    subtotal: number;
    shipping: number;
    total: number;
    status: OrderStatus;
    payment_id?: string;
    payment_status: PaymentStatus;
    notes?: string;
    created_at: string;
}

export type OrderStatus =
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "cod";

export interface ShopFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: "price_asc" | "price_desc" | "newest" | "popular";
    search?: string;
}
