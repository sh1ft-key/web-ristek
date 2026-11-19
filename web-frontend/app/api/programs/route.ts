import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const programs = await prisma.program.findMany({
      orderBy: [{ number: "asc" }, { createdAt: "desc" }],
    });
    return NextResponse.json(programs);
  } catch (error) {
    console.error("GET /api/programs error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data program kerja" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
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

    const program = await prisma.program.create({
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

    return NextResponse.json(program, { status: 201 });
  } catch (error) {
    console.error("POST /api/programs error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan program kerja" },
      { status: 500 }
    );
  }
}