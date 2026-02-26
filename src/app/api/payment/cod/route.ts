import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { order_id } = await req.json();
    if (!order_id) {
      return NextResponse.json({ error: "Missing order_id" }, { status: 400 });
    }

    const supabase = await createClient();
    await supabase
      .from("orders")
      .update({ payment_status: "cod", status: "confirmed" })
      .eq("id", order_id);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("COD confirm error:", err);
    return NextResponse.json({ error: "Failed to confirm order" }, { status: 500 });
  }
}
