"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  QrCode,
  CheckCircle2,
  Award,
  Radio,
  Image as ImageIcon,
} from "lucide-react";
import {
  SITE_CONFIG,
  LEADERSHIP_CORE,
  DEPARTMENTS,
  PROGRAMS,
  ARTICLES,
  AGENDAS,
} from "@/data/ristek-data";
import ActivityJournal from "@/components/ActivityJournal";
import JoinCTA from "@/components/JoinCTA";

// Data untuk Animasi Kartu Geser (Swipeable Card Stack) di Hero
const HERO_CARDS = [
  { id: 1, tag: "Kajian Syiar", title: "PECIS: Sentuh Iman", desc: "Kajian rutin bersama Ustadz Zaidan Al-Hafidz.", imageBg: "bg-ristek-void" },
  { id: 2, tag: "Kaderisasi", title: "Barakallahu Fiikum PKMIT 3", desc: "Tuntasnya pembinaan kepemimpinan kader.", imageBg: "bg-ristek-teal" },
  { id: 3, tag: "Prestasi", title: "Lolos Pendanaan PKM-PM", desc: "Apresiasi Inspiring Staff 2026 Zulfa Khusniyah.", imageBg: "bg-ristek-deep" },
  { id: 4, tag: "Aksi Sosial", title: "Ristek Peduli Karhutla", desc: "Penyaluran infaq dan donasi QRIS bencana.", imageBg: "bg-ristek-void" },
  { id: 5, tag: "Kolaborasi", title: "SOTR RISTEK x BEM FT", desc: "Sahur on the road ukhuwah lembaga Teknik.", imageBg: "bg-ristek-teal" },
];

