"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Heart, Phone, ChevronDown } from "lucide-react";

// Menu navigasi yang disederhanakan ala Rispol
const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/program", label: "Program & Agenda" },
  { href: "/galeri", label: "Galeri & Arsip" },
];

export default function Navbar({ logoUrl }: { logoUrl?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const scrolledRef = useRef(false);
  const pinnedRef = useRef(false);
  const hiddenRef = useRef(false);
  const previousScrollYRef = useRef(0);
  const heroBottomRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/login")) return;

    const hero = document.querySelector<HTMLElement>("main > :first-child");
    const updateHeroBottom = () => {
      heroBottomRef.current = hero
        ? hero.getBoundingClientRect().bottom + window.scrollY
        : 0;
    };
    const updateHidden = (nextIsHidden: boolean) => {
      if (hiddenRef.current !== nextIsHidden) {
        hiddenRef.current = nextIsHidden;
        setIsHidden(nextIsHidden);
      }
    };
    const updatePinned = (nextIsPinned: boolean) => {
      if (pinnedRef.current !== nextIsPinned) {
        pinnedRef.current = nextIsPinned;
        setIsPinned(nextIsPinned);
      }
    };
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - previousScrollYRef.current;
      const nextIsScrolled = currentScrollY > 24;

      if (scrolledRef.current !== nextIsScrolled) {
        scrolledRef.current = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }

      if (mobileOpen) {
        updatePinned(true);
        updateHidden(false);
      } else if (currentScrollY <= 4) {
        updatePinned(false);
        updateHidden(false);
      } else if (currentScrollY <= heroBottomRef.current) {
        updatePinned(false);
        updateHidden(false);
      } else if (Math.abs(scrollDelta) > 4) {
        updatePinned(true);
        updateHidden(scrollDelta > 0);
      }

      if (Math.abs(scrollDelta) > 4) {
        previousScrollYRef.current = currentScrollY;
      }
    };

    updateHeroBottom();
    previousScrollYRef.current = window.scrollY;
    updateHidden(false);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateHeroBottom);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateHeroBottom);
    };
  }, [mobileOpen, pathname]);
  // Jika URL mengarah ke /admin atau /login, jangan tampilkan (return null)
  if (pathname.startsWith("/admin") || pathname.startsWith("/login")) {
    return null;
  }
// 1. Mencari nama halaman yang sedang aktif untuk teks tombol mobile
  const activePageLabel =
    NAV_LINKS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )?.label || "Menu";

  return (
    <>
      {isPinned && <div className="h-[73px]" aria-hidden="true" />}
      <header
        className={`${isPinned ? "fixed inset-x-0 top-0" : "relative"} z-50 py-2 transition-[transform,background-color,color,border-color] duration-300 ease-out ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        } ${
          isScrolled
            ? "bg-surface text-ink border-b border-divider shadow-sm"
            : "bg-ristek-void text-surface border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between relative">
          
          {/* Logo (Kiri) */}
          <Link
            href="/"
            className="min-w-11 min-h-11 inline-flex items-center gap-3 group z-10"
            aria-label="Beranda Ristek FT UNNES"
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="Ristek FT UNNES"
                className="h-10 w-auto max-w-[190px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <>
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
                <span className={`hidden sm:block font-bold text-sm tracking-widest transition-colors duration-300 ${
                    isScrolled ? "text-ink" : "text-surface"
                }`}>
                  RISTEK FT
                </span>
              </>
            )}
          </Link>

          {/* Tombol Dropdown Mobile (Tengah Absolut) */}
          <div className="flex lg:hidden absolute left-1/2 -translate-x-1/2 items-center z-10">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`inline-flex items-center gap-2 bg-transparent p-0 font-sans text-sm font-bold tracking-wide transition-colors duration-200 ${
                isScrolled
                  ? "text-ink hover:text-ristek-teal"
                  : "text-surface hover:text-ristek-gold"
              }`}
              aria-expanded={mobileOpen}
              aria-label="Buka navigasi"
            >
              <span>{activePageLabel}</span>
              <ChevronDown 
                className={`w-4 h-4 transition-transform duration-300 ${
                  mobileOpen ? "rotate-180" : ""
                }`} 
              />
            </button>
          </div>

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

          {/* Tombol Aksi Kanan (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 z-10">
            <Link
              href="/kontak"
              className={`flex items-center gap-1.5 min-h-11 px-3 text-xs font-mono font-bold uppercase tracking-wider rounded-xs transition-colors duration-300 ${
                isScrolled
                  ? "text-ink-muted hover:text-ristek-deep"
                  : "text-surface/80 hover:text-surface"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>Kontak</span>
            </Link>
            
            <Link
              href="/donasi"
              className={`group min-h-11 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider px-5 rounded-xs transition-all duration-300 shadow-sm hover:shadow-md ${
                isScrolled
                  ? "bg-ristek-deep text-surface hover:bg-ristek-teal"
                  : "bg-ristek-gold text-ristek-void hover:bg-surface"
              }`}
            >
              <Heart 
                aria-hidden="true" 
                className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                  isScrolled ? "text-ristek-gold group-hover:text-surface" : "text-ristek-void group-hover:text-ristek-deep"
                }`}
              />
              <span>Donasi</span>
            </Link>
          </div>
        </div>

        {/* Menu Navigasi Mobile (Floating Dropdown) */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden absolute top-full left-0 right-0 px-4 pt-4 pb-2 z-40 flex justify-center"
          >
            <div className="w-full max-w-sm rounded-xl overflow-hidden shadow-2xl bg-ristek-void/80 text-surface backdrop-blur-lg border border-surface/15 p-6 flex flex-col items-center gap-6 animate-in slide-in-from-top-4 fade-in duration-200">
              
              <nav
                className="w-full flex flex-col items-center gap-5"
                aria-label="Menu Mobile"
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
                      onClick={() => setMobileOpen(false)}
                      className={`text-base tracking-wide transition-colors ${
                        isActive
                          ? "font-extrabold text-ristek-gold"
                          : "font-semibold text-surface-muted hover:text-ristek-gold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="w-8 h-[1px] bg-surface/20 my-1" aria-hidden="true" />

              <div className="w-full flex flex-col gap-3">
                <Link
                  href="/donasi"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-11 inline-flex items-center justify-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-extrabold uppercase tracking-wider px-5 rounded-lg transition-all duration-300 shadow-sm"
                >
                  <Heart className="w-4 h-4 text-ristek-gold" />
                  <span>Donasi Sekarang</span>
                </Link>
                
                <Link
                  href="/kontak"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-11 inline-flex items-center justify-center gap-2 text-surface-muted hover:text-ristek-gold text-xs font-mono font-bold uppercase tracking-wider px-4 rounded-lg transition-colors duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hubungi Kami</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}