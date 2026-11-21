import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const cabinet = await prisma.cabinet.findUnique({
      where: { id: "main" },
      include: { missions: { orderBy: { sortOrder: "asc" } } },
    });
    return NextResponse.json(cabinet);
  } catch (error) {
    console.error("GET /api/cabinet error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil identitas kabinet" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const year = typeof body.year === "string" ? body.year.trim() : "";
    const vision = typeof body.vision === "string" ? body.vision.trim() : "";
    const missions: string[] = Array.isArray(body.missions)
      ? body.missions.map((mission: unknown) =>
          typeof mission === "string" ? mission.trim() : ""
        )
      : [];

    if (!name || !year || !vision || missions.some((mission) => !mission)) {
      return NextResponse.json(
        { error: "Nama, tahun, visi, dan setiap misi wajib diisi" },
        { status: 400 }
      );
    }

    const cabinet = await prisma.$transaction(async (transaction) => {
      await transaction.cabinet.upsert({
        where: { id: "main" },
        update: { name, year, vision },
        create: { id: "main", name, year, vision },
      });

      await transaction.mission.deleteMany({ where: { cabinetId: "main" } });
      if (missions.length > 0) {
        await transaction.mission.createMany({
          data: missions.map((content, sortOrder) => ({
            cabinetId: "main",
            content,
            sortOrder,
          })),
        });
      }

      return transaction.cabinet.findUniqueOrThrow({
        where: { id: "main" },
        include: { missions: { orderBy: { sortOrder: "asc" } } },
      });
    });

    return NextResponse.json(cabinet);
  } catch (error) {
    console.error("PUT /api/cabinet error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan identitas kabinet dan misi" },
      { status: 500 }
    );
  }
}
