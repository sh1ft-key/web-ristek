import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const management = await prisma.management.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return NextResponse.json(management);
  } catch (error) {
    console.error("GET /api/management error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil struktur pengurus" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const role = typeof body.role === "string" ? body.role.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!role || !name) {
      return NextResponse.json(
        { error: "Jabatan dan nama pengurus wajib diisi" },
        { status: 400 }
      );
    }

    const management = await prisma.management.create({
      data: {
        role,
        name,
        major: typeof body.major === "string" ? body.major.trim() : "",
        quote: typeof body.quote === "string" ? body.quote.trim() : "",
        image: typeof body.image === "string" ? body.image.trim() || null : null,
        groupName:
          typeof body.groupName === "string" && body.groupName.trim()
            ? body.groupName.trim()
            : "core",
        sortOrder: Number.isInteger(body.sortOrder) ? body.sortOrder : 0,
      },
    });
    return NextResponse.json(management, { status: 201 });
  } catch (error) {
    console.error("POST /api/management error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan pengurus" },
      { status: 500 }
    );
  }
}
