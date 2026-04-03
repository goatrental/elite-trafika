"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface ProductData {
  id?: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  subcategory: string;
  badge: string;
  stock: number;
  active: boolean;
}

const SUBCATEGORY_OPTIONS: Record<string, string[]> = {
  cannabis: ["Květy", "Jointy", "Edibles", "CBD Oleje", "Příslušenství"],
  lihoviny: ["Absint", "Whiskey", "Rum", "Vodka", "Gin", "Likéry"],
  pivo: ["České klasiky", "IPA", "Stout", "Ležák", "Import", "Řemeslné"],
  cigarety: ["Cigarety", "Tabák", "Vape sety", "E-Liquidy", "Pody", "Papírky"],
  vape: ["Mody", "Tanky", "Coily", "Baterie", "Drip Tipy", "Sety"],
  prislusenstvi: ["Drtiče", "Bongy", "Dýmky", "Papírky", "Zapalovače", "Úložné boxy"],
  "tyson-cannabis": ["Květy", "Jointy", "Edibles"],
  "tyson-vapes": ["Jednorázové", "Nabíjecí", "Příchutě"],
  "tyson-merch": ["Oblečení", "Příslušenství", "Limitovaná edice"],
};

const CATEGORY_LABELS: Record<string, string> = {
  cannabis: "Cannabis",
  lihoviny: "Lihoviny",
  pivo: "Pivo",
  cigarety: "Cigarety",
  vape: "Vape",
  prislusenstvi: "Příslušenství",
  "tyson-cannabis": "Tyson Cannabis",
  "tyson-vapes": "Tyson Vapes",
  "tyson-merch": "Tyson Merch",
};

const CATEGORIES = Object.keys(CATEGORY_LABELS);

export default function ProductForm({
  product,
}: {
  product?: ProductData;
}) {
  const router = useRouter();
  const isEditing = !!product?.id;

  const [form, setForm] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price: product?.price?.toString() || "",
    image: product?.image || "",
    category: product?.category || "",
    subcategory: product?.subcategory || "",
    badge: product?.badge || "",
    stock: product?.stock?.toString() || "0",
  });

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const subcategories = form.category
    ? SUBCATEGORY_OPTIONS[form.category] || []
    : [];

  function updateField(field: string, value: string) {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      // Reset subcategory when category changes
      if (field === "category") {
        updated.subcategory = "";
      }
      return updated;
    });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        updateField("image", data.url);
      } else {
        const data = await res.json();
        setError(data.error || "Nepodařilo se nahrát obrázek");
      }
    } catch {
      setError("Chyba při nahrávání obrázku");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const url = isEditing
        ? `/api/products/${product!.id}`
        : "/api/products";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        router.push("/admin/products");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || "Nepodařilo se uložit produkt");
      }
    } catch {
      setError("Chyba při ukládání produktu");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Název produktu *
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors"
          placeholder="Zadejte název produktu"
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Popis
        </label>
        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          rows={4}
          className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors resize-none"
          placeholder="Popis produktu"
        />
      </div>

      {/* Price and Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Cena (Kč) *
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors"
            placeholder="0.00"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Sklad (ks)
          </label>
          <input
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => updateField("stock", e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors"
            placeholder="0"
          />
        </div>
      </div>

      {/* Category and Subcategory */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Kategorie *
          </label>
          <select
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors"
            required
          >
            <option value="">Vyberte kategorii</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Podkategorie
          </label>
          <select
            value={form.subcategory}
            onChange={(e) => updateField("subcategory", e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors"
            disabled={!form.category}
          >
            <option value="">Vyberte podkategorii</option>
            {subcategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Badge */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Badge (štítek)
        </label>
        <input
          type="text"
          value={form.badge}
          onChange={(e) => updateField("badge", e.target.value)}
          className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors"
          placeholder="např. Novinka, Akce, Bestseller"
        />
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Obrázek produktu
        </label>
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-[#2a2a2a] rounded-lg cursor-pointer hover:border-[#4ade80] transition-colors bg-[#0a0a0a]">
              <div className="text-center">
                {uploading ? (
                  <p className="text-gray-400 text-sm">Nahrávání...</p>
                ) : (
                  <>
                    <p className="text-gray-400 text-sm">
                      Klikněte pro nahrání obrázku
                    </p>
                    <p className="text-gray-600 text-xs mt-1">
                      JPEG, PNG, WebP, GIF
                    </p>
                  </>
                )}
              </div>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
            {form.image && (
              <input
                type="text"
                value={form.image}
                onChange={(e) => updateField("image", e.target.value)}
                className="w-full mt-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-gray-400 text-xs focus:outline-none focus:border-[#4ade80] transition-colors"
                placeholder="URL obrázku"
              />
            )}
          </div>
          {form.image && (
            <div className="w-32 h-32 rounded-lg overflow-hidden border border-[#2a2a2a] flex-shrink-0 bg-[#0a0a0a]">
              <Image
                src={form.image}
                alt="Náhled"
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-4 pt-4">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#4ade80] hover:bg-[#22c55e] disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          {saving
            ? "Ukládání..."
            : isEditing
            ? "Uložit změny"
            : "Vytvořit produkt"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="text-gray-400 hover:text-white px-6 py-3 transition-colors"
        >
          Zrušit
        </button>
      </div>
    </form>
  );
}
