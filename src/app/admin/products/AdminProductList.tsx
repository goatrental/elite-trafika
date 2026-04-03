"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  subcategory: string;
  badge: string;
  stock: number;
  active: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
}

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

export default function AdminProductList({
  initialProducts,
}: {
  initialProducts: Product[];
}) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.subcategory.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categoryFilter || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Opravdu chcete smazat produkt "${name}"?`)) return;

    setDeleting(id);
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert("Nepodařilo se smazat produkt");
      }
    } catch {
      alert("Chyba při mazání produktu");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Hledat produkt..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-[#141414] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors text-sm"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-[#141414] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#4ade80] focus:ring-1 focus:ring-[#4ade80] transition-colors text-sm"
        >
          <option value="">Všechny kategorie</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* Count */}
      <p className="text-gray-400 text-sm mb-4">
        Zobrazeno {filtered.length} z {products.length} produktů
      </p>

      {/* Table */}
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#2a2a2a]">
                <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Produkt
                </th>
                <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Kategorie
                </th>
                <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Podkategorie
                </th>
                <th className="text-right text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Cena
                </th>
                <th className="text-right text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Sklad
                </th>
                <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Badge
                </th>
                <th className="text-right text-xs font-medium text-gray-400 uppercase tracking-wider px-4 py-3">
                  Akce
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-[#1a1a1a] hover:bg-[#1a1a1a] transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#0a0a0a] border border-[#2a2a2a] overflow-hidden flex-shrink-0">
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={40}
                            height={40}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">
                            N/A
                          </div>
                        )}
                      </div>
                      <span className="text-white text-sm font-medium">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-300 text-sm">
                    {CATEGORY_LABELS[product.category] || product.category}
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm">
                    {product.subcategory || "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-[#4ade80] text-sm font-medium">
                    {product.price}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`text-sm font-medium ${
                        product.stock === 0
                          ? "text-red-400"
                          : product.stock < 5
                          ? "text-[#fbbf24]"
                          : "text-gray-300"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {product.badge ? (
                      <span className="text-xs bg-[#fbbf24]/20 text-[#fbbf24] px-2 py-1 rounded-full">
                        {product.badge}
                      </span>
                    ) : (
                      <span className="text-gray-600 text-sm">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() =>
                          router.push(`/admin/products/${product.id}`)
                        }
                        className="text-xs bg-[#1a1a1a] hover:bg-[#2a2a2a] text-gray-300 hover:text-white border border-[#2a2a2a] px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Upravit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        disabled={deleting === product.id}
                        className="text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {deleting === product.id ? "..." : "Smazat"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-gray-500 text-sm"
                  >
                    Žádné produkty nebyly nalezeny
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
