"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Compass,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Users,
  Layers,
} from "lucide-react";
import {
  SITE_CONFIG,
  LEADERSHIP_CORE,
  DEPARTMENTS,
  PROGRAMS,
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

// ============================================================================
// DATA PILAR ABADI & MISI KABINET
// ============================================================================
const PILLARS = [
  {
    number: "01",
    tag: "INTELEKTUALITAS",
    title: "Mengakar pada Ilmu",
    desc: "Memadukan ketajaman nalar akademik mahasiswa teknik dengan pemahaman syariat yang komprehensif lewat kajian, diskusi strategis, dan riset prestatif.",
    icon: BookOpen,
  },
  {
    number: "02",
    tag: "RUHIYAH",
    title: "Teguh dalam Iman",
    desc: "Menghidupkan Masjid Baitul Al-Fikri FT UNNES sebagai poros pergerakan, pembinaan karakter, serta penjaga kelurusan orientasi ibadah kader.",
    icon: Compass,
  },
  {
    number: "03",
    tag: "PERSAUDARAAN",
    title: "Hangat dalam Ukhuwah",
    desc: "Merajut persaudaraan lintas jurusan dan angkatan yang bergerak nyata menjawab persoalan sosial kemanusiaan serta kemandirian umat.",
    icon: HeartHandshake,
  },
];

const CABINET_MISSIONS = [
  "Menyelenggarakan kaderisasi berjenjang dan berkelanjutan yang mencetak pemimpin muslim berintegritas di Fakultas Teknik.",
  "Menghadirkan syiar Islam kampus yang inklusif, kreatif, dan relevan melalui kajian rutin serta media digital.",
  "Mengoptimalkan pembinaan ruhiyah dan pemberdayaan kemuslimahan yang suportif bagi mahasiswi teknik.",
  "Memperluas dampak sosial lewat aksi kemanusiaan responsif serta penguatan kemandirian finansial berbasis ekonomi kreatif.",
];

// Helper inisial nama untuk monogram artistik pada kartu potret
function getInitials(fullName: string) {
  return fullName
    .split("&")[0]
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function TentangPage() {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [activePillar, setActivePillar] = useState(0);
  const [selectedDeptIdx, setSelectedDeptIdx] = useState<number>(0);

  // Pisahkan baris kepemimpinan ala feed Instagram:
  // Baris 1: Mas'ul, Wamas'ul, Korwat (3 Pucuk Pimpinan)
  // Baris 2: Sekretaris Umum 1 & 2, Bendahara Umum 1 & 2
  const topExecutives = LEADERSHIP_CORE.slice(0, 3);
  const coreManagers = LEADERSHIP_CORE.slice(3);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMouseTilt({ x, y });
  };

  return (
    <main className="overflow-x-hidden">
      {/* =================================================================
          01. HERO & IDENTITAS ABADI (DARK CINEMATIC + 3D PARALLAX)
          ================================================================= */}
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
        className="relative bg-ristek-void text-surface pt-16 pb-24 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-ristek-teal/30 overflow-hidden"
      >
        {/* Ambient Glow Mengikuti Kursor */}
        <div
          className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-ristek-teal/15 blur-3xl pointer-events-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mouseTilt.x * -14}px, ${mouseTilt.y * -14}px, 0)`,
          }}
        />
        <div className="film-grain absolute inset-0 pointer-events-none opacity-60" />

        {/* Tipografi Dekoratif Raksasa */}
        <div className="absolute -bottom-10 left-4 text-[18vw] font-extrabold font-mono text-surface/[0.03] leading-none pointer-events-none select-none">
          RISTEK FT
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Kolom Kiri: Narasi Utama (7 Kolom) */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-ristek-deep/90 border border-ristek-gold/40 text-xs font-mono uppercase tracking-widest text-ristek-gold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PROFIL ORGANISASI • {SITE_CONFIG.anniversary || "FAKULTAS TEKNIK UNNES"}</span>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-surface leading-[1.03]">
                  RUMAH PERGERAKAN{" "}
                  <span className="text-ristek-gold font-editorial italic font-normal block sm:inline">
                    ISLAM
                  </span>{" "}
                  DI FAKULTAS TEKNIK.
                </h1>
              </Reveal>

              <Reveal delay={240}>
                <p className="text-base sm:text-xl text-surface/80 leading-relaxed max-w-2xl font-editorial">
                  Berpusat di{" "}
                  <strong className="text-surface font-sans font-bold">
                    {SITE_CONFIG.mosqueBase}
                  </strong>
                  , {SITE_CONFIG.name} hadir lintas generasi sebagai ruang pulang bagi mahasiswa muslim teknik untuk menjaga iman, mengasah intelektualitas, dan menggerakkan aksi nyata.
                </p>
              </Reveal>

              {/* Baris Statistik Cepat */}
              <Reveal delay={360}>
                <div className="pt-6 grid grid-cols-3 gap-4 sm:gap-8 border-t border-ristek-teal/40 max-w-xl">
                  <div>
                    <span className="block text-2xl sm:text-4xl font-extrabold font-mono text-ristek-gold">
                      08
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-surface/70">
                      Departemen Aktif
                    </span>
                  </div>
                  <div>
                    <span className="block text-2xl sm:text-4xl font-extrabold font-mono text-ristek-gold">
                      03
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-surface/70">
                      Pilar Pergerakan
                    </span>
                  </div>
                  <div>
                    <span className="block text-2xl sm:text-4xl font-extrabold font-mono text-ristek-gold">
                      100%
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-surface/70">
                      Ukhuwah Teknik
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Kolom Kanan: Kartu Interaktif 3 Pilar Abadi (5 Kolom) */}
            <Reveal direction="right" delay={250} className="lg:col-span-5">
              <div
                className="space-y-4 transition-transform duration-300 ease-out"
                style={{
                  transform: `perspective(900px) rotateX(${mouseTilt.y * 0.6}deg) rotateY(${mouseTilt.x * 0.6}deg)`,
                }}
              >
                {PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isActive = activePillar === idx;
                  return (
                    <div
                      key={pillar.number}
                      onMouseEnter={() => setActivePillar(idx)}
                      onClick={() => setActivePillar(idx)}
                      className={`group relative p-6 sm:p-7 rounded-sm border cursor-pointer transition-all duration-500 overflow-hidden ${
                        isActive
                          ? "bg-ristek-deep border-ristek-gold shadow-2xl -translate-x-1"
                          : "bg-ristek-deep/40 border-ristek-teal/30 hover:border-ristek-teal"
                      }`}
                    >
                      {/* Angka Watermark */}
                      <span className="absolute -right-2 -bottom-4 text-7xl font-mono font-extrabold text-surface/5 select-none pointer-events-none">
                        {pillar.number}
                      </span>

                      <div className="relative z-10 flex items-start gap-4">
                        <div
                          className={`w-11 h-11 rounded-xs flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isActive
                              ? "bg-ristek-gold text-ristek-void"
                              : "bg-ristek-void text-ristek-gold"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-gold">
                              PILAR {pillar.number} • {pillar.tag}
                            </span>
                          </div>
                          <h2 className="text-xl font-extrabold text-surface">
                            {pillar.title}
                          </h2>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed transition-colors duration-300 ${
                              isActive ? "text-surface/90" : "text-surface/65"
                            }`}
                          >
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          02. ERA KABINET & VISI MISI (EDITORIAL MAGAZINE SPLIT)
          ================================================================= */}
      <section className="relative bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider overflow-hidden">
        <div className="absolute -top-12 -right-10 text-[11rem] font-extrabold text-surface font-mono opacity-50 pointer-events-none select-none">
          02
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Kolom Kiri: Identitas Kabinet & Kartu Visi (5 Kolom) */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-3">
                  ERA KEPENGURUSAN AKTIF • {SITE_CONFIG.hijriYear}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-[1.08]">
                  {SITE_CONFIG.cabinetName || "Kabinet Lentera Ukhuwah"}.
                </h2>
              </Reveal>

              <Reveal delay={150}>
                <div className="bg-ristek-deep text-surface p-8 rounded-sm border-l-8 border-ristek-gold shadow-xl space-y-4 relative overflow-hidden">
                  <span className="inline-block bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-xs">
                    VISI KABINET
                  </span>
                  <p className="font-editorial text-xl sm:text-2xl text-surface leading-snug">
                    “Menjadi wadah pergerakan mahasiswa muslim Fakultas Teknik UNNES yang mengakar pada keilmuan, kokoh dalam keimanan, dan terdepan menebar kebermanfaatan.”
                  </p>
                  <p className="text-xs font-mono text-ristek-gold/90 pt-2 border-t border-ristek-teal/40">
                    BASIS GERAK: {SITE_CONFIG.mosqueBase}
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Kolom Kanan: Misi Kabinet Interaktif (7 Kolom) */}
            <div className="lg:col-span-7">
              <Reveal delay={100}>
                <div className="flex items-center justify-between border-b-2 border-ink pb-4 mb-6">
                  <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-ink">
                    LANGKAH STRATEGIS (MISI KABINET)
                  </span>
                  <span className="text-xs font-mono text-ristek-teal font-bold">
                    01 — 04
                  </span>
                </div>
              </Reveal>

              <div className="divide-y divide-divider">
                {CABINET_MISSIONS.map((misi, idx) => (
                  <Reveal key={idx} delay={150 + idx * 100}>
                    <div className="group py-6 flex items-start gap-5 hover:bg-surface px-4 -mx-4 transition-colors duration-300 rounded-xs">
                      <span className="font-mono text-2xl font-extrabold text-ristek-teal group-hover:text-ristek-gold group-hover:bg-ristek-deep px-2.5 py-1 rounded-xs transition-colors duration-300">
                        0{idx + 1}
                      </span>
                      <p className="text-base sm:text-lg text-ink font-medium leading-relaxed group-hover:translate-x-1 transition-transform duration-300">
                        {misi}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          03. STRUKTUR PIMPINAN INTI (INSTAGRAM EDITORIAL PORTRAIT FEED)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-3">
                  BADAN PENGURUS HARIAN (BPH)
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
                  Nakhoda Pergerakan.
                </h2>
              </div>
              <p className="text-sm text-ink-muted max-w-md">
                Disusun secara vertikal mengikuti hierarki koordinasi inti, mulai dari pucuk pimpinan hingga kesekretariatan dan kebendaharaan.
              </p>
            </div>
          </Reveal>

          {/* TIER 1: MAS'UL, WAMAS'UL & KORWAT (3 Kartu Potret 4:5) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {topExecutives.map((leader, idx) => {
              const isMasul = idx === 0;
              return (
                <Reveal
                  key={leader.role}
                  delay={idx * 150}
                  className={isMasul ? "md:-translate-y-4" : ""}
                >
                  <article className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-ristek-void border-2 border-ristek-deep hover:border-ristek-gold shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between p-6 sm:p-8">
                    {/* Latar Artistik Mihrab & Monogram */}
                    <div className="absolute inset-0 bg-gradient-to-br from-ristek-deep via-ristek-void to-ristek-void opacity-95" />
                    <div className="absolute inset-x-8 top-10 bottom-24 mihrab-arch border border-ristek-gold/20 bg-ristek-teal/10 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-700">
                      <span className="font-mono text-7xl sm:text-8xl font-extrabold text-surface/10 select-none">
                        {getInitials(leader.name)}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent z-10" />

                    {/* Header Kartu */}
                    <div className="relative z-20 flex items-center justify-between">
                      <span
                        className={`text-[10px] font-mono font-extrabold uppercase tracking-wider px-3 py-1 rounded-xs ${
                          isMasul
                            ? "bg-ristek-gold text-ristek-void"
                            : "bg-ristek-teal text-surface"
                        }`}
                      >
                        0{idx + 1} • PUCUK PIMPINAN
                      </span>
                      <ShieldCheck className="w-5 h-5 text-ristek-gold/80" />
                    </div>

                    {/* Footer Nama & Jabatan */}
                    <div className="relative z-20 space-y-2 transform transition-transform duration-500 group-hover:-translate-y-1">
                      <p className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
                        {leader.role}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-surface leading-tight">
                        {leader.name}
                      </h3>
                      <div className="w-12 h-1 bg-ristek-gold group-hover:w-full transition-all duration-500" />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* KONEKTOR HIERARKI VERTIKAL */}
          <Reveal delay={200}>
            <div className="my-12 flex flex-col items-center justify-center">
              <div className="w-px h-14 bg-gradient-to-b from-ristek-deep via-ristek-teal to-ristek-gold" />
              <span className="px-4 py-1.5 rounded-full bg-surface-muted border border-divider text-[11px] font-mono font-bold uppercase tracking-widest text-ristek-deep">
                KESEKRETARIATAN & KEBENDAHARAAN
              </span>
              <div className="w-px h-10 bg-ristek-teal/50" />
            </div>
          </Reveal>

          {/* TIER 2: SEKUM 1 & 2, BENDUM 1 & 2 (2 Kartu Dual-Portrait) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
            {coreManagers.map((manager, idx) => {
              const people = manager.name.split("&").map((s) => s.trim());
              return (
                <Reveal key={manager.role} delay={idx * 180}>
                  <article className="group relative bg-surface-muted hover:bg-ristek-deep text-ink hover:text-surface border border-divider hover:border-ristek-gold rounded-xl p-7 sm:p-9 transition-all duration-500 shadow-md hover:shadow-2xl hover:-translate-y-1.5 overflow-hidden">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-ristek-teal group-hover:text-ristek-gold transition-colors">
                        {manager.role}
                      </span>
                      <Users className="w-5 h-5 text-ristek-teal group-hover:text-ristek-gold transition-colors" />
                    </div>

                    {/* Dua Personel di Dalam Satu Bidang */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {people.map((person, pIdx) => (
                        <div
                          key={person}
                          className="p-4 rounded-lg bg-surface group-hover:bg-ristek-void/80 border border-divider group-hover:border-ristek-teal/40 transition-colors duration-300 flex items-center gap-3.5"
                        >
                          <div className="w-11 h-11 rounded-full bg-ristek-deep text-ristek-gold font-mono font-extrabold text-sm flex items-center justify-center shrink-0">
                            {getInitials(person)}
                          </div>
                          <div>
                            <span className="block text-[10px] font-mono uppercase tracking-wider text-ristek-teal group-hover:text-ristek-gold">
                              {manager.role.includes("Sekretaris")
                                ? `Sekretaris ${pIdx + 1}`
                                : `Bendahara ${pIdx + 1}`}
                            </span>
                            <h4 className="text-base font-extrabold text-ink group-hover:text-surface leading-snug">
                              {person}
                            </h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          04. MESIN PENGGERAK: 8 DEPARTEMEN INTERAKTIF (BENTO & SPOTLIGHT)
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-3">
                  STRUKTUR BIDANG KERJA
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  8 Departemen Ristek.
                </h2>
              </div>
              <Link
                href="/program"
                className="group min-h-11 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-ink hover:text-ristek-teal border-b-2 border-ink hover:border-ristek-teal pb-2 transition-all duration-300"
              >
                <span>Lihat Seluruh Program Kerja</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>
          </Reveal>

          {/* Grid 8 Departemen */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEPARTMENTS.map((dept, idx) => {
              const deptCode =
                (dept as { code?: string }).code || `0${idx + 1} / DEPT`;
              const deptDesc =
                (dept as { description?: string }).description || dept.focus;
              const isSelected = selectedDeptIdx === idx;

              return (
                <Reveal key={dept.name} delay={idx * 80} className="h-full">
                  <div
                    onClick={() => setSelectedDeptIdx(idx)}
                    onMouseEnter={() => setSelectedDeptIdx(idx)}
                    className={`group relative h-full rounded-sm p-7 flex flex-col justify-between cursor-pointer border transition-all duration-500 overflow-hidden ${
                      isSelected
                        ? "bg-ristek-deep text-surface border-ristek-gold shadow-2xl -translate-y-1.5"
                        : "bg-surface text-ink border-divider hover:border-ristek-teal hover:shadow-xl"
                    }`}
                  >
                    {/* Nomor Besar Dekoratif */}
                    <span
                      className={`absolute -right-2 -top-3 text-6xl font-mono font-extrabold select-none pointer-events-none transition-colors ${
                        isSelected ? "text-surface/10" : "text-ink/5"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div className="relative z-10">
                      <span
                        className={`inline-block text-[10px] font-mono font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-xs mb-4 ${
                          isSelected
                            ? "bg-ristek-gold text-ristek-void"
                            : "bg-surface-muted text-ristek-teal"
                        }`}
                      >
                        {deptCode}
                      </span>

                      <h3
                        className={`text-xl font-extrabold leading-snug mb-3 ${
                          isSelected ? "text-surface" : "text-ink"
                        }`}
                      >
                        {dept.name}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isSelected ? "text-surface/85" : "text-ink-muted"
                        }`}
                      >
                        {deptDesc}
                      </p>
                    </div>

                    <div
                      className={`relative z-10 mt-6 pt-4 border-t flex items-center justify-between text-[11px] font-mono font-bold ${
                        isSelected
                          ? "border-ristek-teal/40 text-ristek-gold"
                          : "border-divider text-ristek-deep"
                      }`}
                    >
                      <span>FOKUS & PROGRAM</span>
                      <ArrowUpRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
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