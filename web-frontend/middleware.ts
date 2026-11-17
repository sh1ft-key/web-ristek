import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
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
  ],
};