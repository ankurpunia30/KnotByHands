import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import CartProvider from "@/components/cart/CartProvider";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "KnotsByHand — Handmade Crochet Creations",
    template: "%s | KnotsByHand",
  },
  description:
    "Handcrafted crochet bags, toys, home décor & accessories. Each piece made with love. Shop unique handmade crochet items.",
  keywords: ["crochet", "handmade", "knit", "crochet bags", "amigurumi", "home decor"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "KnotsByHand",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
