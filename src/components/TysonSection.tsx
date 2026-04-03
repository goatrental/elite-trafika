"use client";

import { useState, useEffect } from "react";

interface DbProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  badge: string;
  image: string;
  stock: number;
  subcategory: string;
}

interface TysonCategory {
  icon: string;
  name: string;
  desc: string;
  tags: string[];
  dbCategory: string;
}

const tysonCategories: TysonCategory[] = [
  {
    icon: "🥊",
    name: "Tyson 2.0 Cannabis",
    desc: "Prémiová cannabis řada od Iron Mikea. Legendární odrůdy, nepřekonatelná kvalita.",
    tags: ["Květy", "Jointy", "Edibles"],
    dbCategory: "tyson-cannabis",
  },
  {
    icon: "💨",
    name: "Tyson Vapes",
    desc: "Silné jednorázové vapes s odvážnými příchutěmi a maximálními mraky.",
    tags: ["Jednorázové", "Nabíjecí", "Příchutě"],
    dbCategory: "tyson-vapes",
  },
  {
    icon: "🏆",
    name: "Merch & Gear",
    desc: "Oficiální Tyson brandované příslušenství, oblečení & sběratelské kousky.",
    tags: ["Oblečení", "Příslušenství", "Limitovaná edice"],
    dbCategory: "tyson-merch",
  },
];

export default function TysonSection() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [dbProducts, setDbProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(false);

  const selectedCat = tysonCategories.find((c) => c.name === openCategory);

  useEffect(() => {
    if (selectedCat) {
      setLoading(true);
      fetch(`/api/products?category=${selectedCat.dbCategory}`)
        .then((r) => r.json())
        .then((data) => { setDbProducts(data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [openCategory]);

  return (
    <section id="tyson" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.05),transparent_70%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <p className="text-gold-brand uppercase tracking-[0.3em] text-sm mb-3">
            Exkluzivní
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="neon-gold">Mike Tyson</span> Kolekce
          </h2>
          <div className="w-24 h-0.5 bg-gold-brand/50 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Oficiální produkty Mike Tysona. Prémiová kvalita cannabis, vapes &amp;
            merch přímo od šampiona.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {tysonCategories.map((product) => (
            <div
              key={product.name}
              onClick={() => setOpenCategory(product.name)}
              className="card-hover bg-white/[0.03] border border-gold-brand/20 hover:border-gold-brand/50 rounded-lg p-6 text-center cursor-pointer"
            >
              <div className="text-5xl mb-4">{product.icon}</div>
              <h3 className="text-xl font-bold text-gold-brand mb-3">
                {product.name}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {product.desc}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full border border-gold-brand/20 text-gold-brand/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-gold-brand/10 flex items-center justify-center gap-2 text-xs text-gold-brand/50">
                <span>Prohlédnout produkty</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tyson Product Modal */}
      {selectedCat && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm"
          onClick={() => setOpenCategory(null)}
        >
          <div className="min-h-full flex items-start justify-center p-4 pt-10 sm:pt-16">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-gold-brand/30 overflow-hidden bg-[#0d0d0d]"
              style={{ animation: "modalIn 0.25s ease-out" }}
            >
              {/* Header */}
              <div className="relative p-6 sm:p-8 border-b border-gold-brand/20">
                <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_30%_50%,#fbbf24,transparent_70%)]" />
                <button
                  onClick={() => setOpenCategory(null)}
                  className="absolute top-3 right-3 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-10 cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="relative flex items-center gap-4">
                  <span className="text-5xl">{selectedCat.icon}</span>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gold-brand">
                      {selectedCat.name}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {loading ? "Načítání..." : `${dbProducts.length} produktů skladem`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
                {loading ? (
                  <div className="text-center py-12 text-gray-500">Načítání produktů...</div>
                ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dbProducts.map((product) => (
                    <div
                      key={product.id}
                      className="group flex items-start gap-4 p-4 rounded-xl border border-gold-brand/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-gold-brand/30 transition-all"
                    >
                      <div className="shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-sm font-medium text-gold-brand/40 bg-gold-brand/5 border border-gold-brand/15 overflow-hidden">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <svg className="w-7 h-7 text-gold-brand/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-white truncate">
                            {product.name}
                          </h4>
                          {product.badge && (
                            <span className="shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium bg-gold-brand/15 text-gold-brand">
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-bold text-gold-brand">
                            {product.price}
                          </span>
                          <span className={`text-[10px] uppercase tracking-wider ${product.stock > 0 ? "text-gray-600" : "text-red-500"}`}>
                            {product.stock > 0 ? `${product.stock} ks skladem` : "Vyprodáno"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 sm:p-6 border-t border-gold-brand/20 text-center">
                <p className="text-gray-600 text-xs">
                  Oficiální Mike Tyson produkty &bull; Navštivte náš obchod pro kompletní nabídku
                </p>
              </div>
            </div>
          </div>

          <style jsx>{`
            @keyframes modalIn {
              from { opacity: 0; transform: scale(0.95) translateY(10px); }
              to { opacity: 1; transform: scale(1) translateY(0); }
            }
          `}</style>
        </div>
      )}
    </section>
  );
}
