import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getContactServiceUrl } from "@/lib/contact-service-url";

export async function GET() {
  const services = await prisma.contactService.findMany({
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(
    services.map(({ id, title, department, description, icon, waNumber, waMessage }) => ({
      id,
      title,
      department,
      description,
      icon,
      url: getContactServiceUrl({ waNumber, waMessage }),
    }))
  );
}

export async function POST(req: Request) {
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

  const service = await prisma.contactService.create({
    data: {
      title,
      department,
      description,
      icon: body.icon || "briefcase",
      waNumber: "",
      // Reuse the existing Text column so universal URLs need no DB migration.
      waMessage: url,
    },
  });
  return NextResponse.json(
    {
      id: service.id,
      title: service.title,
      department: service.department,
      description: service.description,
      icon: service.icon,
      url,
    },
    { status: 201 }
  );
}
