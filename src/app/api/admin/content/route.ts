import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

/** GET /api/admin/content?page=home — returns all content rows for a page */
export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page");
    const rows = await prisma.siteContent.findMany({
      where: page ? { page } : undefined,
      orderBy: { key: "asc" },
    });
    return NextResponse.json(rows);
  } catch (e) {
    if (e instanceof Response) return e;
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

/** PUT /api/admin/content — upsert a single content key */
export async function PUT(request: Request) {
  try {
    await requireAdmin(request);
    const { key, value, type, label, page, section } = await request.json();
    if (!key) return NextResponse.json({ error: "key is required" }, { status: 400 });

    const row = await prisma.siteContent.upsert({
      where: { key },
      create: { key, value: value ?? "", type: type ?? "text", label: label ?? key, page: page ?? "general", section: section ?? "general" },
      update: { value: value ?? "" },
    });
    return NextResponse.json(row);
  } catch (e) {
    if (e instanceof Response) return e;
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
