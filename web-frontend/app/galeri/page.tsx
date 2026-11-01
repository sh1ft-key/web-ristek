import type { Metadata } from "next";
import ActivityJournal from "@/components/ActivityJournal";

export const metadata: Metadata = {
  title: "Galeri Dokumentasi",
  description: "Dokumentasi kegiatan PECIS, GERATIS, LPJ TP, dan LKBSO EXPO Ristek FT UNNES.",
};

export default function GaleriPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="border-b-2 border-ristek-deep pb-8 mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-ristek-teal">
          ARSIP VISUAL
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-ink mt-2">
          Jurnal Dokumentasi Ristek FT
        </h1>
      </header>
      <ActivityJournal />
    </main>
  );
}