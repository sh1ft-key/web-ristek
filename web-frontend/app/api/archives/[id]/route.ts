import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const archive = await prisma.driveArchive.update({
    where: { id },
    data: {
      year: body.year.trim(),
      cabinetName: body.cabinetName.trim(),
      type: body.type.trim(),
      description: body.description.trim(),
      link: body.link.trim(),
    },
  });
  return NextResponse.json(archive);
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.driveArchive.delete({ where: { id } });
  return NextResponse.json({ message: "Arsip berhasil dihapus" });
}
