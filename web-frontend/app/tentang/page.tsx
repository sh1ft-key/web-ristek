"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Users,
  Image as ImageIcon,
} from "lucide-react";
import {
  SITE_CONFIG,
  LEADERSHIP_CORE,
  DEPARTMENTS,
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
// DATA MISI KABINET & HELPER
// ============================================================================
const CABINET_MISSIONS = [
  "Menyelenggarakan kaderisasi berjenjang dan berkelanjutan yang mencetak pemimpin muslim berintegritas di Fakultas Teknik.",
  "Menghadirkan syiar Islam kampus yang inklusif, kreatif, dan relevan melalui kajian rutin serta media digital.",
  "Mengoptimalkan pembinaan ruhiyah dan pemberdayaan kemuslimahan yang suportif bagi mahasiswi teknik.",
  "Memperluas dampak sosial lewat aksi kemanusiaan responsif serta penguatan kemandirian finansial berbasis ekonomi kreatif.",
];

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

// Komponen Kartu Potret BPH (Dipakai seragam oleh Ketua, Wakil, Korwat, Sekum, Bendum)
interface PortraitCardProps {
  role: string;
  name: string;
  isPrimary?: boolean;
}

function LeaderPortraitCard({
  role,
  name,
  isPrimary = false,
}: PortraitCardProps) {
  const people = name.split("&").map((s) => s.trim());

  return (
    <article
      className={`group relative aspect-[4/5] rounded-2xl overflow-hidden bg-ristek-void border-2 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between p-6 sm:p-8 shadow-2xl ${
        isPrimary
          ? "border-ristek-gold ring-4 ring-ristek-gold/15"
          : "border-ristek-deep hover:border-ristek-gold"
      }`}
    >
      {/* Latar Gradasi & Bingkai Mihrab */}
      <div className="absolute inset-0 bg-gradient-to-br from-ristek-deep via-ristek-void to-ristek-void opacity-95" />
      <div className="absolute inset-x-7 top-12 bottom-28 mihrab-arch border border-ristek-gold/25 bg-ristek-teal/10 flex flex-col items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-700">
        <ImageIcon className="w-12 h-12 text-surface/15 mb-2" />
        <span className="font-mono text-6xl sm:text-7xl font-extrabold text-surface/10 select-none tracking-tighter">
          {people.map((p) => getInitials(p)).join(" • ")}
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/45 to-transparent z-10" />

      {/* Header Kartu */}
      <div className="relative z-20 flex items-center justify-between">
        <span
          className={`text-[10px] font-mono font-extrabold uppercase tracking-wider px-3 py-1 rounded-xs ${
            isPrimary
              ? "bg-ristek-gold text-ristek-void"
              : "bg-ristek-teal text-surface"
          }`}
        >
        </span>
        <ShieldCheck className="w-5 h-5 text-ristek-gold/80" />
      </div>

      {/* Footer Nama & Jabatan */}
      <div className="relative z-20 space-y-2 transform transition-transform duration-500 group-hover:-translate-y-1">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
          {role}
        </p>

        {people.length > 1 ? (
          <div className="space-y-1 pt-0.5">
            {people.map((person, idx) => (
              <h3
                key={person}
                className="text-xl sm:text-2xl font-extrabold text-surface leading-snug flex items-center gap-2"
              >
                <span className="text-[11px] font-mono text-ristek-gold/80">
                  0{idx + 1}.
                </span>
                <span>{person}</span>
              </h3>
            ))}
          </div>
        ) : (
          <h3 className="text-2xl sm:text-3xl font-extrabold text-surface leading-tight">
            {name}
          </h3>
        )}

        <div className="w-12 h-1 bg-ristek-gold group-hover:w-full transition-all duration-500 pt-0.5" />
      </div>
    </article>
  );
}

// Komponen Slider Foto Staff di dalam Dropdown Departemen
function DepartmentStaffSlider({
  deptName,
  staffList,
}: {
  deptName: string;
  staffList: { name: string; role: string }[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = dir === "left" ? -300 : 300;
    sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
            Pengurus & Staff {deptName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => slide("left")}
            aria-label="Geser foto ke kiri"
            className="w-9 h-9 rounded-full border border-ristek-gold/40 bg-ristek-void/60 text-surface hover:bg-ristek-gold hover:text-ristek-void flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => slide("right")}
            aria-label="Geser foto ke kanan"
            className="w-9 h-9 rounded-full border border-ristek-gold/40 bg-ristek-void/60 text-surface hover:bg-ristek-gold hover:text-ristek-void flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Track Horizontal Slide */}
      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {staffList.map((member, i) => (
          <div
            key={i}
            className="snap-start shrink-0 w-48 sm:w-56 aspect-[4/5] rounded-xl bg-ristek-void border border-ristek-teal/40 hover:border-ristek-gold overflow-hidden relative group/staff flex flex-col justify-end p-4 transition-all duration-300"
          >
            {/* Placeholder Foto Staff */}
            <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/30 to-ristek-deep/50 z-10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-surface/20 group-hover/staff:scale-105 transition-transform duration-500">
              <ImageIcon className="w-10 h-10 mb-1" />
              <span className="text-[10px] font-mono uppercase tracking-widest">
                FOTO STAFF 0{i + 1}
              </span>
            </div>

            <div className="relative z-20">
              <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-ristek-gold mb-0.5">
                {member.role}
              </span>
              <h4 className="text-sm sm:text-base font-extrabold text-surface leading-snug">
                {member.name}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TentangPage() {
  // Default buka departemen pertama agar pengunjung tahu bisa diklik
  const [openDeptIdx, setOpenDeptIdx] = useState<number | null>(0);

  // Ambil data pimpinan
  const masul = LEADERSHIP_CORE[0] || {
    role: "Mas'ul (Ketua Umum)",
    name: "Rasyad Fatih Rabbani",
  };
  const wamasul = LEADERSHIP_CORE[1] || {
    role: "Wamas'ul (Wakil Ketua)",
    name: "Kemaludin Yoga Pratama",
  };
  const korwat = LEADERSHIP_CORE[2] || {
    role: "Koordinator Akhwat (Korwat)",
    name: "Aisyah Nadhifah",
  };
  const sekum = LEADERSHIP_CORE[3] || {
    role: "Sekretaris Umum 1 & 2",
    name: "Risna Melani & Diah Ayu Ningtyas",
  };
  const bendum = LEADERSHIP_CORE[4] || {
    role: "Bendahara Umum 1 & 2",
    name: "Lulu Fauziah & Asma Nur Azizah",
  };

  const toggleDept = (idx: number) => {
    setOpenDeptIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="overflow-x-hidden">
      {/* =================================================================
          01. HERO: PENGENALAN & SEJARAH RISTEK FT UNNES (TANPA 3 PILAR)
          ================================================================= */}
      <section className="relative bg-ristek-void text-surface pt-12 pb-24 lg:pt-24 lg:pb-32 px-4 sm:px-6 lg:px-8 border-b border-ristek-teal/30 overflow-hidden">
        <div className="film-grain absolute inset-0 pointer-events-none opacity-60" />
        
        <div className="relative z-10 max-w-5xl mx-auto">
          <Reveal delay={120}>
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-surface leading-[1.05] mb-10">
              Lebih dari sekadar organisasi.{" "}
              <span className="text-ristek-gold font-editorial italic font-normal">
                Rumah pergerakan
              </span>{" "}
              mahasiswa muslim Teknik.
            </h1>
          </Reveal>

          {/* Narasi Pengenalan & Sejarah */}
          <Reveal delay={250}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pt-8 border-t border-ristek-teal/40 text-base sm:text-lg text-surface/80 leading-relaxed">
              <p>
                <strong className="text-surface font-bold">
                  Rohani Islam Teknik (Ristek) FT UNNES
                </strong>{" "}
                lahir dari kesadaran mahasiswa muslim Fakultas Teknik akan pentingnya ruang penjagaan iman dan intelektualitas di tengah padatnya aktivitas laboratorium, bengkel, dan perkuliahan keteknikan.
              </p>
              <p>
                Berbasis kegiatan di{" "}
                <strong className="text-ristek-gold font-bold">
                  {SITE_CONFIG.mosqueBase}
                </strong>
                , Ristek FT terus beregenerasi dari masa ke masa menjadi pusat pembinaan karakter, lingkar kajian keislaman, pemberdayaan kemuslimahan, hingga gerakan sosial kemanusiaan di lingkungan kampus.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================
          02. VISI & MISI KABINET (VERTIKAL: VISI DI ATAS, MISI DI BAWAH)
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Header Kabinet */}
          <Reveal className="text-center space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block">
              {SITE_CONFIG.hijriYear}
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              {SITE_CONFIG.cabinetName || "Kabinet Lentera Ukhuwah"}
            </h2>
          </Reveal>

          {/* BLOK ATAS: VISI KABINET */}
          <Reveal delay={120}>
            <div className="bg-ristek-deep text-surface p-8 sm:p-12 rounded-xl shadow-xl text-center space-y-5 relative overflow-hidden">
              <span className="inline-block bg-ristek-gold text-ristek-void text-xs font-mono font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-xs">
                VISI
              </span>
              <p className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-surface leading-snug max-w-3xl mx-auto">
                “Menjadi wadah pergerakan mahasiswa muslim Fakultas Teknik UNNES yang mengakar pada keilmuan, kokoh dalam keimanan, dan terdepan menebar kebermanfaatan.”
              </p>
            </div>
          </Reveal>

          {/* BLOK BAWAH: MISI KABINET */}
          <div className="space-y-6">
            <Reveal delay={200}>
              <div className="flex items-center justify-between border-b-2 border-ink pb-4">
                <h3 className="text-sm font-mono font-extrabold uppercase tracking-widest text-ink">
                  MISI
                </h3>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4">
              {CABINET_MISSIONS.map((misi, idx) => (
                <Reveal key={idx} delay={240 + idx * 90}>
                  <div className="group bg-surface border border-divider hover:border-ristek-teal p-6 rounded-lg flex items-start gap-5 transition-all duration-300 shadow-xs hover:shadow-md">
                    <span className="font-mono text-xl font-extrabold bg-ristek-deep text-ristek-gold px-3 py-1.5 rounded-xs shrink-0 group-hover:bg-ristek-gold group-hover:text-ristek-void transition-colors">
                      0{idx + 1}
                    </span>
                    <p className="text-base sm:text-lg text-ink font-medium leading-relaxed">
                      {misi}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          03. STRUKTUR PENGURUS INTI (PODIUM KETUA TENGAH ATAS + SEKUM/BENDUM)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              Struktur Pengurus
            </h2>
          </Reveal>

          {/* BARIS 1: PODIUM 3 KARTU (Kiri: Wamas'ul | Tengah & Paling Atas: Mas'ul | Kanan: Korwat) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {/* Kiri: Wamas'ul (Turun sedikit di desktop agar Ketua paling atas) */}
            <Reveal
              delay={150}
              className="order-2 md:order-1 md:mt-14"
            >
              <LeaderPortraitCard
                role={wamasul.role}
                name={wamasul.name}
              />
            </Reveal>

            {/* Tengah & Paling Atas: Mas'ul (Ketua Umum) */}
            <Reveal
              delay={0}
              className="order-1 md:order-2 md:mt-0"
            >
              <LeaderPortraitCard
                role={masul.role}
                name={masul.name}
                isPrimary
              />
            </Reveal>

            {/* Kanan: Korwat (Turun sejajar dengan Wamas'ul di desktop) */}
            <Reveal
              delay={250}
              className="order-3 md:order-3 md:mt-14"
            >
              <LeaderPortraitCard
                role={korwat.role}
                name={korwat.name}
              />
            </Reveal>
          </div>

          {/* KONEKTOR HIERARKI VERTIKAL */}
          <Reveal delay={200}>
            <div className="my-14 flex flex-col items-center justify-center">
            </div>
          </Reveal>

          {/* BARIS 2: SPOTLIGHT KARTU YANG SAMA DIBAGI 2 KANAN-KIRI (Sekum & Bendum) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
            <Reveal delay={150}>
              <LeaderPortraitCard
                role={sekum.role}
                name={sekum.name}
              />
            </Reveal>

            <Reveal delay={300}>
              <LeaderPortraitCard
                role={bendum.role}
                name={bendum.name}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          04. 8 DEPARTEMEN (ACCORDION DROPDOWN + SLIDER FOTO STAFF)
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div className="w-full text-center">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  Departemen Ristek FT UNNES
                </h2>
              </div>
            </div>
          </Reveal>

          {/* Daftar Accordion 8 Departemen */}
          <div className="space-y-4">
            {DEPARTMENTS.map((dept, idx) => {
              const isOpen = openDeptIdx === idx;
              const deptCode =
                (dept as { code?: string }).code || `0${idx + 1} / DEPT`;
              const deptDesc =
                (dept as { description?: string }).description || dept.focus;

              // Data staff departemen (Bisa diisi dari ristek-data.ts jika nanti ditambahkan properti staff)
              const customStaff = (
                dept as { staff?: { name: string; role: string }[] }
              ).staff;
              const staffMembers = customStaff || [
                { role: "Kepala Departemen", name: `Kadep ${dept.name}` },
                { role: "Sekretaris Dept.", name: `Sekdep ${dept.name}` },
                { role: "Staff Ahli", name: "Anggota Staff 01" },
                { role: "Staff Ahli", name: "Anggota Staff 02" },
                { role: "Staff Muda", name: "Anggota Staff 03" },
                { role: "Staff Muda", name: "Anggota Staff 04" },
              ];

              return (
                <Reveal key={dept.name} delay={idx * 60}>
                  <div
                    className={`rounded-xl border transition-all duration-500 overflow-hidden ${
                      isOpen
                        ? "bg-ristek-deep text-surface border-ristek-gold shadow-2xl"
                        : "bg-surface text-ink border-divider hover:border-ristek-teal"
                    }`}
                  >
                    {/* Baris Header Departemen (Tombol Klik) */}
                    <button
                      type="button"
                      onClick={() => toggleDept(idx)}
                      aria-expanded={isOpen}
                      className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                        <span
                          className={`inline-flex items-center justify-center px-3 py-1 rounded-xs text-xs font-mono font-extrabold uppercase tracking-wider w-fit ${
                            isOpen
                              ? "bg-ristek-gold text-ristek-void"
                              : "bg-ristek-deep text-ristek-gold"
                          }`}
                        >
                          {deptCode}
                        </span>
                        <div>
                          <h3
                            className={`text-xl sm:text-2xl font-extrabold leading-snug ${
                              isOpen ? "text-surface" : "text-ink"
                            }`}
                          >
                            {dept.name}
                          </h3>
                          {!isOpen && (
                            <p className="text-xs sm:text-sm text-ink-muted line-clamp-1 mt-1">
                              {deptDesc}
                            </p>
                          )}
                        </div>
                      </div>

                      <div
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-ristek-gold text-ristek-void border-ristek-gold rotate-180"
                            : "border-divider text-ink"
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </button>

                    {/* Panel Dropdown Detail & Slider Foto Staff */}
                    <div
                      className={`grid transition-all duration-500 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-ristek-teal/30 space-y-8">
                          {/* Penjelasan Detail Departemen */}
                          <div className="max-w-3xl space-y-2">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-ristek-gold">
                              Tugas
                            </span>
                            <p className="text-sm sm:text-base text-surface/90 leading-relaxed">
                              {deptDesc}
                            </p>
                          </div>

                          {/* Slider Geser Foto Staff Departemen */}
                          <DepartmentStaffSlider
                            deptName={dept.name}
                            staffList={staffMembers}
                          />
                        </div>
                      </div>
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