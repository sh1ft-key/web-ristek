import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  if (!title || !description) {
    return NextResponse.json({ error: "Judul dan deskripsi wajib diisi" }, { status: 400 });
  }

  const campaign = await prisma.campaign.update({
    where: { id },
    data: {
      title,
      image: body.image?.trim() || null,
      description,
      isActive: body.isActive !== false,
    },
    select: {
      id: true,
      title: true,
      image: true,
      description: true,
      isActive: true,
    },
  });
  return NextResponse.json(campaign);
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.campaign.delete({ where: { id } });
  return NextResponse.json({ message: "Kampanye berhasil dihapus" });
}
