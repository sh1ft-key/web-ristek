"use client";

import { useState } from "react";

type AgendaItem = {
  id: number;
  title: string;
  subtitle: string;
  category: "Kajian" | "Akademik" | "Sosial";
  date: string;
  time: string;
  location: string;
  badge: string;
  speaker?: string;
};

const AGENDA_DATA: AgendaItem[] = [
  {
    id: 1,
    title: "PECIS (Pembuka Cakrawala Islam)",
    subtitle: 'Tema: "Lemah Iman — Menghadapi Turunnya Iman & Menumbuhkan Semangat Ibadah"',
    category: "Kajian",
    date: "Kamis, 22 Oktober 2026",
    time: "15.45 WIB - Selesai",
    location: "Masjid Baitul Al-Alim FT UNNES",
    badge: "Terbuka Untuk Umum",
    speaker: "Ustadz Zaenal Muttaqin",
  },
  {
    id: 2,
    title: "MUSLIMAH ACADEMY",
    subtitle: "Ruang belajar dan diskusi kemuslimahan mahasiswi Fakultas Teknik UNNES.",
    category: "Kajian",
    date: "Jumat, 16 Oktober 2026",
    time: "19.30 - 21.30 WIB",
    location: "Online via Zoom Meeting",
    badge: "Khusus Muslimah",
  },
  {
    id: 3,
    title: "MECCA RISTEK 2026",
    subtitle: "Mentoring & Upgrading skill dakwah serta kepemimpinan fungsionaris Ristek.",
    category: "Akademik",
    date: "Sabtu - Minggu, 28-29 September 2026",
    time: "07.30 WIB - Selesai",
    location: "Fakultas Teknik UNNES",
    badge: "Internal & Kaderisasi",
  },
  {
    id: 4,
    title: "Open Volunteer: Penanaman Mangrove",
    subtitle: "Kolaborasi Teknik Mengabdi dalam aksi pelestarian pesisir Semarang.",
    category: "Sosial",
    date: "Sabtu, 31 Oktober 2026",
    time: "06.30 WIB - Selesai",
    location: "Pantai Mangunharjo, Semarang",
    badge: "Open Volunteer",
  },
];

export default function AgendaSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const categories = ["Semua", "Kajian", "Akademik", "Sosial"];

  const filteredAgenda =
    selectedCategory === "Semua"
      ? AGENDA_DATA
      : AGENDA_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section id="agenda" className="py-20 bg-ristek-grid-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header ala Kalender "October Edition" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-3 py-1 rounded bg-ristek-primary text-ristek-gold font-serif italic text-sm mb-2">
              Ristek Reminder
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ristek-dark tracking-tight">
              Agenda & Kegiatan{" "}
              <span className="underline decoration-ristek-gold decoration-4 underline-offset-4">
                Terdekat
              </span>
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-ristek-primary text-ristek-gold shadow-md"
                    : "bg-white text-slate-600 hover:bg-ristek-mint border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Kartu Agenda */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAgenda.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl border-2 border-ristek-primary/15 hover:border-ristek-primary p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-ristek-mint text-ristek-primary">
                    {item.category}
                  </span>
                  <span className="px-3 py-1 rounded-md text-xs font-bold bg-ristek-gold/25 text-amber-900">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-ristek-dark group-hover:text-ristek-tosca transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.subtitle}</p>

                {item.speaker && (
                  <p className="mt-3 text-xs font-semibold text-ristek-primary bg-ristek-mint/60 inline-block px-3 py-1 rounded">
                    🎙️ Pemateri: {item.speaker}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-2 font-medium">
                  <span className="text-ristek-primary">📅</span>
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span className="text-ristek-primary">⏰</span>
                  <span>{item.time}</span>
                </div>
                <div className="sm:col-span-2 flex items-center gap-2 font-medium text-ristek-dark">
                  <span className="text-ristek-primary">📍</span>
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}