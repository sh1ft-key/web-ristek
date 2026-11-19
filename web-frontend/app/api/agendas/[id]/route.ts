import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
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

    const updated = await prisma.agenda.update({
      where: { id },
      data: {
        dateNumber: dateNumber.trim(),
        monthLabel: monthLabel.trim().toUpperCase(),
        title: title.trim(),
        category: category.trim(),
        locationNote: locationNote.trim(),
        edition: edition?.trim() || null,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/agendas/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui agenda" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    await prisma.agenda.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Agenda berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/agendas/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus agenda" },
      { status: 500 }
    );
  }
}