export default function HomePage() {
  // State untuk Card Stack Animation
  const [activeCard, setActiveCard] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-rotate kartu setiap 4 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % HERO_CARDS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const otherArticles = ARTICLES.filter((a) => a.slug !== featuredArticle.slug);

  return (
    <main>
      {/* =================================================================
          SHOT 01: HERO SECTION (MINIMALIST EDITORIAL & CARD STACK)
          ================================================================= */}
      <section className="relative bg-ristek-void text-surface border-b border-ristek-gold/30 overflow-hidden min-h-[calc(100vh-56px)] flex items-center">
        {/* Film grain tipis untuk tekstur */}
        <div className="film-grain absolute inset-0 pointer-events-none z-10 opacity-60" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Kolom Kiri: Tipografi Elegan & Singkat (5 Kolom) */}
            <div className="lg:col-span-5 space-y-3">
              {/* Lencana Teks Murni (Tanpa kotak gaya AI) */}
              <span className="block text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
                {SITE_CONFIG.cabinetName} • {SITE_CONFIG.hijriYear}
              </span>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-surface leading-[1.05]">
                BERTUMBUH DALAM ILMU.{" "}
                <span className="text-ristek-gold font-editorial italic font-normal block sm:inline">
                  BERGERAK
                </span>{" "}
                DALAM UKHUWAH.
              </h1>

              {/* Deskripsi Padat & Jelas */}
              <p className="text-base sm:text-lg text-surface/80 leading-relaxed max-w-lg">
                Ruang tumbuh Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada ilmu, teguh dalam iman, dan hangat dalam persaudaraan.
              </p>

              {/* Dua CTA Utama */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/program-kerja"
                  className="min-h-12 inline-flex items-center gap-2.5 bg-ristek-gold hover:bg-surface text-ristek-void font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs transition-colors duration-300"
                >
                  <span>Jelajahi Program</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Kolom Kanan: 3D Automatic Slider Stack (7 Kolom) */}
            <div className="lg:col-span-7 relative py-12 lg:py-20 flex justify-center lg:justify-end">
              
              {/* Wadah 3D dengan Perspektif */}
              <div 
                className="relative w-full max-w-[340px] sm:max-w-[420px] h-[360px] sm:h-[440px] z-10 mr-0 lg:mr-40"
                style={{ perspective: "600px", transformStyle: "preserve-3d" }}
              >
                {HERO_CARDS.map((card, idx) => {
                  const offset = (idx - activeCard + HERO_CARDS.length) % HERO_CARDS.length;
                  const isExiting = offset === HERO_CARDS.length - 1;
                  
                  let leftPos = isExiting ? "0%" : `${6 + (offset * 10)}%`;
                  let translateZ = isExiting ? 60 : offset * -80; 
                  let opacity = isExiting ? 0 : 1 - (offset * 0.25); 
                  let zIndex = isExiting ? 20 : 10 - offset; 

                  return (
                    <div
                      key={card.id}
                      onClick={() => setActiveCard((prev) => (prev + 1) % HERO_CARDS.length)}
                      className={`absolute top-0 w-[90%] h-full rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-ristek-gold/30 ${card.imageBg} group`}
                      style={{
                        left: leftPos,
                        zIndex: zIndex,
                        opacity: opacity,
                        transform: `rotateY(-12deg) translateZ(${translateZ}px)`,
                        transformOrigin: "center left",
                        transition: "all 800ms ease-in-out",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-ristek-void/95 via-ristek-void/30 to-transparent z-10" />
                      <div className="absolute inset-0 flex items-center justify-center z-0 opacity-20 group-hover:scale-105 transition-transform duration-700">
                        <ImageIcon className="w-24 h-24 sm:w-32 sm:h-32 text-surface" />
                      </div>
                      <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7 z-20 transform transition-transform duration-500 group-hover:-translate-y-2">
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

            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SHOT 01.5: CINEMA OVERLAY (INLINE VIDEO PLAYER)
          ================================================================= */}
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="relative w-full aspect-video bg-ristek-void rounded-2xl overflow-hidden shadow-2xl border border-divider">
          {!isPlaying ? (
            <div 
              className="absolute inset-0 group cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              {/* Thumbnail otomatis ditarik dari YouTube */}
              <img 
                src="https://img.youtube.com/vi/orjlcto_I98/maxresdefault.jpg" 
                alt="Thumbnail Panggilan Short Movie" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />
              
              {/* Gradien agar teks terbaca */}
              <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent opacity-90" />
              
              {/* Tombol Play & Teks */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 sm:p-4">
                <div className="w-12 h-12 sm:w-24 sm:h-24 rounded-full bg-ristek-gold/90 text-ristek-deep flex items-center justify-center mb-2 sm:mb-6 transform transition-all duration-500 group-hover:scale-110 shadow-xl">
                  <svg className="w-5 h-5 sm:w-10 sm:h-10 ml-1 sm:ml-2 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-1 sm:mb-2 drop-shadow-md">
                  OFFICIAL SHORT MOVIE
                </span>
                <h2 className="text-xl sm:text-4xl font-extrabold text-surface drop-shadow-md leading-tight">
                  Panggilan (2026)
                </h2>
              </div>
            </div>
          ) : (
            /* iframe akan me-render video YouTube langsung di tempat saat diklik */
            <iframe 
              src="https://www.youtube.com/embed/orjlcto_I98?autoplay=1" 
              title="Video Profile Ristek FT UNNES" 
              className="w-full h-full" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          )}
        </div>
      </section>


      {/* =================================================================
          1. MANIFESTO "RUANG TUMBUH" (THE WHY)
          ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36 border-b border-divider">
        <div className="max-w-4xl">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-6">
            01 / MANIFESTO RUANG TUMBUH
          </span>
          
          {/* Tipografi Besar & Berwibawa */}
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-ink leading-[1.12] tracking-tight">
            Di tengah deru mesin dan rumitnya kalkulasi teknik, kami percaya setiap insan butuh ruang untuk{" "}
            <span className="font-editorial italic font-normal text-ristek-teal">
              pulang, bertumbuh,
            </span>{" "}
            dan saling menguatkan.
          </h2>
        </div>

        {/* 3 Pilar Utama Kabinet Lentera Ukhuwah */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 mt-20 pt-14 border-t border-divider">
          <div className="space-y-3">
            <span className="text-xs font-mono font-extrabold text-ristek-gold bg-ristek-deep px-2.5 py-1 rounded-xs inline-block">
              PILAR 01
            </span>
            <h3 className="text-2xl font-extrabold text-ink">
              Ilmu & Intelektualitas
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Memadukan ketajaman nalar akademik mahasiswa teknik dengan pemahaman syariat lewat diskusi strategis, bedah isu keislaman, dan riset prestatif.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono font-extrabold text-ristek-gold bg-ristek-deep px-2.5 py-1 rounded-xs inline-block">
              PILAR 02
            </span>
            <h3 className="text-2xl font-extrabold text-ink">
              Iman & Ruhiyah
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Menghidupkan syiar Masjid Baitul Al-Fikri FT UNNES sebagai poros pergerakan, pembinaan karakter, serta penjaga kelurusan orientasi ibadah kader.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono font-extrabold text-ristek-gold bg-ristek-deep px-2.5 py-1 rounded-xs inline-block">
              PILAR 03
            </span>
            <h3 className="text-2xl font-extrabold text-ink">
              Ukhuwah & Kebermanfaatan
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Merajut persaudaraan hangat lintas jurusan dan angkatan yang bergerak nyata menjawab persoalan sosial kemanusiaan serta kemandirian umat.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. ETALASE PROGRAM UNGGULAN (THE WHAT)
          ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 border-b border-divider">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal">
              02 / ETALASE PROGRAM UNGGULAN
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-2">
              Katalog Gerak Lentera Ukhuwah
            </h2>
          </div>
          <Link
            href="/program-kerja"
            className="group min-h-11 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ristek-deep hover:text-ristek-teal border-b-2 border-ristek-deep pb-1"
          >
            <span>Lihat Seluruh Program</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="divide-y divide-divider border-t-2 border-b-2 border-ink">
          {PROGRAMS.map((prog) => (
            <article
              key={prog.id}
              className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-surface-muted/70 transition-colors duration-300 px-4"
            >
              <div className="lg:col-span-3 flex items-center gap-4">
                <span className="font-mono text-3xl sm:text-4xl font-extrabold text-ristek-deep/40 group-hover:text-ristek-deep transition-colors">
                  {prog.number}
                </span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider bg-ristek-deep text-ristek-gold px-2.5 py-1 rounded-xs">
                  {prog.highlightTag}
                </span>
              </div>

              <div className="lg:col-span-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-ristek-teal">
                  {prog.department}
                </span>
                <h3 className="text-2xl font-extrabold text-ink mt-1 group-hover:text-ristek-deep transition-colors">
                  {prog.title}
                </h3>
                <p className="text-xs font-editorial italic text-ink-muted mt-0.5">
                  {prog.fullName}
                </p>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm text-ink-muted leading-relaxed">
                  {prog.summary}
                </p>
              </div>

              <div className="lg:col-span-1 lg:text-right">
                <Link
                  href="/program-kerja"
                  className="min-w-11 min-h-11 inline-flex items-center justify-center border border-ristek-deep text-ristek-deep group-hover:bg-ristek-deep group-hover:text-ristek-gold transition-all duration-300 rounded-xs"
                  aria-label={`Lihat detail program ${prog.title}`}
                >
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =================================================================
          3. BUKTI NYATA & EKOSISTEM (THE PROOF / IMPACT - LIGHT STAGE)
          ================================================================= */}
      <section className="bg-surface-muted border-b border-divider py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Narasi Kiri (5 Kolom) */}
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal">
                03 / BUKTI NYATA & EKOSISTEM
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
                Lebih dari sekadar kajian: berprestasi, peduli, dan mandiri.
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                Kami mematahkan stigma dengan karya nyata. Mengapresiasi kader berprestasi lewat{" "}
                <strong className="text-ink">SOTM & Inspiring Staff</strong>, terjun dalam aksi kemanusiaan{" "}
                <strong className="text-ink">Ristek Peduli & RI-CYCLE</strong>, hingga membangun kemandirian lewat{" "}
                <strong className="text-ink">Ristek Open Rental</strong>.
              </p>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  href="/tentang"
                  className="min-h-11 inline-flex items-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xs transition-colors duration-300"
                >
                  <Award aria-hidden="true" className="w-4 h-4 text-ristek-gold" />
                  <span>Apresiasi Kader</span>
                </Link>
                <Link
                  href="/kontak"
                  className="min-h-11 inline-flex items-center gap-2 bg-surface hover:bg-ristek-deep hover:text-surface text-ink border border-ristek-deep text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xs transition-colors duration-300"
                >
                  <QrCode aria-hidden="true" className="w-4 h-4" />
                  <span>QRIS Peduli & Rental</span>
                </Link>
              </div>
            </div>

            {/* Kartu Bukti Kanan (7 Kolom) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Kartu 1: Apresiasi & Prestasi */}
              <div className="bg-ristek-deep text-surface p-7 rounded-sm border-t-4 border-ristek-gold flex flex-col justify-between space-y-6 shadow-md">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-xs">
                      Inspiring Staff
                    </span>
                    <span className="text-xs font-mono text-ristek-gold">
                      PKM-PM 2026
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-surface leading-snug">
                    Zulfa Khusniyah — Lolos Pendanaan PKM-PM
                  </h3>
                  <p className="text-xs text-surface/80 leading-relaxed">
                    Bukti nyata kader Ristek FT unggul di kancah ilmiah nasional bersama program apresiasi rutin SOTM (Staff of Three Months).
                  </p>
                </div>
                <div className="pt-4 border-t border-ristek-teal/40 flex items-center justify-between text-xs font-mono text-ristek-gold">
                  <span>STAFF DEPT. KADERISASI</span>
                  <Award className="w-4 h-4" />
                </div>
              </div>

              {/* Kartu 2: Sosial & Kemandirian */}
              <div className="bg-surface text-ink p-7 rounded-sm border border-divider border-t-4 border-t-ristek-teal flex flex-col justify-between space-y-6 shadow-md">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-ristek-teal text-surface text-[10px] font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-xs">
                      Pelumat & Ekraf
                    </span>
                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-ristek-teal" />
                  </div>
                  <h3 className="text-xl font-extrabold text-ink leading-snug">
                    Ristek Peduli, RI-CYCLE & Open Rental
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    Penyaluran donasi QRIS bencana Karhutla, pengumpulan barang layak pakai, serta unit usaha sewa proyektor, layar, dan sound system.
                  </p>
                </div>
                <Link
                  href="/kontak"
                  className="pt-4 border-t border-divider flex items-center justify-between text-xs font-mono font-bold text-ristek-deep hover:text-ristek-teal transition-colors"
                >
                  <span>AKSES QRIS & KATALOG SEWA</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 04: ACTIVITY JOURNAL (GALERI DOKUMENTASI + LIGHTBOX)
          ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 border-b border-divider">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal">
              04 / PRESS RELEASE & DOKUMENTASI
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink mt-2">
              Jurnal Aktivitas Ristek FT
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted max-w-sm">
            Arsip visual Press Release PECIS, PKMIT 3, GERATIS, DIRTEK, dan Studi Banding KIFS. Klik untuk memperbesar.
          </p>
        </div>

        <ActivityJournal />
      </section>

      {/* =================================================================
          SECTION 05: PRESS RELEASE BERITA & RISTEK REMINDER
          ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Kolom Kiri: Press Release & Berita (7 Kolom) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-end justify-between border-b-2 border-ink pb-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal">
                  05 / SIARAN PERS & APRESIASI
                </span>
                <h2 className="text-3xl font-extrabold text-ink mt-1">
                  Press Release & Kabar Kader
                </h2>
              </div>
              <Link
                href="/berita"
                className="min-h-11 inline-flex items-center text-xs font-mono font-bold uppercase text-ristek-deep hover:underline"
              >
                Indeks Berita →
              </Link>
            </div>

            {/* Artikel Sorotan Utama */}
            <article className="bg-ristek-deep text-surface p-8 border-l-8 border-ristek-gold space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-ristek-gold text-ristek-void text-xs font-mono font-extrabold uppercase px-2.5 py-0.5 rounded-xs">
                  {featuredArticle.badge}
                </span>
                <span className="text-xs font-mono text-divider">
                  {featuredArticle.category} • {featuredArticle.dateLabel}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-surface leading-snug">
                <Link
                  href={`/berita/${featuredArticle.slug}`}
                  className="hover:text-ristek-gold transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h3>
              <p className="font-editorial text-base text-surface-muted leading-relaxed">
                {featuredArticle.excerpt}
              </p>
              <div className="pt-2">
                <Link
                  href={`/berita/${featuredArticle.slug}`}
                  className="min-h-11 inline-flex items-center gap-2 text-xs font-mono font-bold uppercase text-ristek-gold hover:underline"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Daftar Press Release Lainnya */}
            <div className="divide-y divide-divider border-t border-b border-divider">
              {otherArticles.map((art) => (
                <article key={art.slug} className="py-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-ristek-teal">
                    <span className="font-bold uppercase">{art.badge}</span>
                    <span aria-hidden="true">•</span>
                    <span>{art.dateLabel}</span>
                  </div>
                  <h4 className="text-lg font-extrabold text-ink">
                    <Link
                      href={`/berita/${art.slug}`}
                      className="hover:text-ristek-teal transition-colors"
                    >
                      {art.title}
                    </Link>
                  </h4>
                  <p className="text-sm text-ink-muted line-clamp-2">
                    {art.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Ristek Reminder Bulanan (5 Kolom) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-end justify-between border-b-2 border-ink pb-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal flex items-center gap-1.5">
                  <Radio aria-hidden="true" className="w-3.5 h-3.5 text-ristek-deep" />
                  MARET – OKTOBER 2026
                </span>
                <h2 className="text-3xl font-extrabold text-ink mt-1">
                  Ristek Reminder
                </h2>
              </div>
              <Link
                href="/agenda"
                className="min-h-11 inline-flex items-center gap-1 text-xs font-mono font-bold uppercase text-ristek-deep hover:underline"
              >
                <Calendar aria-hidden="true" className="w-3.5 h-3.5" />
                <span>Semua Edisi</span>
              </Link>
            </div>

            <div className="divide-y divide-divider border border-divider bg-surface">
              {AGENDAS.map((item) => (
                <div
                  key={item.id}
                  className="p-5 grid grid-cols-12 gap-4 items-center hover:bg-surface-muted/60 transition-colors"
                >
                  <div className="col-span-3 bg-ristek-deep text-surface p-3 text-center border-b-4 border-ristek-gold">
                    <span className="block text-lg font-mono font-extrabold text-ristek-gold leading-none">
                      {item.dateNumber}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider mt-1 block">
                      {item.monthLabel}
                    </span>
                  </div>
                  <div className="col-span-9 space-y-1">
                    <span className="text-xs font-mono font-bold uppercase text-ristek-teal block">
                      {item.edition}
                    </span>
                    <h3 className="text-base font-extrabold text-ink leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{item.locationNote}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 06: JOIN CTA
          ================================================================= */}
      <JoinCTA />
    </main>
  );
}