import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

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

export default async function AdminDashboard() {
  const totalProducts = await prisma.product.count();

  const categoryCounts = await prisma.product.groupBy({
    by: ["category"],
    _count: { id: true },
  });

  const lowStockProducts = await prisma.product.findMany({
    where: { stock: { lt: 5 } },
    orderBy: { stock: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <StatCard label="Celkem produktů" value={totalProducts} accent />
        <StatCard
          label="Aktivní kategorie"
          value={categoryCounts.length}
        />
        <StatCard
          label="Nízký sklad"
          value={lowStockProducts.length}
          warning={lowStockProducts.length > 0}
        />
        <StatCard
          label="Vyprodáno"
          value={lowStockProducts.filter((p) => p.stock === 0).length}
          warning={lowStockProducts.some((p) => p.stock === 0)}
        />
      </div>

      {/* Category Breakdown */}
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Produkty podle kategorií</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categoryCounts.map((cat) => (
            <div
              key={cat.category}
              className="flex items-center justify-between bg-[#0a0a0a] rounded-lg px-4 py-3 border border-[#2a2a2a]"
            >
              <span className="text-gray-300 text-sm">
                {CATEGORY_LABELS[cat.category] || cat.category}
              </span>
              <span className="text-[#4ade80] font-semibold">{cat._count.id}</span>
            </div>
          ))}
          {categoryCounts.length === 0 && (
            <p className="text-gray-500 text-sm col-span-full">Žádné produkty</p>
          )}
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">
          Upozornění na nízký sklad
          {lowStockProducts.length > 0 && (
            <span className="ml-2 text-xs bg-[#fbbf24]/20 text-[#fbbf24] px-2 py-1 rounded-full">
              {lowStockProducts.length}
            </span>
          )}
        </h2>
        {lowStockProducts.length === 0 ? (
          <p className="text-gray-500 text-sm">Všechny produkty mají dostatečný sklad.</p>
        ) : (
          <div className="space-y-2">
            {lowStockProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between bg-[#0a0a0a] rounded-lg px-4 py-3 border border-[#2a2a2a]"
              >
                <div>
                  <span className="text-white text-sm font-medium">{product.name}</span>
                  <span className="text-gray-500 text-xs ml-2">
                    {CATEGORY_LABELS[product.category] || product.category}
                  </span>
                </div>
                <span
                  className={`font-semibold text-sm ${
                    product.stock === 0
                      ? "text-red-400"
                      : "text-[#fbbf24]"
                  }`}
                >
                  {product.stock === 0 ? "Vyprodáno" : `${product.stock} ks`}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
  warning,
}: {
  label: string;
  value: number;
  accent?: boolean;
  warning?: boolean;
}) {
  return (
    <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-4 sm:p-6">
      <p className="text-gray-400 text-xs sm:text-sm mb-1">{label}</p>
      <p
        className={`text-2xl sm:text-3xl font-bold ${
          warning
            ? "text-[#fbbf24]"
            : accent
            ? "text-[#4ade80]"
            : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
