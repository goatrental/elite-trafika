"use client";

import { useState, useEffect } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  badge: string;
  image: string;
  stock: number;
  subcategory: string;
}

interface OldProduct {
  name: string;
  desc: string;
  price: string;
  badge?: string;
  image?: string;
}

interface Category {
  icon: string;
  title: string;
  description: string;
  items: string[];
  accent: "green" | "gold";
  products: OldProduct[];
  dbCategory: string;
}

const categories: Category[] = [
  {
    icon: "🍁",
    title: "Cannabis",
    dbCategory: "cannabis",
    description:
      "Prvotřídní cannabis květy, jointy, edibles, CBD oleje a příslušenství. Pečlivě vybraný sortiment od top pěstitelů.",
    items: ["Květy", "Jointy", "Edibles", "CBD Oleje", "Příslušenství"],
    accent: "green",
    products: [
      { name: "OG Kush Květ", desc: "Klasický indica-dominant hybrid, zemitá & borová vůně", price: "250 Kč/g", badge: "Oblíbené" },
      { name: "Sour Diesel", desc: "Energizující sativa, diesel & citrusové tóny", price: "280 Kč/g", badge: "Top Shelf" },
      { name: "Blue Dream Joint", desc: "Vyvážený hybrid, sladká borůvková chuť, 1g joint", price: "150 Kč" },
      { name: "CBD Olej 30ml", desc: "Full-spectrum CBD, 1000mg, přírodní příchuť", price: "890 Kč" },
      { name: "THC Gummies 10ks", desc: "Mix ovocných příchutí, 10mg na kus", price: "350 Kč", badge: "Novinka" },
      { name: "Granddaddy Purple", desc: "Relaxační indica, hroznové & borůvkové aroma", price: "260 Kč/g" },
      { name: "Jack Herer", desc: "Kreativní sativa, kořeněná borová příchuť", price: "290 Kč/g", badge: "Premium" },
      { name: "Moon Rocks", desc: "Květ + olej + kief, ultra silné", price: "450 Kč/g", badge: "Fire" },
    ],
  },
  {
    icon: "🥃",
    title: "Lihoviny & Absint",
    dbCategory: "lihoviny",
    description:
      "Řemeslné destiláty, prémiový absint, whiskey, rum a další. Vzácné lahve a lokální oblíbenci.",
    items: ["Absint", "Whiskey", "Rum", "Vodka", "Gin", "Likéry"],
    accent: "gold",
    products: [
      { name: "Absint Green Fairy 70%", desc: "Tradiční český absint, recept s pelyňkem", price: "690 Kč", badge: "Bestseller" },
      { name: "Absint Red 60%", desc: "Kořeněný skořicový absint, hladký dojem", price: "590 Kč" },
      { name: "Jack Daniel's Tennessee", desc: "Klasická americká whiskey, 700ml", price: "650 Kč" },
      { name: "Havana Club 7 Años", desc: "Prémiový kubánský rum, zráno 7 let", price: "720 Kč" },
      { name: "Absolut Vodka 1L", desc: "Švédská vodka, čistá & hladká", price: "420 Kč" },
      { name: "Hendrick's Gin", desc: "Skotský gin, okurka & růže", price: "890 Kč", badge: "Premium" },
      { name: "Jägermeister 700ml", desc: "56 bylin & koření, německá klasika", price: "490 Kč" },
      { name: "Becherovka Original", desc: "Český bylinný likér, skořice & anýz", price: "320 Kč" },
    ],
  },
  {
    icon: "🍺",
    title: "Pivo",
    dbCategory: "pivo",
    description:
      "České řemeslné pivo, mezinárodní importy, IPA, stouty a sezónní speciality.",
    items: ["Řemeslné", "České klasiky", "IPA", "Stout", "Ležák", "Import"],
    accent: "gold",
    products: [
      { name: "Pilsner Urquell 500ml", desc: "Originální český plzeň, zlatý & svěží", price: "45 Kč", badge: "Klasika" },
      { name: "Kozel Černý 500ml", desc: "Český tmavý ležák, karamel & slad", price: "39 Kč" },
      { name: "Brewdog Punk IPA", desc: "Skotská IPA, tropický chmel, 330ml", price: "89 Kč" },
      { name: "Guinness Draught 440ml", desc: "Irský dry stout, krémový & hladký", price: "95 Kč" },
      { name: "Staropramen Nefil. 500ml", desc: "Nefiltrovaný český ležák, plná chuť", price: "42 Kč" },
      { name: "Hoegaarden White 330ml", desc: "Belgické pšeničné pivo, koriandr & pomeranč", price: "75 Kč", badge: "Import" },
      { name: "Budvar Original 500ml", desc: "Český prémiový ležák, Budweiser Budvar", price: "45 Kč" },
      { name: "Matuška Raptor IPA 330ml", desc: "České řemeslné IPA, tropické tóny", price: "79 Kč" },
    ],
  },
  {
    icon: "🚬",
    title: "Cigarety & Tabák",
    dbCategory: "cigarety",
    description:
      "Kompletní nabídka cigaret, tabáku na balení, vape zařízení, e-liquidů & podů.",
    items: ["Cigarety", "Tabák", "Vape sety", "E-Liquidy", "Pody", "Papírky"],
    accent: "green",
    products: [
      { name: "Marlboro Gold", desc: "Jemná chuť, 20 cigaret", price: "140 Kč" },
      { name: "Camel Blue", desc: "Mírné & vyvážené, 20 kusů", price: "135 Kč" },
      { name: "Lucky Strike Click", desc: "Kapsle filtr, svěží mentol", price: "145 Kč", badge: "Oblíbené" },
      { name: "Tabák na balení 30g", desc: "American Spirit organický blend", price: "280 Kč" },
      { name: "IQOS TEREA náplně", desc: "Zahřívaný tabák, různé příchutě", price: "150 Kč/bal" },
      { name: "RAW Classic Papírky", desc: "Nerafinované papírky, king size", price: "55 Kč" },
      { name: "Winston Red", desc: "Plná chuť, 20 kusů", price: "130 Kč" },
      { name: "OCB Slim Filtry", desc: "Ultra-slim filtry, 120 kusů", price: "45 Kč" },
    ],
  },
  {
    icon: "💨",
    title: "Vape & Gear",
    dbCategory: "vape",
    description:
      "Nejnovější vape mody, tanky, coily, baterie a prémiové příslušenství pro každého vapera.",
    items: ["Mody", "Tanky", "Coily", "Baterie", "Drip Tipy", "Sety"],
    accent: "green",
    products: [
      { name: "ELFBAR BC5000", desc: "Jednorázový vape, 5000 potahů, více příchutí", price: "290 Kč", badge: "Hit" },
      { name: "Tyson 2.0 Heavy Weight", desc: "7000 potahů, Mike Tyson signature edice", price: "390 Kč", badge: "Tyson" },
      { name: "VAPORESSO XROS 4", desc: "Pod systém, nastavitelný airflow, 1000mAh", price: "890 Kč" },
      { name: "SMOK Nord 5 Kit", desc: "Pod mod set, 80W, 2000mAh baterie", price: "1 090 Kč" },
      { name: "Lost Mary MO5000", desc: "Jednorázový mesh coil, 5000 potahů", price: "270 Kč" },
      { name: "Náhradní coily 5ks", desc: "Kompatibilní se SMOK/Vaporesso, 0.8Ω", price: "250 Kč" },
      { name: "E-Liquid 60ml", desc: "Prémiový juice, 3mg nik, ovocné příchutě", price: "220 Kč" },
      { name: "18650 Baterie pár", desc: "Samsung 25R, 2500mAh, high drain", price: "350 Kč" },
    ],
  },
  {
    icon: "🎯",
    title: "Příslušenství",
    dbCategory: "prislusenstvi",
    description:
      "Papírky, drtiče, bongy, dýmky, zapalovače a vše co potřebuješ.",
    items: ["Drtiče", "Bongy", "Dýmky", "Papírky", "Zapalovače", "Úložné boxy"],
    accent: "gold",
    products: [
      { name: "Kovový drtič 4-dílný", desc: "Titanový povrch, kief zásobník, 55mm", price: "250 Kč", badge: "Bestseller" },
      { name: "Skleněný bong 30cm", desc: "Borosilikátové sklo, ice catcher, 14mm joint", price: "890 Kč" },
      { name: "Dřevěná dýmka Classic", desc: "Ručně vyřezávaná, odnímatelná hlavička", price: "320 Kč" },
      { name: "Clipper zapalovače sada", desc: "4 kusy, plnitelné, cannabis motivy", price: "150 Kč" },
      { name: "Pachově odolný sáček", desc: "Uhlíková výstelka, zamykatelný, střední", price: "420 Kč" },
      { name: "Rolling Tray velký", desc: "Kovový tác, zaoblené hrany, potisk", price: "220 Kč" },
      { name: "Dab Tool sada", desc: "Nerezová ocel, 5 dílů, silikonová podložka", price: "320 Kč", badge: "Novinka" },
      { name: "Dózy na bylinky 3ks", desc: "UV-odolné sklo, vzduchotěsný uzávěr", price: "350 Kč" },
    ],
  },
];

