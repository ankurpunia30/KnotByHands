const testimonials = [
    {
        name: "Priya Sharma",
        location: "Mumbai",
        text: "The crochet tote bag I ordered is absolutely gorgeous! The quality is amazing and it arrived well-packed. Will definitely order again.",
        rating: 5,
        product: "Sunflower Tote Bag",
    },
    {
        name: "Ananya Reddy",
        location: "Hyderabad",
        text: "Ordered a custom amigurumi for my daughter's birthday. The seller was super responsive and the end result was beyond my expectations!",
        rating: 5,
        product: "Custom Amigurumi",
    },
    {
        name: "Kavita Nair",
        location: "Bangalore",
        text: "Beautiful boho wall hanging for my living room. Everyone who visits asks me where I got it. Totally worth every rupee!",
        rating: 5,
        product: "Boho Wall Hanging",
    },
];

export default function Testimonials() {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-10">
                <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-wider mb-1">
                    Customer love
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
                    What Our Customers Say
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {testimonials.map((t) => (
                    <div
                        key={t.name}
                        className="bg-white rounded-2xl p-6 border border-[var(--border)] flex flex-col gap-4"
                    >
                        <div className="flex">
                            {Array.from({ length: t.rating }).map((_, i) => (
                                <span key={i} className="text-yellow-400 text-lg">★</span>
                            ))}
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed flex-1">"{t.text}"</p>
                        <div>
                            <p className="font-semibold text-sm text-[var(--foreground)]">{t.name}</p>
                            <p className="text-xs text-gray-400">
                                {t.location} · {t.product}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
