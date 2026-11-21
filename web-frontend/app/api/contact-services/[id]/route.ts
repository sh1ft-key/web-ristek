import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const service = await prisma.contactService.update({
    where: { id },
    data: {
      title: body.title,
      department: body.department,
      description: body.description,
      icon: body.icon || "briefcase",
      waNumber: body.waNumber,
      waMessage: body.waMessage,
    },
  });
  return NextResponse.json(service);
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.contactService.delete({ where: { id } });
  return NextResponse.json({ message: "Layanan berhasil dihapus" });
}
