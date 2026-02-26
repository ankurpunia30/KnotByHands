"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";

export default function DashboardLoginPage() {
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/dashboard/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret }),
    });
    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
    } else {
      setError("Wrong secret. Try again.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[var(--background)] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[var(--border)] p-8 w-full max-w-sm flex flex-col gap-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-[var(--accent)] rounded-full flex items-center justify-center mx-auto mb-3">
            <Lock className="w-5 h-5 text-[var(--primary)]" />
          </div>
          <h1 className="font-bold text-xl text-[var(--foreground)]">KnotsByHand</h1>
          <p className="text-sm text-gray-500 mt-1">Owner Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Enter dashboard secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            required
            className="w-full px-4 py-3 border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:border-[var(--primary)]"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[var(--primary)] text-white py-3 rounded-full font-semibold text-sm disabled:opacity-60"
          >
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Checking...</> : "Enter Dashboard"}
          </button>
        </form>
      </div>
    </main>
  );
}
