import Link from "next/link";
import { ArrowUpRight, QrCode } from "lucide-react";
import { SITE_CONFIG } from "@/data/ristek-data";

export default function JoinCTA() {
  return (
    <section className="bg-ristek-deep text-surface border-y border-ristek-teal py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-ristek-gold border-b border-ristek-gold pb-1">
            06 / Ruang Tumbuh Bersama
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-surface leading-[1.1]">
            Temukan ruangmu untuk bertumbuh di Fakultas Teknik.
          </h2>
          <p className="text-base text-divider leading-relaxed max-w-2xl">
            Mari bergabung bersama keluarga besar Mahasiswa Muslim Fakultas Teknik UNNES. Ikuti proses Open Recruitment, hadir di lingkar kajian PECIS & Muslimah Academy, atau salurkan kebaikan melalui Ristek Peduli.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
          <a
            href={SITE_CONFIG.recruitmentFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 inline-flex items-center justify-between gap-3 bg-ristek-gold hover:bg-ristek-gold/90 text-ristek-deep font-extrabold text-sm uppercase tracking-wider px-6 py-3.5 rounded-sm transition-colors duration-200"
          >
            <span>Daftar Sekarang (Google Forms)</span>
            <ArrowUpRight aria-hidden="true" className="w-5 h-5 shrink-0" />
          </a>

          <Link
            href="/kontak"
            className="min-h-12 inline-flex items-center justify-between gap-3 bg-ristek-teal hover:bg-ristek-mint text-surface font-bold text-sm uppercase tracking-wider px-6 py-3.5 rounded-sm border border-ristek-gold/30 transition-colors duration-200"
          >
            <span>Ristek Peduli (QRIS) & Media Partner</span>
            <QrCode aria-hidden="true" className="w-5 h-5 text-ristek-gold shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}