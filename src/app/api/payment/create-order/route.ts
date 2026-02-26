import { NextRequest, NextResponse } from "next/server";
import { createRazorpayOrder } from "@/lib/razorpay";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { order_id, amount } = await req.json();

    if (!order_id || !amount) {
      return NextResponse.json({ error: "Missing order_id or amount" }, { status: 400 });
    }

    const rzpOrder = await createRazorpayOrder(amount, order_id);

    // Persist razorpay_order_id on the DB order row
    const supabase = await createClient();
    await supabase
      .from("orders")
      .update({ razorpay_order_id: rzpOrder.id })
      .eq("id", order_id);

    return NextResponse.json({
      razorpay_order_id: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("Create Razorpay order error:", message);
    return NextResponse.json({ error: message || "Failed to create payment order" }, { status: 500 });
  }
}
