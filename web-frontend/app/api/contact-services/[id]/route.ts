import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await req.json();
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const department =
    typeof body.department === "string" ? body.department.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const url = typeof body.url === "string" ? body.url.trim() : "";
  if (!title || !department || !description || !url) {
    return NextResponse.json({ error: "Semua data layanan wajib diisi" }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return NextResponse.json({ error: "Tautan layanan tidak valid" }, { status: 400 });
  }
  if (!["http:", "https:", "mailto:", "tel:"].includes(parsedUrl.protocol)) {
    return NextResponse.json({ error: "Protokol tautan layanan tidak didukung" }, { status: 400 });
  }

  const service = await prisma.contactService.update({
    where: { id },
    data: {
      title,
      department,
      description,
      icon: body.icon || "briefcase",
      waNumber: "",
      waMessage: url,
    },
  });
  return NextResponse.json({
    id: service.id,
    title: service.title,
    department: service.department,
    description: service.description,
    icon: service.icon,
    url,
  });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.contactService.delete({ where: { id } });
  return NextResponse.json({ message: "Layanan berhasil dihapus" });
}
