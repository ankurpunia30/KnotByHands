import type { Metadata } from "next";
import { Mail, Phone, MessageCircle, Clock } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with KnotsByHand for custom orders, questions, or just to say hello.",
};

const INFO = [
  { icon: Mail,          label: "Email",     value: "hello@knotsbyhand.in",     href: "mailto:hello@knotsbyhand.in" },
  { icon: MessageCircle, label: "WhatsApp",  value: "+91 98765 43210",           href: "https://wa.me/919876543210" },
  { icon: Phone,         label: "Phone",     value: "+91 98765 43210",           href: "tel:+919876543210" },
  { icon: Clock,         label: "Response",  value: "Usually within 24 hours",   href: null },
];

export default function ContactPage() {
  return (
    <div className="bg-[var(--background)] min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[var(--foreground)] mb-2">Get in Touch</h1>
          <p className="text-gray-500 text-sm">Custom orders, bulk enquiries, or just want to say hi — I&apos;m here.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-[var(--accent)] rounded-2xl p-6 space-y-4">
              {INFO.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer"
                        className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)]">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-[var(--foreground)]">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[var(--border)] rounded-2xl p-5">
              <h3 className="font-semibold text-[var(--foreground)] text-sm mb-2">Custom Orders</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Want a specific colour, size, or design? I take custom orders with a 1–2 week turnaround.
                Reach out via WhatsApp or the form for the fastest response.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
