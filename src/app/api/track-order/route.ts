import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const order_number = req.nextUrl.searchParams.get("order")?.trim().toUpperCase();
  if (!order_number) return NextResponse.json({ error: "Order number required" }, { status: 400 });

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select("id, order_number, status, payment_status, total, subtotal, shipping, items, customer, created_at")
    .eq("order_number", order_number)
    .single();

  if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Strip sensitive customer data — only keep what's needed for display
  const safe = {
    ...data,
    customer: {
      name: data.customer?.name,
      address: data.customer?.address,
      city: data.customer?.city,
      state: data.customer?.state,
      pincode: data.customer?.pincode,
    },
  };

  return NextResponse.json({ order: safe });
}
