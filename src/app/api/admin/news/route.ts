import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const news = await prisma.newsItem.findMany({ orderBy: { sortOrder: "asc" } });
    return NextResponse.json(news);
  } catch (e) {
    if (e instanceof Response) return e;
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
    const body = await request.json();
    const { id, category, date, title, excerpt, images, isVideo, sortOrder } = body;

    if (!id || !title || !category) {
      return NextResponse.json({ error: "id, title, and category are required" }, { status: 400 });
    }

    const item = await prisma.newsItem.create({
      data: { id, category, date: date ?? "", title, excerpt: excerpt ?? "", images: images ?? [], isVideo: isVideo ?? false, sortOrder: sortOrder ?? 0 },
    });

    return NextResponse.json(item, { status: 201 });
  } catch (e) {
    if (e instanceof Response) return e;
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
