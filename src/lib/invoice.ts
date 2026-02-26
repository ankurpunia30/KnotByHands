import nodemailer from "nodemailer";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/types";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASS,
  },
});

interface InvoiceData {
  order_number: string;
  customer_name: string;
  customer_email: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  payment_id: string;
}

function buildInvoiceHtml(d: InvoiceData): string {
  const rows = d.items
    .map((item) => {
      const price = item.product.price + (item.variant?.price_modifier ?? 0);
      return `<tr>
        <td style="padding:8px 12px;border-bottom:1px solid #e8d5c4">
          ${item.product.name}${item.variant ? ` (${item.variant.value})` : ""}
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #e8d5c4;text-align:center">${item.quantity}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #e8d5c4;text-align:right">${formatPrice(price * item.quantity)}</td>
      </tr>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"></head>
<body style="font-family:sans-serif;background:#fdf8f3;padding:32px">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e8d5c4">
    <div style="background:#c17b4a;padding:24px 32px">
      <h1 style="color:#fff;margin:0;font-size:22px">🧶 KnotsByHand</h1>
      <p style="color:#fdf8f3;margin:4px 0 0;font-size:14px">Order Confirmation</p>
    </div>
    <div style="padding:24px 32px">
      <p style="color:#2d1f14;font-size:15px">Hi ${d.customer_name}, thank you for your order!</p>
      <p style="color:#666;font-size:13px;margin-top:0">Order: <strong>${d.order_number}</strong> &nbsp;|&nbsp; Payment ID: <strong>${d.payment_id}</strong></p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:14px">
        <thead>
          <tr style="background:#fdf8f3">
            <th style="padding:8px 12px;text-align:left;color:#2d1f14">Item</th>
            <th style="padding:8px 12px;text-align:center;color:#2d1f14">Qty</th>
            <th style="padding:8px 12px;text-align:right;color:#2d1f14">Price</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="margin-top:16px;text-align:right;font-size:14px">
        <p style="margin:4px 0;color:#666">Subtotal: ${formatPrice(d.subtotal)}</p>
        <p style="margin:4px 0;color:#666">Shipping: ${d.shipping === 0 ? "FREE" : formatPrice(d.shipping)}</p>
        <p style="margin:8px 0;font-size:16px;font-weight:700;color:#2d1f14">Total: ${formatPrice(d.total)}</p>
      </div>
      <p style="font-size:13px;color:#888;margin-top:24px">We'll WhatsApp you once your order ships. For any help, reply to this email.</p>
    </div>
    <div style="background:#fdf8f3;padding:16px 32px;text-align:center;font-size:12px;color:#aaa">
      KnotsByHand · Handmade with love 🧶
    </div>
  </div>
</body></html>`;
}

export async function sendInvoiceEmail(data: InvoiceData): Promise<void> {
  const html = buildInvoiceHtml(data);
  await transporter.sendMail({
    from: `"KnotsByHand" <${process.env.NODEMAILER_USER}>`,
    to: data.customer_email,
    bcc: process.env.OWNER_EMAIL,
    subject: `Order Confirmed – ${data.order_number} | KnotsByHand`,
    html,
  });
}
