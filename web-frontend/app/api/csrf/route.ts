import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

export async function GET() {
  const csrfToken = randomUUID();
  const response = NextResponse.json({ csrfToken });

  response.cookies.set("ristek_csrf", csrfToken, {
    httpOnly: false,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 2,
  });

  return response;
}