export default function Categories() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const selectedCat = categories.find((c) => c.title === openCategory);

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
    <section id="categories" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-green-brand uppercase tracking-[0.3em] text-sm mb-3">
            Co nabízíme
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Naše <span className="neon-green">Produkty</span>
          </h2>
          <div className="w-24 h-0.5 bg-green-brand/50 mx-auto" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              onClick={() => {
                setOpenCategory(cat.title);
                setFilter("all");
              }}
              className={`card-hover bg-white/[0.03] border rounded-lg p-6 cursor-pointer ${
                cat.accent === "green"
                  ? "border-green-brand/20 hover:border-green-brand/50"
                  : "border-gold-brand/20 hover:border-gold-brand/50"
              }`}
            >
              <div className="text-5xl mb-4 icon-pulse inline-block">
                {cat.icon}
              </div>

              <h3
                className={`text-xl font-bold mb-3 ${
                  cat.accent === "green"
                    ? "text-green-brand"
                    : "text-gold-brand"
                }`}
              >
                {cat.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {cat.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className={`text-xs px-2.5 py-1 rounded-full border ${
                      cat.accent === "green"
                        ? "border-green-brand/20 text-green-brand/70"
                        : "border-gold-brand/20 text-gold-brand/70"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div
                className={`mt-4 pt-3 border-t flex items-center gap-2 text-xs ${
                  cat.accent === "green"
                    ? "border-green-brand/10 text-green-brand/50"
                    : "border-gold-brand/10 text-gold-brand/50"
                }`}
              >
                <span>Prohlédnout produkty</span>
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product List Modal */}
      {selectedCat && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm"
          onClick={() => setOpenCategory(null)}
        >
          <div className="min-h-full flex items-start justify-center p-4 pt-10 sm:pt-16">
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-4xl rounded-2xl border overflow-hidden bg-[#0d0d0d] ${
                selectedCat.accent === "green"
                  ? "border-green-brand/30"
                  : "border-gold-brand/30"
              }`}
              style={{
                animation: "modalIn 0.25s ease-out",
              }}
            >
              {/* Modal header */}
              <div
                className={`relative p-6 sm:p-8 border-b ${
                  selectedCat.accent === "green"
                    ? "border-green-brand/20"
                    : "border-gold-brand/20"
                }`}
              >
                <div
                  className={`absolute inset-0 opacity-[0.04] ${
                    selectedCat.accent === "green"
                      ? "bg-[radial-gradient(circle_at_30%_50%,#4ade80,transparent_70%)]"
                      : "bg-[radial-gradient(circle_at_30%_50%,#fbbf24,transparent_70%)]"
                  }`}
                />
                <button
                  onClick={() => setOpenCategory(null)}
                  className="absolute top-3 right-3 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-10 cursor-pointer"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <div className="relative flex items-center gap-4">
                  <span className="text-5xl">{selectedCat.icon}</span>
                  <div>
                    <h3
                      className={`text-2xl sm:text-3xl font-bold ${
                        selectedCat.accent === "green"
                          ? "text-green-brand"
                          : "text-gold-brand"
                      }`}
                    >
                      {selectedCat.title}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {loading ? "Načítání..." : `${dbProducts.length} produktů skladem`}
                    </p>
                  </div>
                </div>

                {/* Filter tags */}
                <div className="relative flex flex-wrap items-center gap-2 mt-5">
                  <button
                    onClick={() => setFilter("all")}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      filter === "all"
                        ? selectedCat.accent === "green"
                          ? "border-green-brand bg-green-brand/10 text-green-brand"
                          : "border-gold-brand bg-gold-brand/10 text-gold-brand"
                        : "border-gray-700 text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    Vše
                  </button>
                  {selectedCat.items.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setFilter(tag)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        filter === tag
                          ? selectedCat.accent === "green"
                            ? "border-green-brand bg-green-brand/10 text-green-brand"
                            : "border-gold-brand bg-gold-brand/10 text-gold-brand"
                          : "border-gray-700 text-gray-400 hover:border-gray-500"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product list */}
              <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
                {loading ? (
                  <div className="text-center py-12 text-gray-500">Načítání produktů...</div>
                ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(filter === "all" ? dbProducts : dbProducts.filter(p => p.subcategory === filter)).map((product) => (
                    <div
                      key={product.id}
                      className={`group flex items-start gap-4 p-4 rounded-xl border bg-white/[0.02] hover:bg-white/[0.05] transition-all ${
                        selectedCat.accent === "green"
                          ? "border-green-brand/10 hover:border-green-brand/30"
                          : "border-gold-brand/10 hover:border-gold-brand/30"
                      }`}
                    >
                      <div
                        className={`shrink-0 w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden ${
                          selectedCat.accent === "green"
                            ? "bg-green-brand/5 border border-green-brand/15"
                            : "bg-gold-brand/5 border border-gold-brand/15"
                        }`}
                      >
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <svg className={`w-7 h-7 ${selectedCat.accent === "green" ? "text-green-brand/30" : "text-gold-brand/30"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                            <span
                              className={`shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                selectedCat.accent === "green"
                                  ? "bg-green-brand/15 text-green-brand"
                                  : "bg-gold-brand/15 text-gold-brand"
                              }`}
                            >
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span
                            className={`text-sm font-bold ${
                              selectedCat.accent === "green"
                                ? "text-green-brand"
                                : "text-gold-brand"
                            }`}
                          >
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

              {/* Modal footer */}
              <div
                className={`p-4 sm:p-6 border-t text-center ${
                  selectedCat.accent === "green"
                    ? "border-green-brand/20"
                    : "border-gold-brand/20"
                }`}
              >
                <p className="text-gray-600 text-xs">
                  Navštivte náš obchod pro kompletní nabídku &bull; Ceny se mohou lišit
                </p>
              </div>
            </div>
          </div>

          <style jsx>{`
            @keyframes modalIn {
              from {
                opacity: 0;
                transform: scale(0.95) translateY(10px);
              }
              to {
                opacity: 1;
                transform: scale(1) translateY(0);
              }
            }
          `}</style>
        </div>
      )}
    </section>
  );
}
