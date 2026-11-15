"use client";

import { useState, useEffect, useRef, useMemo, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Search,
  Sparkles,
  Layers,
  X,
  CheckCircle2,
  Image as ImageIcon,
} from "lucide-react";
import {
  SITE_CONFIG,
  PROGRAMS,
  AGENDAS,
  DEPARTMENTS,
} from "@/data/ristek-data";
import JoinCTA from "@/components/JoinCTA";

// ============================================================================
// KOMPONEN ANIMASI SCROLL-REVEAL (CUBIC-BEZIER)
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = {
    up: "translate-y-10",
    left: "-translate-x-10",
    right: "translate-x-10",
    scale: "scale-95 translate-y-6",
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
          : `opacity-0 blur-[3px] ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

type ProgramItem = (typeof PROGRAMS)[number];

export default function ProgramPage() {
  const [activeCategory, setActiveCategory] = useState<string>("SEMUA");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  // Ambil daftar kategori unik dari data PROGRAMS secara otomatis
  const categories = useMemo(() => {
    const uniqueDepts = Array.from(
      new Set(PROGRAMS.map((p) => p.department.trim()))
    );
    return ["SEMUA", ...uniqueDepts];
  }, []);

  // Filter program berdasarkan kategori & kata kunci pencarian
  const filteredPrograms = useMemo(() => {
    return PROGRAMS.filter((prog) => {
      const matchCategory =
        activeCategory === "SEMUA" || prog.department.trim() === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        prog.title.toLowerCase().includes(q) ||
        (prog.fullName && prog.fullName.toLowerCase().includes(q)) ||
        prog.summary.toLowerCase().includes(q) ||
        prog.department.toLowerCase().includes(q) ||
        (prog.highlightTag && prog.highlightTag.toLowerCase().includes(q));

      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  // Tutup modal dengan tombol ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMouseTilt({ x, y });
  };

  return (
    <main className="overflow-x-hidden">
      {/* =================================================================
          01. HERO: KATALOG GERAK & AGENDA (DARK CINEMATIC)
          ================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
        className="relative bg-ristek-void text-surface pt-20 pb-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-ristek-teal/30 overflow-hidden"
      >
        {/* Cahaya Ambient Mengikuti Kursor */}
        <div
          className="absolute -top-28 -left-28 w-[460px] h-[460px] rounded-full bg-ristek-teal/15 blur-3xl pointer-events-none transition-transform duration-700 ease-out"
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
                  JEJAK AKSI &{" "}
                  <span className="text-ristek-gold font-editorial italic font-normal">
                    KEBERMANFAATAN
                  </span>{" "}
                  NYATA.
                </h1>
              </Reveal>

              <Reveal delay={240}>
                <p className="mx-auto max-w-2xl text-base sm:text-xl text-surface/80 leading-relaxed font-editorial">
                  Dari lingkar kajian keislaman, pembinaan kader berjenjang, pemberdayaan muslimah, hingga aksi sosial kemanusiaan dan kemandirian ekonomi kreatif di Fakultas Teknik UNNES.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          02. FILTER INTERAKTIF & ETALASE PROGRAM UNGGULAN
          ================================================================= */}
      <section className="bg-surface-muted py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Baris Filter Kategori & Pencarian */}
          <Reveal>
            <div className="bg-surface border border-divider rounded-xl p-4 sm:p-6 mb-14 shadow-sm space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono font-extrabold uppercase tracking-widest text-ristek-deep">
                  <Layers className="w-4 h-4 text-ristek-teal" />
                  <span>Filter</span>
                </div>

                {/* Input Pencarian Cepat */}
                <div className="relative w-full lg:w-50">
                  <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari"
                    className="w-full pl-10 pr-9 py-2.5 text-xs font-mono bg-surface-muted border border-divider rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:border-ristek-teal transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Deretan Tombol Kapsul Kategori */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-divider/60">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-ristek-deep text-ristek-gold shadow-md scale-[1.02]"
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

          {/* Grid Katalog Program */}
          {filteredPrograms.length === 0 ? (
            <div className="bg-surface border border-divider rounded-xl p-12 text-center space-y-4">
              <p className="text-lg font-extrabold text-ink">
                Program tidak ditemukan
              </p>
              <p className="text-sm text-ink-muted max-w-md mx-auto">
                Tidak ada program kerja yang cocok dengan kata kunci atau filter yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("SEMUA");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-2 bg-ristek-deep text-ristek-gold text-xs font-mono font-bold uppercase tracking-wider px-5 py-2.5 rounded-xs"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPrograms.map((prog, index) => {
                const isFeatured = index === 0 && activeCategory === "SEMUA" && !searchQuery;

                return (
                  <Reveal
                    key={prog.id}
                    delay={index * 100}
                    className={
                      isFeatured ? "md:col-span-2 lg:col-span-2" : "col-span-1"
                    }
                  >
                    <article
                      onClick={() => setSelectedProgram(prog)}
                      className="group h-full bg-surface border border-divider hover:border-ristek-teal rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5 relative"
                    >
                      {/* Area Visual / Cover Program */}
                      <div
                        className={`relative bg-ristek-deep overflow-hidden ${
                          isFeatured ? "h-64 sm:h-72" : "h-56"
                        }`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent z-10" />
                        <div className="absolute inset-0 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700 ease-out">
                          <ImageIcon className="w-16 h-16 text-surface/20" />
                        </div>

                        {/* Nomor Urut Katalog */}
                        <div className="absolute top-4 left-4 z-20 text-xs font-mono font-extrabold text-surface bg-ristek-void/80 px-3 py-1 rounded-xs backdrop-blur-md group-hover:bg-ristek-gold group-hover:text-ristek-void transition-colors">
                          {prog.number || `0${index + 1}`}
                        </div>

                        {/* Highlight Tag */}
                        <div className="absolute top-4 right-4 z-20">
                          <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-3 py-1 rounded-xs shadow-md">
                            {prog.highlightTag}
                          </span>
                        </div>

                        {/* Label Departemen di Atas Gambar */}
                        <div className="absolute bottom-4 left-6 right-6 z-20">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-ristek-gold block">
                            {prog.department}
                          </span>
                          <h2
                            className={`font-extrabold text-surface leading-tight mt-0.5 ${
                              isFeatured
                                ? "text-2xl sm:text-4xl"
                                : "text-2xl"
                            }`}
                          >
                            {prog.title}
                          </h2>
                        </div>
                      </div>

                      {/* Isi Katalog */}
                      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface relative">
                        <div className="space-y-3">
                          {prog.fullName && (
                            <p className="text-xs font-editorial italic text-ristek-teal font-medium">
                              “{prog.fullName}”
                            </p>
                          )}
                          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                            {prog.summary}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-divider/70 flex items-center justify-between text-xs font-mono font-bold text-ink group-hover:text-ristek-teal transition-colors">
                          <span>LIHAT DETAIL PROGRAM</span>
                          <span className="w-8 h-8 rounded-full bg-surface-muted group-hover:bg-ristek-deep group-hover:text-ristek-gold flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        {/* Garis Aksen Bawah */}
                        <div className="absolute bottom-0 left-0 w-0 h-1 bg-ristek-teal group-hover:w-full transition-all duration-500 ease-out" />
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          03. RADAR AGENDA & RISTEK REMINDER (TIMELINE JADWAL)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
                  Kalender Agenda
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="divide-y divide-divider border-t-2 border-b-2 border-ink">
            {AGENDAS.map((item, idx) => {
              // Baca properti agenda secara fleksibel sesuai isi ristek-data.ts
              const agenda = item as Record<string, string>;
              const title = agenda.title || agenda.name || "Agenda Ristek FT";
              const dateText =
                agenda.date ||
                agenda.dateLabel ||
                agenda.day ||
                "Jadwal Terdekat";
              const timeText = agenda.time || "15.30 WIB — Selesai";
              const locationText =
                agenda.location || agenda.place || SITE_CONFIG.mosqueBase;
              const categoryText =
                agenda.category ||
                agenda.tag ||
                agenda.department ||
                "Agenda Rutin";

              return (
                <Reveal key={idx} delay={idx * 100}>
                  <article className="group py-7 px-4 -mx-4 hover:bg-surface-muted transition-colors duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Kolom Tanggal & Nomor */}
                    <div className="lg:col-span-3 flex items-center gap-4">
                      <span className="w-12 h-12 rounded-lg bg-ristek-deep text-ristek-gold font-mono font-extrabold text-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="inline-block text-[10px] font-mono font-extrabold uppercase tracking-widest text-ristek-teal">
                          {categoryText}
                        </span>
                        <div className="flex items-center gap-1.5 text-sm font-mono font-bold text-ink mt-0.5">
                          <Calendar className="w-3.5 h-3.5 text-ristek-teal" />
                          <span>{dateText}</span>
                        </div>
                      </div>
                    </div>

                    {/* Kolom Nama Agenda */}
                    <div className="lg:col-span-5">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug">
                        {title}
                      </h3>
                      {agenda.description && (
                        <p className="text-xs sm:text-sm text-ink-muted mt-1 line-clamp-2">
                          {agenda.description}
                        </p>
                      )}
                    </div>

                    {/* Kolom Lokasi & Waktu */}
                    <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-ink-muted">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-ristek-teal shrink-0" />
                          <span>{timeText}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-ristek-teal shrink-0" />
                          <span className="text-ink font-bold">
                            {locationText}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-extrabold uppercase tracking-wider text-ristek-deep bg-ristek-gold/30 px-3 py-1.5 rounded-xs w-fit">
                        <CheckCircle2 className="w-3.5 h-3.5 text-ristek-deep" />
                        Terbuka Umum
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          04. MODAL DETAIL PROGRAM (MUNCUL SAAT KARTU PROGRAM DIKLIK)
          ================================================================= */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 bg-ristek-void/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface text-ink border-2 border-ristek-gold max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl animate-fadeIn"
          >
            {/* Header Visual Modal */}
            <div className="relative h-48 sm:h-56 bg-ristek-deep p-6 sm:p-8 flex flex-col justify-between">
              <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-ristek-gold text-ristek-void text-xs font-mono font-extrabold uppercase px-3 py-1 rounded-xs">
                  {selectedProgram.highlightTag}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Tutup detail program"
                  className="w-9 h-9 rounded-full bg-ristek-void/80 text-surface hover:bg-ristek-gold hover:text-ristek-void flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative z-10">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold block">
                  {selectedProgram.department}
                </span>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-surface leading-tight mt-1">
                  {selectedProgram.title}
                </h3>
              </div>
            </div>

            {/* Konten Detail Modal */}
            <div className="p-6 sm:p-8 space-y-6">
              {selectedProgram.fullName && (
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-1">
                    NAMA LENGKAP PROGRAM
                  </span>
                  <p className="font-editorial italic text-lg text-ink">
                    “{selectedProgram.fullName}”
                  </p>
                </div>
              )}

              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-2">
                  DESKRIPSI & TUJUAN KEGIATAN
                </span>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {selectedProgram.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-divider flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs font-mono text-ink-muted">
                  Basis Pelaksanaan:{" "}
                  <strong className="text-ink">{SITE_CONFIG.mosqueBase}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="inline-flex items-center justify-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-mono font-extrabold uppercase tracking-wider px-6 py-3 rounded-xs transition-colors"
                >
                  <span>Tutup Detail</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          05. TERMINAL PENDAFTARAN (JOIN CTA)
          ================================================================= */}
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}