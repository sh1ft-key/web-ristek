"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/ristek-data";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/program-kerja", label: "Program" },
  { href: "/berita", label: "Publikasi" },
  { href: "/agenda", label: "Reminder" },
  { href: "/galeri", label: "Jurnal" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
        isScrolled
          ? "bg-surface/95 backdrop-blur-md text-ink border-b border-divider shadow-sm py-2"
          : "bg-ristek-void text-surface border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="min-w-11 min-h-11 inline-flex items-center justify-center group"
          aria-label="Beranda Ristek FT UNNES"
        >
          <div
            aria-hidden="true"
            className={`w-10 h-11 mihrab-arch flex items-center justify-center font-extrabold text-lg tracking-tighter border transition-all duration-300 group-hover:scale-105 ${
              isScrolled
                ? "bg-ristek-deep text-ristek-gold border-ristek-teal"
                : "bg-ristek-deep/90 text-ristek-gold border-ristek-gold/60"
            }`}
          >
            R
          </div>
        </Link>

        {/* Navigasi Desktop dengan Animasi Garis Bawah */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Navigasi Utama"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative min-h-11 px-2 mx-3 inline-flex items-center justify-center text-sm transition-colors duration-300 group ${
                  isScrolled
                    ? isActive
                      ? "text-ristek-deep font-extrabold"
                      : "text-ink-muted font-medium hover:text-ristek-deep"
                    : isActive
                    ? "text-ristek-gold font-extrabold"
                    : "text-surface/80 font-medium hover:text-surface"
                }`}
              >
                {item.label}
                
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-300 ease-out ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  } ${isScrolled ? "bg-ristek-deep" : "bg-ristek-gold"}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Tombol Aksi Kanan (Desktop) - Premium Hover Styles */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Ghost Button: Inversi warna saat di-hover */}
          <Link
            href="/kontak"
            className={`min-h-11 inline-flex items-center px-4 text-xs font-mono font-bold uppercase tracking-wider rounded-xs border transition-all duration-300 ${
              isScrolled
                ? "border-ristek-deep text-ristek-deep hover:bg-ristek-deep hover:text-surface"
                : "border-ristek-teal text-surface hover:bg-surface hover:text-ristek-deep"
            }`}
          >
            QRIS & Rental
          </Link>
          
          {/* Solid Button: Ikon panah meluncur diagonal (group-hover) */}
          <a
            href={SITE_CONFIG.recruitmentFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group min-h-11 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider px-5 rounded-xs transition-all duration-300 shadow-sm hover:shadow-md ${
              isScrolled
                ? "bg-ristek-deep text-surface hover:bg-ristek-teal"
                : "bg-ristek-gold text-ristek-void hover:bg-surface"
            }`}
          >
            <span>Oprec 2026</span>
            <ArrowUpRight
              aria-hidden="true"
              className={`w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 ${
                isScrolled ? "text-ristek-gold group-hover:text-surface" : "text-ristek-void group-hover:text-ristek-deep"
              }`}
            />
          </a>
        </div>

        {/* Tombol Hamburger Mobile */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`min-w-11 min-h-11 inline-flex items-center justify-center rounded-xs border transition-colors duration-200 ${
              isScrolled
                ? "text-ink border-divider hover:bg-surface-muted"
                : "text-surface border-ristek-teal/60 hover:bg-ristek-deep"
            }`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Tutup navigasi" : "Buka navigasi"}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="w-6 h-6" />
            ) : (
              <Menu aria-hidden="true" className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Drawer Navigasi Mobile */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-surface text-ink border-b-2 border-ristek-deep px-4 pt-3 pb-6 mt-2 space-y-4 shadow-xl"
        >
          <nav
            className="grid grid-cols-1 divide-y divide-divider"
            aria-label="Menu Mobile"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-12 py-3 flex items-center justify-between text-sm font-bold text-ink hover:text-ristek-teal"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-xs font-mono text-ristek-teal">
                  →
                </span>
              </Link>
            ))}
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link
              href="/kontak"
              onClick={() => setMobileOpen(false)}
              className="min-h-11 inline-flex items-center justify-center border border-ristek-deep text-ristek-deep hover:bg-ristek-deep hover:text-surface text-xs font-mono font-bold uppercase tracking-wider px-4 rounded-xs transition-colors duration-300"
            >
              QRIS & Open Rental
            </Link>
            <a
              href={SITE_CONFIG.recruitmentFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-11 inline-flex items-center justify-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-extrabold uppercase tracking-wider px-5 rounded-xs transition-colors duration-300"
            >
              <span>Oprec 2026</span>
              <ArrowUpRight 
                aria-hidden="true" 
                className="w-4 h-4 text-ristek-gold transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" 
              />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}