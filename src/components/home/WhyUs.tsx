import { Truck, Shield, RefreshCw, HeartHandshake } from "lucide-react";

const features = [
    {
        icon: Truck,
        title: "Pan-India Delivery",
        description: "We ship across all states in India. Delivered in 3–5 business days.",
    },
    {
        icon: Shield,
        title: "Secure Payments",
        description: "Pay safely via Razorpay. UPI, cards, net banking all accepted.",
    },
    {
        icon: RefreshCw,
        title: "Easy Returns",
        description: "Damaged product? We'll replace it — no questions asked.",
    },
    {
        icon: HeartHandshake,
        title: "Custom Orders",
        description: "Want a specific color or design? DM us on Instagram!",
    },
];

export default function WhyUs() {
    return (
        <section className="bg-[var(--muted)] py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <p className="text-[var(--primary)] text-sm font-semibold uppercase tracking-wider mb-1">
                        Why shop with us
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
                        The KnotsByHand Promise
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={feature.title}
                                className="bg-white rounded-2xl p-6 text-center border border-[var(--border)]"
                            >
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--accent)] mb-4">
                                    <Icon className="w-5 h-5 text-[var(--primary)]" />
                                </div>
                                <h3 className="font-semibold text-[var(--foreground)] mb-2">{feature.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
