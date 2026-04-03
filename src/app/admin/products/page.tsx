import { prisma } from "@/lib/prisma";
import AdminProductList from "./AdminProductList";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Produkty</h1>
        <a
          href="/admin/products/new"
          className="bg-[#4ade80] hover:bg-[#22c55e] text-black font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
        >
          + Přidat produkt
        </a>
      </div>
      <AdminProductList initialProducts={products} />
    </div>
  );
}
