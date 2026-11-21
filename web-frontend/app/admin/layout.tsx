"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  Settings, 
  CalendarDays, 
  Image as ImageIcon, 
  Users, 
  LogOut,
  Megaphone,
  PhoneCall,
  SlidersHorizontal,
  Building2
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navigation = [
    { name: "Beranda", href: "/admin", icon: LayoutDashboard },
    { name: "Program Kerja", href: "/admin/program", icon: Users },
    { name: "Agenda", href: "/admin/agenda", icon: CalendarDays },
    { name: "Galeri", href: "/admin/galeri", icon: ImageIcon },
    { name: "Kampanye Donasi", href: "/admin/kampanye", icon: Megaphone },
    { name: "Kontak & Sosial", href: "/admin/kontak", icon: PhoneCall },
    { name: "Kabinet & Struktur", href: "/admin/kabinet", icon: Building2 },
    { name: "Pengaturan Global", href: "/admin/pengaturan", icon: SlidersHorizontal },
    { name: "Konten Halaman", href: "/admin/konten", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Kiri */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <span className="text-lg font-bold text-slate-800">
            RISTEK<span className="text-emerald-600">Admin</span>
          </span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 ${
                    isActive ? "text-emerald-600" : "text-slate-400"
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5 text-red-500" />
            Keluar (Logout)
          </button>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header Mobile & Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-6 justify-between md:justify-end">
          <span className="text-lg font-bold text-slate-800 md:hidden">
            RISTEK<span className="text-emerald-600">Admin</span>
          </span>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 bg-emerald-100 rounded-full flex items-center justify-center border border-emerald-200">
              <span className="text-sm font-bold text-emerald-700">SA</span>
            </div>
          </div>
        </header>

        {/* Area Render Halaman Spesifik */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}