"use client";

import { useState, useEffect, useRef, useMemo, ReactNode } from "react";
import {
  ArrowUpRight,
  Camera,
  Image as ImageIcon,
  X,
  Maximize2,
  FolderOpen,
  HardDrive,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  DRIVE_ARCHIVES,
  GALLERY_PHOTOS,
  type GalleryPhoto,
} from "@/data/ristek-data";
import JoinCTA from "@/components/JoinCTA";

// ============================================================================
// KOMPONEN ANIMASI SCROLL-REVEAL
// ============================================================================
interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  className?: string;
}

function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = {
    up: "translate-y-8",
    left: "-translate-x-8",
    right: "translate-x-8",
    scale: "scale-95 translate-y-4",
  }[direction];

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-1000 will-change-transform ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100 blur-0"
          : `opacity-0 blur-[2px] ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function GaleriPage() {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [activeCategory, setActiveCategory] = useState<string>("SEMUA");
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(GALLERY_PHOTOS.map((p) => p.category)));
    return ["SEMUA", ...unique];
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "SEMUA") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const currentLightboxPhoto: GalleryPhoto | null =
    selectedPhotoIdx !== null ? filteredPhotos[selectedPhotoIdx] || null : null;

  // Navigasi keyboard di Lightbox (ESC, Panah Kiri, Panah Kanan)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIdx === null) return;
      if (e.key === "Escape") setSelectedPhotoIdx(null);
      if (e.key === "ArrowRight") {
        setSelectedPhotoIdx((prev) =>
          prev !== null ? (prev + 1) % filteredPhotos.length : null
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedPhotoIdx((prev) =>
          prev !== null
            ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length
            : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIdx, filteredPhotos.length]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMouseTilt({ x, y });
  };

  return (
    <main className="overflow-x-hidden">
      {/* =================================================================
          01. HERO: GALERI & ARSIP (DARK CINEMATIC)
          ================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
        className="relative bg-ristek-void text-surface pt-20 pb-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-ristek-teal/30 overflow-hidden"
      >
        <div
          className="absolute -top-28 -right-28 w-[460px] h-[460px] rounded-full bg-ristek-teal/15 blur-3xl pointer-events-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mouseTilt.x * -14}px, ${mouseTilt.y * -14}px, 0)`,
          }}
        />
        <div className="film-grain absolute inset-0 pointer-events-none opacity-60" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="w-full">
            <div className="mx-auto max-w-4xl space-y-6 text-center">
              <Reveal delay={120}>
                <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-surface leading-[1.04]">
                  REKAM JEJAK &{" "}
                  <span className="text-ristek-gold font-editorial italic font-normal">
                    MEMORI GERAK.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={240}>
                <p className="mx-auto max-w-2xl text-base sm:text-xl text-surface/80 leading-relaxed font-editorial">
                  Setiap momen didokumentasikan utuh tanpa terpotong. Jelajahi pameran foto kegiatan kami serta akses pusat arsip Google Drive lintas kepengurusan.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          02. PAMERAN FOTO MULTI-RASIO (MASONRY LAYOUT - ZERO CROP)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  Galeri & Dokumentasi
                </h2>
              </div>

              {/* Filter Kategori Foto */}
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setSelectedPhotoIdx(null);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-ristek-deep text-ristek-gold shadow-md"
                          : "bg-surface-muted text-ink-muted hover:bg-ristek-teal/10 hover:text-ristek-deep"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* MASONRY COLUMNS: Otomatis mengikuti rasio asli foto tanpa memotong gambar */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => (
              <Reveal
                key={photo.code}
                delay={idx * 80}
                className="break-inside-avoid"
              >
                <article
                  onClick={() => setSelectedPhotoIdx(idx)}
                  className="group bg-surface-muted border border-divider hover:border-ristek-teal rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
                >
                  {/* Bingkai Gambar: Jika ada foto asli, pakai w-full h-auto (100% utuh tanpa crop) */}
                  <div className="relative w-full bg-ristek-deep overflow-hidden">
                    {photo.image ? (
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-auto block transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    ) : (
                      /* Simulasi Berbagai Rasio Foto (16:9, 4:5, 1:1, 3:4) sebelum foto asli diupload */
                      <div
                        className={`w-full ${photo.previewAspect} bg-gradient-to-br from-ristek-deep via-ristek-void to-ristek-deep flex flex-col items-center justify-center p-6 text-center relative overflow-hidden`}
                      >
                        <ImageIcon className="w-12 h-12 text-surface/20 mb-2 transform group-hover:scale-110 transition-transform duration-500" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-surface/40">
                          RASIO OTOMATIS • {photo.code}
                        </span>
                      </div>
                    )}

                    {/* Tombol Zoom Halus di Pojok Kanan Atas */}
                    <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="w-9 h-9 rounded-full bg-ristek-void/80 text-ristek-gold border border-ristek-gold/40 flex items-center justify-center backdrop-blur-md shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Pelat Keterangan di Bawah Foto (Tidak Menutupi Wajah/Objek Foto) */}
                  <div className="p-5 sm:p-6 bg-surface space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                      <span className="bg-ristek-gold/25 text-ristek-deep font-extrabold uppercase px-2.5 py-0.5 rounded-xs">
                        {photo.category}
                      </span>
                      <span className="text-ink-muted uppercase">
                        {photo.date}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug">
                      {photo.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          03. LIGHTBOX FULLSCREEN (OBJECT-CONTAIN: TAMPIL UTUH 100%)
          ================================================================= */}
      {currentLightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-ristek-void/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedPhotoIdx(null)}
        >
          {/* Kontrol Atas */}
          <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-50">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
              {currentLightboxPhoto.code} • {currentLightboxPhoto.category}
            </span>
            <button
              type="button"
              onClick={() => setSelectedPhotoIdx(null)}
              aria-label="Tutup pratinjau foto"
              className="w-11 h-11 rounded-full bg-surface/10 hover:bg-ristek-gold text-surface hover:text-ristek-void flex items-center justify-center transition-colors border border-surface/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tombol Geser Kiri & Kanan */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhotoIdx((prev) =>
                prev !== null
                  ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                  : null
              );
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-surface/10 hover:bg-ristek-gold text-surface hover:text-ristek-void flex items-center justify-center transition-colors border border-surface/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhotoIdx((prev) =>
                prev !== null ? (prev + 1) % filteredPhotos.length : null
              );
            }}
            aria-label="Foto selanjutnya"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-surface/10 hover:bg-ristek-gold text-surface hover:text-ristek-void flex items-center justify-center transition-colors border border-surface/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Kontainer Foto Tanpa Crop */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center justify-center space-y-5"
          >
            {currentLightboxPhoto.image ? (
              <img
                src={currentLightboxPhoto.image}
                alt={currentLightboxPhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg border border-surface/15 shadow-2xl"
              />
            ) : (
              <div
                className={`w-full max-w-2xl ${currentLightboxPhoto.previewAspect} max-h-[65vh] bg-ristek-deep/60 rounded-xl border border-ristek-gold/30 flex flex-col items-center justify-center p-8`}
              >
                <ImageIcon className="w-20 h-20 text-surface/25 mb-3" />
                <span className="text-xs font-mono text-ristek-gold uppercase tracking-widest">
                  PRATINJAU RASIO ASLI ({currentLightboxPhoto.code})
                </span>
              </div>
            )}

            <div className="text-center max-w-2xl space-y-1.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-surface">
                {currentLightboxPhoto.title}
              </h3>
              <p className="text-sm text-surface/75">
                {currentLightboxPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          04. ARSIP DRIVE & DOKUMEN KABINET
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  Arsip Publik
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DRIVE_ARCHIVES.map((arsip, idx) => (
              <Reveal key={arsip.id} delay={idx * 100} className="h-full">
                <a
                  href={arsip.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full bg-surface border border-divider hover:border-ristek-teal rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:-translate-y-1.5 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-10 w-16 h-2 bg-divider group-hover:bg-ristek-gold transition-colors duration-500 rounded-b-md" />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-lg bg-ristek-deep/5 group-hover:bg-ristek-deep border border-divider group-hover:border-ristek-teal flex items-center justify-center transition-colors duration-300">
                        <FolderOpen className="w-6 h-6 text-ristek-teal group-hover:text-ristek-gold transition-colors" />
                      </div>
                      <span className="text-2xl font-mono font-extrabold text-divider group-hover:text-ristek-teal/30 transition-colors">
                        {arsip.year}
                      </span>
                    </div>

                    <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal mb-2">
                      {arsip.type}
                    </span>
                    <h3 className="text-xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug mb-3">
                      {arsip.cabinetName}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {arsip.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-divider flex items-center justify-between text-xs font-mono font-bold text-ink group-hover:text-ristek-teal transition-colors">
                    <span>BUKA GOOGLE DRIVE</span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          05. TERMINAL PENDAFTARAN (JOIN CTA)
          ================================================================= */}
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}