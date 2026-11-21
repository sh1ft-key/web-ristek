import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = await req.json();
    const role = typeof body.role === "string" ? body.role.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!role || !name) {
      return NextResponse.json(
        { error: "Jabatan dan nama pengurus wajib diisi" },
        { status: 400 }
      );
    }

    const management = await prisma.management.update({
      where: { id },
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
    return NextResponse.json(management);
  } catch (error) {
    console.error("PUT /api/management/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui pengurus" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    await prisma.management.delete({ where: { id } });
    return NextResponse.json({ message: "Pengurus berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/management/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus pengurus" },
      { status: 500 }
    );
  }
}
