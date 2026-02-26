"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Trash2, Loader2, Pencil } from "lucide-react";
import Link from "next/link";

export default function ProductRowActions({ productId, isActive }: { productId: string; isActive: boolean }) {
  const [busy, setBusy] = useState<"toggle" | "delete" | null>(null);
  const router = useRouter();

  async function toggle() {
    setBusy("toggle");
    await fetch("/api/dashboard/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id: productId, is_active: !isActive }),
    });
    setBusy(null);
    router.refresh();
  }

  async function remove() {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setBusy("delete");
    await fetch("/api/dashboard/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id: productId }),
    });
    setBusy(null);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/dashboard/products/${productId}/edit`}
        title="Edit product"
        className="p-1.5 rounded-lg border border-[var(--border)] hover:border-[var(--primary)] text-gray-500 hover:text-[var(--primary)] transition-colors"
      >
        <Pencil className="w-4 h-4" />
      </Link>
      <button
        onClick={toggle}
        disabled={busy !== null}
        title={isActive ? "Hide product" : "Show product"}
        className="p-1.5 rounded-lg border border-[var(--border)] hover:border-[var(--primary)] text-gray-500 hover:text-[var(--primary)] disabled:opacity-40 transition-colors"
      >
        {busy === "toggle" ? <Loader2 className="w-4 h-4 animate-spin" /> : isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
      <button
        onClick={remove}
        disabled={busy !== null}
        title="Delete product"
        className="p-1.5 rounded-lg border border-[var(--border)] hover:border-red-400 text-gray-500 hover:text-red-500 disabled:opacity-40 transition-colors"
      >
        {busy === "delete" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
      </button>
    </div>
  );
}
