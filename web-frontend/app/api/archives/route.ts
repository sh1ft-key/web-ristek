import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.driveArchive.findMany({ orderBy: { year: "desc" } }));
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.year?.trim() || !body.cabinetName?.trim() || !body.type?.trim() || !body.description?.trim() || !body.link?.trim()) {
    return NextResponse.json({ error: "Semua field wajib diisi" }, { status: 400 });
  }
  const archive = await prisma.driveArchive.create({
    data: {
      year: body.year.trim(),
      cabinetName: body.cabinetName.trim(),
      type: body.type.trim(),
      description: body.description.trim(),
      link: body.link.trim(),
    },
  });
  return NextResponse.json(archive, { status: 201 });
}
