import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function parseStaffMembers(value: unknown) {
  if (!Array.isArray(value)) return null;

  const members: {
    role: string;
    name: string;
    image: string | null;
    sortOrder: number;
  }[] = [];
  for (const [sortOrder, entry] of value.entries()) {
    if (typeof entry !== "object" || entry === null) return null;
    const member = entry as Record<string, unknown>;
    const role = typeof member.role === "string" ? member.role.trim() : "";
    const name = typeof member.name === "string" ? member.name.trim() : "";
    const image =
      member.image === undefined || member.image === null
        ? null
        : typeof member.image === "string"
          ? member.image.trim() || null
          : undefined;
    if (!role || !name || image === undefined) return null;
    members.push({ role, name, image, sortOrder });
  }
  return members;
}

export async function GET() {
  try {
    const departments = await prisma.department.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { staffMembers: { orderBy: { sortOrder: "asc" } } },
    });
    return NextResponse.json(departments);
  } catch (error) {
    console.error("GET /api/department error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data departemen" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const alias = typeof body.alias === "string" ? body.alias.trim() : "";
    const staffMembers =
      body.staffMembers === undefined ? [] : parseStaffMembers(body.staffMembers);
    if (!name || !alias) {
      return NextResponse.json(
        { error: "Nama dan alias departemen wajib diisi" },
        { status: 400 }
      );
    }
    if (staffMembers === null) {
      return NextResponse.json(
        { error: "Setiap anggota staf wajib memiliki jabatan dan nama" },
        { status: 400 }
      );
    }

    const department = await prisma.department.create({
      data: {
        name,
        alias,
        focus: typeof body.focus === "string" ? body.focus.trim() : "",
        headName:
          typeof body.headName === "string" && body.headName.trim()
            ? body.headName.trim()
            : "-",
        description:
          typeof body.description === "string" ? body.description.trim() : "",
        code: typeof body.code === "string" ? body.code.trim() || null : null,
        sortOrder: Number.isInteger(body.sortOrder) ? body.sortOrder : 0,
        staffMembers: { create: staffMembers },
      },
    });
    return NextResponse.json(department, { status: 201 });
  } catch (error) {
    console.error("POST /api/department error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan departemen" },
      { status: 500 }
    );
  }
}
