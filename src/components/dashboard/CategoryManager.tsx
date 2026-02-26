"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2, Plus, FolderOpen, X, Check } from "lucide-react";
import type { Category } from "@/types";

interface Props { categories: Category[] }

interface FormState { name: string; description: string; image: string }
const empty: FormState = { name: "", description: "", image: "" };

export default function CategoryManager({ categories: initial }: Props) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function startEdit(cat: Category) {
    setEditId(cat.id);
    setForm({ name: cat.name, description: cat.description ?? "", image: cat.image ?? "" });
    setShowAdd(false);
    setError("");
  }

  function cancelForm() { setShowAdd(false); setEditId(null); setForm(empty); setError(""); }

  async function save() {
    if (!form.name.trim()) { setError("Name is required"); return; }
    setSaving(true); setError("");
    const isEdit = !!editId;
    const res = await fetch("/api/dashboard/categories", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editId, ...form }),
    });
    setSaving(false);
    if (!res.ok) { setError("Failed to save. Try again."); return; }
    cancelForm();
    router.refresh();
    // Optimistic local update
    if (isEdit) {
      setItems(items.map((c) => c.id === editId ? { ...c, ...form } : c));
    } else {
      router.refresh();
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? All products in this category will lose their category.`)) return;
    const res = await fetch("/api/dashboard/categories", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setItems(items.filter((c) => c.id !== id));
    } else {
      alert("Failed to delete — category may still have products.");
    }
  }

  const FormRow = (
    <div className="bg-[var(--accent)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Name *</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Bags" className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Image URL (optional)</label>
          <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="https://…" className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600 mb-1 block">Description (optional)</label>
        <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Short description…" className="w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
      </div>
      {error && <p className="text-red-500 text-xs">{error}</p>}
      <div className="flex gap-2">
        <button onClick={save} disabled={saving}
          className="flex items-center gap-1.5 bg-[var(--primary)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-60">
          <Check className="w-4 h-4" /> {saving ? "Saving…" : "Save"}
        </button>
        <button onClick={cancelForm} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 px-3 py-2">
          <X className="w-4 h-4" /> Cancel
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {!showAdd && !editId && (
        <button onClick={() => { setShowAdd(true); setForm(empty); setEditId(null); }}
          className="flex items-center gap-2 bg-[var(--primary)] text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:opacity-90">
          <Plus className="w-4 h-4" /> Add Category
        </button>
      )}

      {showAdd && FormRow}

      <div className="bg-white border border-[var(--border)] rounded-xl overflow-hidden">
        {items.length === 0 ? (
          <div className="py-12 text-center text-gray-400 flex flex-col items-center gap-2">
            <FolderOpen className="w-8 h-8" />
            <p className="text-sm">No categories yet</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-[var(--border)]">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-600">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-600 hidden sm:table-cell">Slug</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-600 hidden md:table-cell">Description</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {items.map((cat) => (
                <>
                  <tr key={cat.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-[var(--foreground)] flex items-center gap-2">
                      {cat.image && <img src={cat.image} alt={cat.name} className="w-7 h-7 rounded object-cover" />}
                      {cat.name}
                    </td>
                    <td className="px-4 py-3 text-gray-400 font-mono text-xs hidden sm:table-cell">{cat.slug}</td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{cat.description ?? "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 justify-end">
                        <button onClick={() => startEdit(cat)} className="p-1.5 text-gray-400 hover:text-[var(--primary)] rounded-lg hover:bg-[var(--accent)]" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(cat.id, cat.name)} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {editId === cat.id && (
                    <tr key={`${cat.id}-edit`}>
                      <td colSpan={4} className="px-4 py-2">{FormRow}</td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
