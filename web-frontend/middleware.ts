import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS") {
      const csrfCookie = req.cookies.get("ristek_csrf")?.value;
      const csrfHeader = req.headers.get("x-csrf-token");

      if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
        return NextResponse.json(
          { error: "Token CSRF tidak valid atau sudah kedaluwarsa" },
          { status: 403 }
        );
      }

      const origin = req.headers.get("origin");
      if (origin) {
        const allowedOrigin = req.nextUrl.origin;
        if (origin !== allowedOrigin) {
          return NextResponse.json(
            { error: "Origin request tidak diizinkan" },
            { status: 403 }
          );
        }
      }
    }

    // Di sini kamu bisa menambahkan logika tambahan jika butuh
    // Misalnya, mengecek role (BPH vs STAFF) untuk akses halaman tertentu
    // const token = req.nextauth.token;
    // if (req.nextUrl.pathname.startsWith("/admin/super") && token?.role !== "BPH") {
    //   return NextResponse.rewrite(new URL("/admin/unauthorized", req.url));
    // }
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Jika token ada, berarti user sudah login. Jika tidak, akan dilempar ke halaman login.
        return !!token;
      },
    },
    pages: {
      signIn: "/login", // Jika belum login, tendang ke sini
    },
  }
);

// Tentukan rute mana saja yang harus dijaga oleh satpam Middleware ini
export const config = {
  matcher: [
    /*
     * Kunci semua rute yang dimulai dengan /admin
     * Contoh: /admin, /admin/program, /admin/settings
     */
    "/admin/:path*",
    "/api/programs/:path*",
    "/api/agendas/:path*",
    "/api/gallery/:path*",
    "/api/archives/:path*",
    "/api/campaigns/:path*",
    "/api/content/:path*",
    "/api/content",
    "/api/contact-services/:path*",
    "/api/social-links/:path*",
    "/api/cabinet/:path*",
    "/api/management/:path*",
    "/api/department/:path*",
    "/api/upload",
  ],
};