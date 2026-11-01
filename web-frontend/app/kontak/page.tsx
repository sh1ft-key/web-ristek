import type { Metadata } from "next";
import { QrCode, Handshake, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/ristek-data";

export const metadata: Metadata = {
  title: "Ristek Peduli (QRIS), Media Partner & Kontak",
  description: "Layanan donasi QRIS Ristek Peduli, pengajuan Media Partner, dan pendaftaran anggota Ristek FT UNNES.",
};

export default function KontakPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <header className="border-b-2 border-ristek-deep pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-ristek-teal">
          LAYANAN & KOLABORASI
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-ink mt-2">
          Ristek Peduli, Media Partner & Pendaftaran
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Ristek Peduli QRIS (6 Kolom) */}
        <section className="lg:col-span-6 bg-ristek-deep text-surface p-8 sm:p-10 border-t-8 border-ristek-gold flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-ristek-gold text-ristek-deep text-xs font-extrabold uppercase px-3 py-1 rounded-sm">
              <QrCode aria-hidden="true" className="w-4 h-4" />
              <span>Ristek Peduli</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Kanal Donasi & Infaq Resmi (QRIS)
            </h2>
            <p className="text-base text-divider leading-relaxed">
              Dukung aksi sosial, Open Donasi kepedulian bencana, dan gerakan kebaikan Ristek FT UNNES dengan memindai kode QRIS resmi di bawah ini.
            </p>
          </div>

          <div className="bg-surface text-ink p-6 rounded-sm text-center space-y-3 border-2 border-ristek-gold">
            <div className="aspect-square max-w-[240px] mx-auto border-2 border-dashed border-ristek-deep flex flex-col items-center justify-center p-4 bg-surface-muted">
              <QrCode aria-hidden="true" className="w-12 h-12 text-ristek-deep mb-2" />
              <p className="text-xs font-mono font-bold text-ristek-deep">
                [Tempat Gambar QRIS Ristek Peduli]
              </p>
              <p className="text-xs text-ink-muted mt-1">
                Masukkan gambar barcode QRIS dari poster Ristek Peduli ke <code className="font-bold">/public/images/qris-ristek.png</code>
              </p>
            </div>
          </div>
        </section>

        {/* Media Partner & Open Recruitment (6 Kolom) */}
        <div className="lg:col-span-6 space-y-8">
          <section className="bg-surface border border-divider p-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-ristek-deep text-ristek-gold text-xs font-bold uppercase px-3 py-1 rounded-sm">
              <Handshake aria-hidden="true" className="w-4 h-4" />
              <span>Media Partner</span>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">
              Pengajuan Media Partner & Kolaborasi
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Ristek FT UNNES melayani publikasi Media Partner untuk kegiatan mahasiswa, seminar, Open Donasi, maupun Open Volunteer (seperti Penanaman Mangrove dan agenda nasional).
            </p>
            <a
              href={SITE_CONFIG.mediaPartnerContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm transition-colors duration-200"
            >
              <span>Hubungi via DM {SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-ristek-gold" />
            </a>
          </section>

          <section className="bg-surface-muted border-l-4 border-ristek-deep p-8 space-y-4">
            <span className="text-xs font-mono font-bold uppercase text-ristek-teal">
              PENDAFTARAN ANGGOTA
            </span>
            <h2 className="text-2xl font-extrabold text-ink">
              Formulir Open Recruitment Ristek FT
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Pendaftaran fungsionaris dan anggota baru terintegrasi langsung dengan Google Forms resmi organisasi.
            </p>
            <a
              href={SITE_CONFIG.recruitmentFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-2 bg-ristek-gold hover:bg-ristek-gold/90 text-ristek-deep text-xs font-extrabold uppercase tracking-wider px-5 py-3 rounded-sm transition-colors duration-200"
            >
              <span>Buka Google Forms Pendaftaran</span>
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}