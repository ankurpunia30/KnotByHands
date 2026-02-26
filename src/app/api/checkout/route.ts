import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { CartItem, Customer } from "@/types";

function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KBH-${timestamp}-${random}`;
}

interface CheckoutBody {
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export async function POST(req: NextRequest) {
  try {
    const body: CheckoutBody = await req.json();
    const { customer, items, subtotal, shipping, total } = body;

    // Basic validation
    if (!customer?.email || !customer?.phone || !items?.length) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const supabase = await createClient();
    const order_number = generateOrderNumber();

    const { data, error } = await supabase
      .from("orders")
      .insert({
        order_number,
        customer,
        items,
        subtotal,
        shipping,
        total,
        status: "pending",
        payment_status: "pending",
      })
      .select("id, order_number")
      .single();

    if (error) {
      console.error("Order insert error:", error);
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }

    return NextResponse.json({
      order_id: data.id,
      order_number: data.order_number,
    });
  } catch (err) {
    console.error("Checkout API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
