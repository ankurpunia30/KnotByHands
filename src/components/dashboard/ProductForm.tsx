"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, Trash2, Loader2, ArrowLeft } from "lucide-react";
import type { Category, Product } from "@/types";
import ImageUploader from "@/components/ui/ImageUploader";

interface Variant { id?: string; name: string; value: string; stock: number; price_modifier: number }

interface Props {
  categories: Category[];
  product?: Product; // if provided → edit mode
}

export default function ProductForm({ categories, product }: Props) {
  const router = useRouter();
  const isEdit = !!product;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [comparePrice, setComparePrice] = useState(String(product?.compare_price ?? ""));
  const [stock, setStock] = useState(String(product?.stock ?? "0"));
  const [categoryId, setCategoryId] = useState(product?.category_id ?? categories[0]?.id ?? "");
  const [isFeatured, setIsFeatured] = useState(product?.is_featured ?? false);
  const [isActive, setIsActive] = useState(product?.is_active ?? true);
  const [images, setImages] = useState<string[]>(product?.images?.length ? product.images : [""]);
  const [variants, setVariants] = useState<Variant[]>(
    product?.variants?.map((v) => ({ id: v.id, name: v.name, value: v.value, stock: v.stock, price_modifier: v.price_modifier })) ?? []
  );

  function addVariant() { setVariants((p) => [...p, { name: "Color", value: "", stock: 0, price_modifier: 0 }]); }
  function updateVariant(i: number, key: keyof Variant, val: string | number) {
    setVariants((p) => p.map((v, j) => j === i ? { ...v, [key]: val } : v));
  }
  function removeVariant(i: number) { setVariants((p) => p.filter((_, j) => j !== i)); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const payload = {
      name, description,
      price: parseFloat(price),
      compare_price: comparePrice ? parseFloat(comparePrice) : undefined,
      stock: parseInt(stock),
      category_id: categoryId,
      images: images.filter(Boolean),
      is_featured: isFeatured,
      is_active: isActive,
      variants: variants.map((v) => ({ ...v, stock: Number(v.stock), price_modifier: Number(v.price_modifier) })),
    };

    const res = await fetch(
      isEdit ? `/api/dashboard/products/${product!.id}` : "/api/dashboard/products",
      {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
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
        <div>
          <h3 className="font-semibold text-[var(--foreground)]">Product Images</h3>
          <p className="text-xs text-gray-400 mt-0.5">Upload photos or paste public image URLs. First image is the cover.</p>
        </div>
        <ImageUploader images={images} onChange={setImages} />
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
          {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : isEdit ? "Save Changes" : "Save Product"}
        </button>
      </div>
    </form>
  );
}
