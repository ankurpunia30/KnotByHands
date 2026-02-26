"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, Trash2, Loader2, ArrowLeft, ImagePlus } from "lucide-react";
import type { Category } from "@/types";

interface Variant { name: string; value: string; stock: number; price_modifier: number }

export default function AddProductForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Core fields
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [comparePrice, setComparePrice] = useState("");
  const [stock, setStock] = useState("0");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [images, setImages] = useState<string[]>([""]);
  const [variants, setVariants] = useState<Variant[]>([]);

  function addImage() { setImages((p) => [...p, ""]); }
  function updateImage(i: number, v: string) { setImages((p) => p.map((x, j) => j === i ? v : x)); }
  function removeImage(i: number) { setImages((p) => p.filter((_, j) => j !== i)); }

  function addVariant() { setVariants((p) => [...p, { name: "Color", value: "", stock: 0, price_modifier: 0 }]); }
  function updateVariant(i: number, key: keyof Variant, val: string | number) {
    setVariants((p) => p.map((v, j) => j === i ? { ...v, [key]: val } : v));
  }
  function removeVariant(i: number) { setVariants((p) => p.filter((_, j) => j !== i)); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const res = await fetch("/api/dashboard/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name, description,
        price: parseFloat(price),
        compare_price: comparePrice ? parseFloat(comparePrice) : undefined,
        stock: parseInt(stock),
        category_id: categoryId,
        images: images.filter(Boolean),
        is_featured: isFeatured,
        is_active: isActive,
        variants: variants.map((v) => ({ ...v, stock: Number(v.stock), price_modifier: Number(v.price_modifier) })),
      }),
    });
    const json = await res.json();
    if (!res.ok) { setError(json.error ?? "Failed to save"); setSaving(false); return; }
    router.push("/dashboard/products");
    router.refresh();
  }

  const inputClass = "w-full px-4 py-2.5 text-sm border border-[var(--border)] rounded-xl focus:outline-none focus:border-[var(--primary)]";
  const labelClass = "block text-sm font-medium text-[var(--foreground)] mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-3xl">
      {/* Basic info */}
      <section className="bg-white rounded-2xl border border-[var(--border)] p-6 flex flex-col gap-4">
        <h3 className="font-semibold text-[var(--foreground)]">Basic Information</h3>
        <div>
          <label className={labelClass}>Product Name *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="e.g. Boho Crochet Tote Bag" />
        </div>
        <div>
          <label className={labelClass}>Description *</label>
          <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className={`${inputClass} resize-none`} placeholder="Describe the product — materials, dimensions, care instructions..." />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Price (₹) *</label>
            <input required type="number" min="1" step="1" value={price} onChange={(e) => setPrice(e.target.value)} className={inputClass} placeholder="599" />
          </div>
          <div>
            <label className={labelClass}>Compare Price (₹) <span className="text-gray-400 font-normal">optional</span></label>
            <input type="number" min="1" step="1" value={comparePrice} onChange={(e) => setComparePrice(e.target.value)} className={inputClass} placeholder="799" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Stock *</label>
            <input required type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Category *</label>
            <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputClass}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="w-4 h-4 accent-[var(--primary)]" />
            Featured on homepage
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} className="w-4 h-4 accent-[var(--primary)]" />
            Active (visible in shop)
          </label>
        </div>
      </section>

      {/* Images */}
      <section className="bg-white rounded-2xl border border-[var(--border)] p-6 flex flex-col gap-4">
        <h3 className="font-semibold text-[var(--foreground)]">Product Images</h3>
        <p className="text-xs text-gray-400 -mt-2">Paste image URLs (e.g. from Unsplash, Cloudinary, or any public link)</p>
        {images.map((url, i) => (
          <div key={i} className="flex gap-2 items-center">
            <input value={url} onChange={(e) => updateImage(i, e.target.value)} className={`${inputClass} flex-1`} placeholder="https://images.unsplash.com/..." />
            {url && <img src={url} alt="" className="w-10 h-10 rounded-lg object-cover border border-[var(--border)]" onError={(e) => (e.currentTarget.style.display = "none")} />}
            {images.length > 1 && (
              <button type="button" onClick={() => removeImage(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
            )}
          </div>
        ))}
        <button type="button" onClick={addImage} className="flex items-center gap-2 text-sm text-[var(--primary)] hover:underline w-fit">
          <ImagePlus className="w-4 h-4" /> Add another image
        </button>
      </section>

      {/* Variants */}
      <section className="bg-white rounded-2xl border border-[var(--border)] p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-[var(--foreground)]">Variants <span className="text-gray-400 font-normal text-sm">(optional)</span></h3>
            <p className="text-xs text-gray-400 mt-0.5">Add colors, sizes, or any other options</p>
          </div>
          <button type="button" onClick={addVariant} className="flex items-center gap-1.5 text-sm bg-[var(--accent)] text-[var(--foreground)] px-3 py-1.5 rounded-full hover:opacity-80">
            <PlusCircle className="w-3.5 h-3.5" /> Add Variant
          </button>
        </div>
        {variants.length > 0 && (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-4 gap-2 text-xs font-medium text-gray-500 px-1">
              <span>Type (e.g. Color)</span><span>Value (e.g. Red)</span><span>Stock</span><span>Price +/-</span>
            </div>
            {variants.map((v, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 items-center">
                <input value={v.name} onChange={(e) => updateVariant(i, "name", e.target.value)} className={inputClass} placeholder="Color" />
                <input value={v.value} onChange={(e) => updateVariant(i, "value", e.target.value)} className={inputClass} placeholder="Red" />
                <input type="number" min="0" value={v.stock} onChange={(e) => updateVariant(i, "stock", e.target.value)} className={inputClass} />
                <div className="flex items-center gap-1">
                  <input type="number" value={v.price_modifier} onChange={(e) => updateVariant(i, "price_modifier", e.target.value)} className={inputClass} placeholder="0" />
                  <button type="button" onClick={() => removeVariant(i)} className="text-red-400 hover:text-red-600 flex-shrink-0"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="flex gap-3 pb-8">
        <button type="button" onClick={() => router.back()} className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border)] rounded-full text-sm font-medium hover:border-[var(--primary)] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button type="submit" disabled={saving} className="flex items-center gap-2 bg-[var(--primary)] text-white px-6 py-2.5 rounded-full text-sm font-semibold disabled:opacity-60 hover:opacity-90">
          {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : "Save Product"}
        </button>
      </div>
    </form>
  );
}
