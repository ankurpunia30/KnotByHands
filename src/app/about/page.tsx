import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart, Sparkles, Leaf, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the maker behind KnotsByHand — handmade crochet creations crafted with love.",
};

const VALUES = [
  { icon: Heart,     title: "Made with Love",      desc: "Every stitch is placed with care and intention. No mass production, ever." },
  { icon: Sparkles,  title: "Unique Pieces",        desc: "Small batches mean your order is one of very few — sometimes truly one-of-a-kind." },
  { icon: Leaf,      title: "Mindful Materials",    desc: "We use soft, high-quality yarns chosen for texture, durability, and feel." },
  { icon: Package,   title: "Packed with Care",     desc: "Each order is wrapped and dispatched with personal attention to detail." },
];

export default function AboutPage() {
  return (
    <div className="bg-[var(--background)]">
      {/* Hero */}
      <section className="bg-[var(--accent)] py-16 px-4 text-center">
        <span className="text-5xl">🧶</span>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mt-4 mb-3">
          The Story Behind KnotsByHand
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto text-base leading-relaxed">
          A small studio, one pair of hands, and a love for crochet that turned into
          something beautiful.
        </p>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-2xl overflow-hidden aspect-square relative">
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&auto=format"
            alt="Crochet work in progress"
            fill
            className="object-cover"
          />
        </div>
        <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-[var(--foreground)]">Hi, I&apos;m the maker 👋</h2>
          <p>
            KnotsByHand started as a hobby — a way to unwind after long days. What began with a
            single skein of yarn and a beginner hook slowly became an obsession, then a passion,
            and finally a small business.
          </p>
          <p>
            Every bag, toy, and décor piece you see in this shop was crocheted by me, in my own
            time, at my own pace. I don&apos;t rush orders — I believe good things take time, and
            handmade especially so.
          </p>
          <p>
            Thank you for being here and for supporting handmade. It means the world.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-2 bg-[var(--primary)] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:opacity-90"
          >
            Explore the Shop →
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--foreground)] text-center mb-10">What I stand for</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-5 border border-[var(--border)] rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)] mb-1">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 text-center">
        <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">Have a question?</h2>
        <p className="text-gray-500 text-sm mb-5">I&apos;d love to hear from you — reach out any time.</p>
        <Link
          href="/contact"
          className="inline-block border-2 border-[var(--primary)] text-[var(--primary)] px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[var(--primary)] hover:text-white transition-colors"
        >
          Contact Me
        </Link>
      </section>
    </div>
  );
}
