import Link from "next/link";
import { Instagram, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function InstagramCTA() {
    return (
        <section className="bg-[var(--foreground)] text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto text-center">
                    <Instagram className="w-10 h-10 text-[var(--primary)] mx-auto mb-4" />
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                        Follow Us on Instagram
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                        See our latest creations, behind-the-scenes content, and exclusive drops.
                        DM us for custom orders or any queries!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button size="lg" className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 border-0 text-white hover:opacity-90">
                                <Instagram className="w-4 h-4" />
                                @knotsbyhand
                            </Button>
                        </a>
                        <Link href="/shop">
                            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--foreground)]">
                                Shop Now <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
