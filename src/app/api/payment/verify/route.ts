import { NextRequest, NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { createClient } from "@/lib/supabase/server";
import { sendInvoiceEmail } from "@/lib/invoice";
import { sendWhatsAppInvoice } from "@/lib/whatsapp";
import type { CartItem } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, order_id } =
      await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !order_id) {
      return NextResponse.json({ error: "Missing payment fields" }, { status: 400 });
    }

    // 1. Verify signature
    const isValid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // 2. Fetch the order from DB
    const supabase = await createClient();
    const { data: order, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", order_id)
      .single();

    if (error || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // 3. Mark as paid
    await supabase
      .from("orders")
      .update({
        payment_status: "paid",
        status: "confirmed",
        razorpay_payment_id,
      })
      .eq("id", order_id);

    // 4. Send invoice email + WhatsApp (fire-and-forget, don't block response)
    const invoiceData = {
      order_number: order.order_number,
      customer_name: order.customer.name,
      customer_email: order.customer.email,
      customer_phone: order.customer.phone,
      customer_whatsapp: order.customer.whatsapp,
      items: order.items as CartItem[],
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      payment_id: razorpay_payment_id,
    };

    Promise.allSettled([
      sendInvoiceEmail(invoiceData),
      sendWhatsAppInvoice(invoiceData),
    ]).then((results) => {
      results.forEach((r, i) => {
        if (r.status === "rejected") {
          console.error(`Invoice delivery ${i === 0 ? "email" : "WhatsApp"} failed:`, r.reason);
        }
      });
    });

    return NextResponse.json({ success: true, order_number: order.order_number });
  } catch (err) {
    console.error("Payment verify error:", err);
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 });
  }
}
