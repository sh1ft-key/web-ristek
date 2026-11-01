import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/ristek-data";
import JoinCTA from "@/components/JoinCTA";

export const metadata: Metadata = {
  title: "Tentang Organisasi & LPJ TP",
  description: "Profil, filosofi Ruang Tumbuh, Video Profile, dan budaya transparansi LPJ Tengah Periode Ristek FT UNNES.",
};

export default function TentangPage() {
  return (
    <main>
      <section className="bg-ristek-deep text-surface py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-ristek-gold">
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-ristek-gold">
            PROFIL ORGANISASI
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-2">
            Mengenal {SITE_CONFIG.name}
          </h1>
          <p className="text-base text-divider max-w-2xl mt-4">
            Lembaga Kerohanian Islam di lingkungan Fakultas Teknik Universitas Negeri Semarang yang menjadi wadah pembinaan, syiar, dan pelayanan mahasiswa muslim.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl font-extrabold text-ink">
            Filosofi “Ruang Tumbuh” di Fakultas Teknik
          </h2>
          <p className="font-editorial text-lg text-ink leading-relaxed">
            Ristek FT UNNES hadir untuk memastikan setiap mahasiswa muslim di Fakultas Teknik memiliki ekosistem yang mendukung pertumbuhan spiritual sekaligus kapasitas intelektual.
          </p>
          <p className="text-base text-ink-muted leading-relaxed">
            Melalui program kajian seperti PECIS dan Muslimah Academy, aksi nyata Ristek Peduli, hingga penyambutan keluarga baru SIMABA FT, organisasi ini dikelola secara kolaboratif dan dievaluasi secara berkala melalui Sidang Laporan Pertanggungjawaban Tengah Periode (LPJ TP).
          </p>

          <div className="p-6 bg-surface-muted border-l-4 border-ristek-deep space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-ristek-teal">
              Catatan Data Dokumen Resmi
            </span>
            <p className="text-sm text-ink-muted leading-relaxed">
              [Placeholder Terstruktur]: Silakan masukkan teks rumusan Visi, Misi kabinet berjalan, serta sejarah pendirian berdasarkan dokumen AD/ART atau berkas LPJ TP Ristek FT UNNES.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-ristek-deep text-surface p-8 mihrab-arch border-2 border-ristek-gold">
            <span className="text-xs font-mono uppercase text-ristek-gold">
              Multimedia Resmi
            </span>
            <h3 className="text-xl font-bold mt-2">Video Profile Ristek FT</h3>
            <p className="text-sm text-divider mt-2 leading-relaxed">
              Tonton pengenalan suasana kegiatan dan struktur pergerakan kami melalui unggahan Video Profile di kanal resmi Instagram {SITE_CONFIG.instagramHandle}.
            </p>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 min-h-11 inline-flex items-center bg-ristek-gold hover:bg-ristek-gold/90 text-ristek-deep text-xs font-extrabold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-colors duration-200"
            >
              Tonton di Instagram
            </a>
          </div>
        </div>
      </section>

      <JoinCTA />
    </main>
  );
}