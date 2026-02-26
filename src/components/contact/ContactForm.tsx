"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

interface FormData { name: string; email: string; phone: string; subject: string; message: string }
const empty: FormData = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(empty);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { setError("Name, email, and message are required."); return; }
    setSending(true); setError("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSending(false);
    if (res.ok) { setSent(true); setForm(empty); }
    else setError("Something went wrong. Please try WhatsApp or email directly.");
  }

  if (sent) {
    return (
      <div className="bg-white border border-[var(--border)] rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center gap-3">
        <CheckCircle2 className="w-12 h-12 text-green-500" />
        <h3 className="font-bold text-[var(--foreground)] text-lg">Message Sent!</h3>
        <p className="text-sm text-gray-500">I&apos;ll get back to you within 24 hours.</p>
        <button onClick={() => setSent(false)} className="mt-2 text-sm text-[var(--primary)] underline">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[var(--border)] rounded-2xl p-6 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Your Name *</label>
          <input value={form.name} onChange={(e) => set("name", e.target.value)}
            placeholder="Priya Sharma"
            className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Email *</label>
          <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Phone (optional)</label>
          <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Subject</label>
          <select value={form.subject} onChange={(e) => set("subject", e.target.value)}
            className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] bg-white">
            <option value="">Select a topic</option>
            <option>Custom Order</option>
            <option>Order Issue</option>
            <option>Product Question</option>
            <option>Collaboration</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600 mb-1 block">Message *</label>
        <textarea value={form.message} onChange={(e) => set("message", e.target.value)}
          rows={5} placeholder="Tell me what you have in mind…"
          className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] resize-none" />
      </div>
      {error && <p className="text-red-500 text-xs">{error}</p>}
      <button type="submit" disabled={sending}
        className="w-full bg-[var(--primary)] text-white py-3 rounded-xl text-sm font-medium hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2">
        <Send className="w-4 h-4" />
        {sending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
