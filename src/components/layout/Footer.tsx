import Link from "next/link";
import { Scissors, Instagram, Mail, Phone } from "lucide-react";

const shopLinks = [
    { label: "All Products", href: "/shop" },
    { label: "Bags & Purses", href: "/shop?category=bags" },
    { label: "Home Décor", href: "/shop?category=home-decor" },
    { label: "Toys & Amigurumi", href: "/shop?category=toys" },
    { label: "Accessories", href: "/shop?category=accessories" },
];

const infoLinks = [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
];

export default function Footer() {
    return (
        <footer className="bg-[var(--foreground)] text-white mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Scissors className="w-5 h-5 text-[var(--primary)]" />
                            <span className="text-lg font-bold">
                                Knots<span className="text-[var(--primary)]">ByHand</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Every stitch is a little bit of love. Handcrafted crochet pieces made from premium yarns, crafted with care.
                        </p>
                        <div className="flex items-center gap-3 mt-5">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white/10 hover:bg-[var(--primary)] transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">
                            Shop
                        </h3>
                        <ul className="space-y-2">
                            {shopLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">
                            Information
                        </h3>
                        <ul className="space-y-2">
                            {infoLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">
                            Get in Touch
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-gray-400">
                                <Mail className="w-4 h-4 flex-shrink-0" />
                                <span>hello@knotsbyhand.in</span>
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-400">
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                        </ul>
                        <p className="mt-4 text-xs text-gray-500">
                            Orders dispatched within 3–5 business days. Custom orders welcome!
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} KnotsByHand. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-500">Handmade with 🧶 in India</p>
                </div>
            </div>
        </footer>
    );
}
