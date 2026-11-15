"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";
import {
  AGENDAS,
  PROGRAMS,
} from "@/data/ristek-data";
import JoinCTA from "@/components/JoinCTA";

// ============================================================================
// KOMPONEN ANIMASI SCROLL-REVEAL (MURNI REACT INTERSECTION OBSERVER)
// ============================================================================
interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  className?: string;
}

function Reveal({ children, delay = 0, direction = "up", className = "" }: RevealProps) {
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
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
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

// Data untuk Animasi Kartu Geser (Swipeable Card Stack) di Hero
const HERO_CARDS = [
  { id: 1, tag: "Kajian Syiar", title: "PECIS: Sentuh Iman", desc: "Kajian rutin bersama Ustadz Zaidan Al-Hafidz.", imageBg: "bg-ristek-void" },
  { id: 2, tag: "Kaderisasi", title: "Barakallahu Fiikum PKMIT 3", desc: "Tuntasnya pembinaan kepemimpinan kader.", imageBg: "bg-ristek-teal" },
  { id: 3, tag: "Prestasi", title: "Lolos Pendanaan PKM-PM", desc: "Apresiasi Inspiring Staff 2026 Zulfa Khusniyah.", imageBg: "bg-ristek-deep" },
  { id: 4, tag: "Aksi Sosial", title: "Ristek Peduli Karhutla", desc: "Penyaluran infaq dan donasi QRIS bencana.", imageBg: "bg-ristek-void" },
  { id: 5, tag: "Kolaborasi", title: "SOTR RISTEK x BEM FT", desc: "Sahur on the road ukhuwah lembaga Teknik.", imageBg: "bg-ristek-teal" },
];

export default function HomePage() {
  // State untuk Card Stack Animation & Interaksi
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // State untuk efek Parallax 3D mengikuti gerakan Mouse di Hero
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  // Auto-rotate kartu setiap 4 detik (Berhenti otomatis saat di-hover)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % HERO_CARDS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8; // Rentang -4deg s/d 4deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    setMouseTilt({ x, y });
  };

  return (
    <main className="overflow-x-hidden">
      {/* =================================================================
          SHOT 01: HERO SECTION (INTERACTIVE 3D PARALLAX & CARD STACK)
          ================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
        className="relative bg-ristek-void text-surface overflow-hidden min-h-[calc(100vh-56px)] flex items-center"
      >
        {/* Cahaya Ambient Halus di Latar Belakang */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-ristek-teal/15 blur-3xl pointer-events-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mouseTilt.x * -12}px, ${mouseTilt.y * -12}px, 0)`,
          }}
        />
        <div className="film-grain absolute inset-0 pointer-events-none z-10 opacity-60" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Kolom Kiri: Tipografi Elegan dengan Staggered Reveal (5 Kolom) */}
            <div className="lg:col-span-5 space-y-4">
              <Reveal delay={200}>
                <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-surface leading-[1.05]">
                  BERTUMBUH DALAM ILMU.{" "}
                  <span className="text-ristek-gold font-editorial italic font-normal block sm:inline">
                    BERGERAK
                  </span>{" "}
                  DALAM UKHUWAH.
                </h1>
              </Reveal>

              <Reveal delay={350}>
                <p className="text-base sm:text-lg text-surface/80 leading-relaxed max-w-lg">
                  Ruang tumbuh Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada ilmu, teguh dalam iman, dan hangat dalam persaudaraan.
                </p>
              </Reveal>

              <Reveal delay={500}>
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href="/program"
                    className="group relative min-h-12 inline-flex items-center gap-2.5 bg-ristek-gold text-ristek-void font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs overflow-hidden transition-all duration-300 shadow-lg hover:shadow-ristek-gold/25 hover:-translate-y-0.5"
                  >
                    <span className="absolute inset-0 bg-surface translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <span className="relative z-10">Jelajahi Program</span>
                    <ArrowRight aria-hidden="true" className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Kolom Kanan: 3D Automatic Slider Stack + Indikator Interaktif (7 Kolom) */}
            <Reveal direction="right" delay={300} className="lg:col-span-7 relative py-12 lg:py-20 flex flex-col items-center lg:items-end">
              
              {/* Wadah 3D dengan Perspektif & Mouse Tilt */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="relative w-full max-w-[340px] sm:max-w-[420px] h-[360px] sm:h-[440px] z-10 mr-0 lg:mr-40 transition-transform duration-300 ease-out"
                style={{
                  perspective: "800px",
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${mouseTilt.y}deg) rotateY(${mouseTilt.x}deg)`,
                }}
              >
                {HERO_CARDS.map((card, idx) => {
                  const offset = (idx - activeCard + HERO_CARDS.length) % HERO_CARDS.length;
                  const isExiting = offset === HERO_CARDS.length - 1;

                  const leftPos = isExiting ? "-6%" : `${6 + offset * 10}%`;
                  const translateZ = isExiting ? 60 : offset * -80;
                  const opacity = isExiting ? 0 : 1 - offset * 0.25;
                  const zIndex = isExiting ? 20 : 10 - offset;

                  return (
                    <div
                      key={card.id}
                      onClick={() => setActiveCard((prev) => (prev + 1) % HERO_CARDS.length)}
                      className={`absolute top-0 w-[90%] h-full rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-ristek-gold/30 ${card.imageBg} group select-none`}
                      style={{
                        left: leftPos,
                        zIndex: zIndex,
                        opacity: opacity,
                        transform: `rotateY(-12deg) translateZ(${translateZ}px)`,
                        transformOrigin: "center left",
                        transition: "all 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-ristek-void/95 via-ristek-void/30 to-transparent z-10" />
                      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-20 group-hover:scale-110 transition-transform duration-700 ease-out">
                        <ImageIcon className="w-24 h-24 sm:w-32 sm:h-32 text-surface" />
                      </div>
                      <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7 z-20 transform transition-transform duration-500 ease-out group-hover:-translate-y-2">
                        <span className="inline-block bg-ristek-gold text-ristek-void text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-sm mb-3">
                          {card.tag}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-surface leading-snug mb-1.5 drop-shadow-md">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-surface/80 leading-relaxed line-clamp-2 pr-2">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Indikator Slide Interaktif di Bawah Tumpukan Kartu */}
              <div className="mt-15 mr-0 lg:mr-70 flex items-center gap-2.5 z-20">
                {HERO_CARDS.map((card, idx) => {
                  const isActive = idx === activeCard;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveCard(idx)}
                      aria-label={`Tampilkan kartu ${card.title}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        isActive
                          ? "w-10 bg-ristek-gold"
                          : "w-2.5 bg-surface/30 hover:bg-surface/60"
                      }`}
                    />
                  );
                })}
              </div>

            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          SHOT 01.5 & MANIFESTO: VIDEO PROFILE & INTRO
          ================================================================= */}
      <section className="relative w-full bg-ristek-void pb-20 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface pointer-events-none" />
        <div className="film-grain absolute inset-0 pointer-events-none opacity-40" />

        {/* --- Area Video Profile Inline dengan Scale Reveal --- */}
        <Reveal direction="scale" className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="relative w-full aspect-video bg-ristek-deep rounded-2xl overflow-hidden shadow-2xl border border-divider/20">
            {!isPlaying ? (
              <div
                className="absolute inset-0 group cursor-pointer"
                onClick={() => setIsPlaying(true)}
              >
                <img
                  src="https://img.youtube.com/vi/orjlcto_I98/maxresdefault.jpg"
                  alt="Thumbnail Panggilan Short Movie"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent opacity-90" />

                {/* Tombol Play dengan Efek Ripple Pulse */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 sm:p-4">
                  <div className="relative mb-2 sm:mb-6 flex items-center justify-center">
                    <span className="absolute w-14 h-14 sm:w-28 sm:h-28 rounded-full bg-ristek-gold/30 animate-ping pointer-events-none" />
                    <div className="relative w-12 h-12 sm:w-24 sm:h-24 rounded-full bg-ristek-gold/95 text-ristek-deep flex items-center justify-center transform transition-all duration-500 ease-out group-hover:scale-110 group-hover:bg-surface shadow-xl">
                      <svg className="w-5 h-5 sm:w-10 sm:h-10 ml-1 sm:ml-2 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-1 sm:mb-2 drop-shadow-md">
                    OFFICIAL SHORT MOVIE
                  </span>
                  <h2 className="text-xl sm:text-4xl font-extrabold text-surface drop-shadow-md leading-tight transition-transform duration-500 group-hover:-translate-y-0.5">
                    Panggilan (2026)
                  </h2>
                </div>
              </div>
            ) : (
              <iframe
                src="https://www.youtube.com/embed/orjlcto_I98?autoplay=1"
                title="Video Profile Ristek FT UNNES"
                className="w-full h-full animate-fadeIn"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </Reveal>

        {/* --- Area Manifesto Singkat --- */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-4 sm:mt-8">
          <Reveal delay={100}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-tight tracking-tight mb-6 drop-shadow-sm">
              Satu-satunya wadah pergerakan Islam di Fakultas Teknik UNNES.
            </h2>
          </Reveal>
          <Reveal delay={250}>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl mx-auto mb-10">
              Lebih dari sekadar kajian. Kami hadir sebagai ruang tumbuh mahasiswa muslim teknik untuk mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <Link
              href="/tentang"
              className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ristek-deep hover:text-ristek-teal border-b-2 border-ristek-deep hover:border-ristek-teal pb-1 transition-all duration-300"
            >
              <span>Kenali Struktur & Departemen Kami</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* =================================================================
          2. SOROTAN PROGRAM & AGENDA TERBARU (HORIZONTAL SLIDER)
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-t border-divider/50 relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
                  Program Terkini
                </h2>
              </div>
            </div>
          </Reveal>

          {/* =============================================================
              SLIDER PROGRAM TERBARU (HORIZONTAL SCROLL)
              ============================================================= */}
          <div className="mb-24 relative">

            {/* Track Horizontal (Bisa digeser pakai mouse/touch) */}
            <div className="flex gap-6 overflow-x-auto pb-8 pt-4 snap-x snap-mandatory scrollbar-none" style={{ scrollbarWidth: "none" }}>
              {PROGRAMS.slice(0, 5).map((prog, index) => (
                <Reveal
                  key={prog.id}
                  delay={index * 100}
                  direction="right"
                  className="snap-center shrink-0 w-[280px] sm:w-[340px]"
                >
                    {/* Cover Kartu */}
                    <div className="relative h-48 bg-ristek-deep overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent z-10" />
                      <div className="absolute inset-0 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700 ease-out">
                        <ImageIcon className="w-12 h-12 text-surface/20" />
                      </div>
                      <div className="absolute top-4 right-4 z-20">
                        <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-sm shadow-md">
                          {prog.highlightTag}
                        </span>
                      </div>
                      {/* Nomor Urut */}
                      <div className="absolute bottom-4 left-5 z-20 text-3xl font-extrabold font-mono text-surface/20 group-hover:text-surface/40 transition-colors">
                        0{index + 1}
                      </div>
                    </div>

                    {/* Deskripsi Kartu */}
                    <div className="p-6 relative">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-gold mb-2 block">
                        {prog.department}
                      </span>
                      <h4 className="text-xl font-extrabold text-ink group-hover:text-ristek-deep leading-snug mb-3 transition-colors">
                        {prog.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-ink-muted line-clamp-2 leading-relaxed">
                        {prog.summary}
                      </p>
                    </div>
                </Reveal>
              ))}
              
              {/* Kartu View All di ujung kanan */}
              <Reveal delay={600} direction="right" className="snap-center shrink-0 w-[200px] flex items-center justify-center">
                <Link href="/program" className="group flex flex-col items-center justify-center gap-3 text-ink-muted hover:text-ristek-teal transition-colors p-6">
                  <div className="w-14 h-14 rounded-full border-2 border-dashed border-current flex items-center justify-center group-hover:scale-110 group-hover:bg-ristek-teal/10 transition-all duration-300">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-center">
                    Lihat<br/>Program Lainnya
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
          
        </div>
      </section>

      {/* =================================================================
          4. JOIN CTA
          ================================================================= */}
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}