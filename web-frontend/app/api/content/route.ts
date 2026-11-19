import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// MENGAMBIL SEMUA DATA KONTEN
export async function GET() {
  try {
    const data = await prisma.pageContent.findMany({
      orderBy: [{ page: "asc" }, { key: "asc" }],
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil data" }, { status: 500 });
  }
}

// MENAMBAH KONTEN BARU
export async function POST(req: Request) {
  try {
    const { page, key, value } = await req.json();
    
    // Buat ID unik gabungan dari page dan key (contoh: "beranda-judul_hero")
    const id = `${page}-${key}`.toLowerCase().replace(/[^a-z0-9]/g, "-");

    const newContent = await prisma.pageContent.create({
      data: { id, page, key, value },
    });
    return NextResponse.json(newContent);
  } catch (error) {
    return NextResponse.json({ error: "Gagal menambah data" }, { status: 500 });
  }
}

// MEMPERBARUI KONTEN YANG ADA
export async function PUT(req: Request) {
  try {
    const { id, value } = await req.json();
    const updated = await prisma.pageContent.update({
      where: { id },
      data: { value },
    });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Gagal memperbarui data" }, { status: 500 });
  }
}