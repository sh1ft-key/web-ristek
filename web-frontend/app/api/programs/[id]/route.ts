import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const program = await prisma.program.findUnique({ where: { id } });
    if (!program) {
      return NextResponse.json(
        { error: "Program kerja tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(program);
  } catch (error) {
    console.error("GET /api/programs/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil detail program kerja" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await req.json();
    const {
      number,
      title,
      fullName,
      department,
      summary,
      details,
      highlightTag,
      image,
    } = body;

    if (
      !number?.trim() ||
      !title?.trim() ||
      !department?.trim() ||
      !summary?.trim() ||
      !details?.trim() ||
      !highlightTag?.trim()
    ) {
      return NextResponse.json(
        { error: "Semua field bertanda * wajib diisi" },
        { status: 400 }
      );
    }

    const updated = await prisma.program.update({
      where: { id },
      data: {
        number: number.trim(),
        title: title.trim(),
        fullName: fullName?.trim() || null,
        department: department.trim(),
        summary: summary.trim(),
        details: details.trim(),
        highlightTag: highlightTag.trim(),
        image: image?.trim() || null,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/programs/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui program kerja" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    await prisma.program.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Program kerja berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/programs/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus program kerja" },
      { status: 500 }
    );
  }
}