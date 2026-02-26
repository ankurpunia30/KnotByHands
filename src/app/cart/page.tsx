import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review items in your cart and proceed to checkout.",
};

export default function CartPage() {
  return <CartView />;
}
