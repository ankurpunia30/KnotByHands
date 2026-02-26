import twilio from "twilio";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/types";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

interface WhatsAppInvoiceData {
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_whatsapp?: string;
  items: CartItem[];
  total: number;
  payment_id: string;
}

function buildWhatsAppMessage(d: WhatsAppInvoiceData): string {
  const itemLines = d.items
    .map((item) => {
      const price = item.product.price + (item.variant?.price_modifier ?? 0);
      const label = item.variant ? `${item.product.name} (${item.variant.value})` : item.product.name;
      return `• ${label} × ${item.quantity} = ${formatPrice(price * item.quantity)}`;
    })
    .join("\n");

  return `🧶 *KnotsByHand — Order Confirmed!*

Hi ${d.customer_name}! Your order has been placed successfully.

*Order:* ${d.order_number}
*Payment ID:* ${d.payment_id}

*Items:*
${itemLines}

*Total Paid:* ${formatPrice(d.total)}

We'll message you here once your order ships. Thank you for choosing KnotsByHand! 💛`;
}

function toWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("91") ? digits : `91${digits}`;
  return `whatsapp:+${withCountry}`;
}

export async function sendWhatsAppInvoice(data: WhatsAppInvoiceData): Promise<void> {
  const message = buildWhatsAppMessage(data);
  const from = process.env.TWILIO_WHATSAPP_FROM!;

  const targetPhone = data.customer_whatsapp || data.customer_phone;
  const to = toWhatsAppNumber(targetPhone);

  // Send to customer
  await client.messages.create({ from, to, body: message });

  // Notify owner
  const ownerPhone = process.env.OWNER_WHATSAPP;
  if (ownerPhone) {
    const ownerMsg = `🛒 *New Order — ${data.order_number}*\nCustomer: ${data.customer_name}\nTotal: ${formatPrice(data.total)}\nPayment: ${data.payment_id}`;
    const ownerTo = ownerPhone.startsWith("whatsapp:") ? ownerPhone : toWhatsAppNumber(ownerPhone);
    await client.messages.create({ from, to: ownerTo, body: ownerMsg });
  }
}
