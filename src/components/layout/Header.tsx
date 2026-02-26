"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Menu, X, Scissors } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/utils";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
];

export default function Header() {
    const { totalItems } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-[var(--background)] border-b border-[var(--border)] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <Scissors className="w-6 h-6 text-[var(--primary)] group-hover:rotate-12 transition-transform" />
                        <span className="text-xl font-bold text-[var(--foreground)] tracking-tight">
                            Knots<span className="text-[var(--primary)]">ByHand</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right actions */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/cart"
                            className="relative p-2 rounded-full hover:bg-[var(--muted)] transition-colors"
                            aria-label="Shopping cart"
                        >
                            <ShoppingBag className="w-5 h-5 text-[var(--foreground)]" />
                            {totalItems > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 bg-[var(--primary)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                    {totalItems > 9 ? "9+" : totalItems}
                                </span>
                            )}
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 rounded-full hover:bg-[var(--muted)] transition-colors"
                            onClick={() => setMenuOpen((v) => !v)}
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <div
                className={cn(
                    "md:hidden border-t border-[var(--border)] bg-[var(--background)] overflow-hidden transition-all duration-300",
                    menuOpen ? "max-h-80" : "max-h-0"
                )}
            >
                <nav className="flex flex-col px-4 py-3 gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="py-3 px-2 text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] border-b border-[var(--border)] last:border-0 transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}
