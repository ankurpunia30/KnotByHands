import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function HeroSection() {
    return (
        <section className="relative bg-[var(--muted)] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Text */}
                    <div>
                        <div className="inline-flex items-center gap-2 bg-[var(--accent)] text-[var(--primary)] text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
                            <Sparkles className="w-3.5 h-3.5" />
                            Handcrafted with love
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-tight mb-5">
                            Unique Crochet <br />
                            <span className="text-[var(--primary)]">Made Just</span> <br />
                            for You
                        </h1>

                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-md">
                            Every stitch tells a story. Browse our handmade crochet bags, toys, home décor, and accessories — each piece crafted with premium yarns and endless care.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/shop">
                                <Button size="lg">
                                    Shop Now <ArrowRight className="w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/about">
                                <Button size="lg" variant="outline">
                                    Our Story
                                </Button>
                            </Link>
                        </div>

                        {/* Trust badges */}
                        <div className="flex flex-wrap gap-6 mt-10">
                            {[
                                { label: "100% Handmade", emoji: "🧶" },
                                { label: "Premium Yarns", emoji: "✨" },
                                { label: "Custom Orders", emoji: "💌" },
                            ].map((badge) => (
                                <div key={badge.label} className="flex items-center gap-1.5 text-sm text-gray-600">
                                    <span>{badge.emoji}</span>
                                    <span>{badge.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Visual placeholder — replace with actual hero image */}
                    <div className="relative hidden md:block">
                        <div className="aspect-square max-w-md mx-auto rounded-3xl bg-[var(--accent)] flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-8xl mb-4">🧶</div>
                                <p className="text-[var(--primary)] font-medium">Add your hero image here</p>
                            </div>
                        </div>
                        {/* Decorative floating cards */}
                        <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-4 py-3 shadow-lg border border-[var(--border)]">
                            <p className="text-xs text-gray-500">Last order</p>
                            <p className="text-sm font-semibold text-[var(--foreground)]">Crochet Tote Bag</p>
                            <p className="text-xs text-green-600 font-medium">✓ Delivered</p>
                        </div>
                        <div className="absolute -top-4 -right-4 bg-white rounded-xl px-4 py-3 shadow-lg border border-[var(--border)]">
                            <p className="text-2xl text-center">⭐⭐⭐⭐⭐</p>
                            <p className="text-xs text-gray-500 text-center mt-1">500+ Happy Customers</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
