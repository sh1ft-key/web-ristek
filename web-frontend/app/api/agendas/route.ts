import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const agendas = await prisma.agenda.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(agendas);
  } catch (error) {
    console.error("GET /api/agendas error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data agenda" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { dateNumber, monthLabel, title, category, locationNote, edition } =
      body;

    if (
      !dateNumber?.trim() ||
      !monthLabel?.trim() ||
      !title?.trim() ||
      !category?.trim() ||
      !locationNote?.trim()
    ) {
      return NextResponse.json(
        { error: "Semua field bertanda * wajib diisi" },
        { status: 400 }
      );
    }

    const agenda = await prisma.agenda.create({
      data: {
        dateNumber: dateNumber.trim(),
        monthLabel: monthLabel.trim().toUpperCase(),
        title: title.trim(),
        category: category.trim(),
        locationNote: locationNote.trim(),
        edition: edition?.trim() || null,
      },
    });

    return NextResponse.json(agenda, { status: 201 });
  } catch (error) {
    console.error("POST /api/agendas error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan agenda" },
      { status: 500 }
    );
  }
}