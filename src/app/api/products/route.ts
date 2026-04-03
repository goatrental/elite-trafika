import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const SESSION_TOKEN = "elitetrafika_admin_session_2026";

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");
  return session?.value === SESSION_TOKEN;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const where = category ? { category } : {};

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(products);
  } catch (e) {
    console.error("Products GET error:", e);
    return NextResponse.json(
      { error: "Nepodařilo se načíst produkty", detail: String(e) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Neautorizováno" }, { status: 401 });
    }

    const body = await request.json();
    const { name, description, price, image, category, subcategory, badge, stock } = body;

    if (!name || !price || !category) {
      return NextResponse.json(
        { error: "Název, cena a kategorie jsou povinné" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        description: description || "",
        price: String(price),
        image: image || "",
        category,
        subcategory: subcategory || "",
        badge: badge || "",
        stock: parseInt(stock) || 0,
        active: true,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Nepodařilo se vytvořit produkt" },
      { status: 500 }
    );
  }
}
