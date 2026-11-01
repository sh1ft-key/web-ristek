import Link from "next/link";
import { ArrowUpRight, QrCode, Handshake, Package } from "lucide-react";
import { SITE_CONFIG } from "@/data/ristek-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ristek-void text-surface border-t-4 border-ristek-gold relative overflow-hidden">
      <div className="film-grain absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-ristek-teal/50">
          {/* Kolom 1: Identitas Kabinet Lentera Ukhuwah (5 Kolom) */}
          <div className="lg:col-span-5 py-14 lg:pr-10 lg:border-r border-ristek-teal/50 space-y-6">
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="w-10 h-12 bg-ristek-gold text-ristek-void mihrab-arch flex items-center justify-center font-extrabold text-lg"
              >
                R
              </div>
              <div>
                <span className="block font-extrabold text-xl tracking-tight text-surface">
                  {SITE_CONFIG.name}
                </span>
                <span className="block text-xs font-mono uppercase tracking-widest text-ristek-gold">
                  {SITE_CONFIG.cabinetName} • {SITE_CONFIG.hijriYear}
                </span>
              </div>
            </div>

            <p className="font-editorial text-lg text-surface-muted leading-relaxed">
              “Menyalakan lentera ilmu, iman, dan ukhuwah dari Masjid Baitul Al-Fikri untuk seluruh mahasiswa muslim Fakultas Teknik UNNES.”
            </p>

            <p className="text-xs font-mono text-divider">
              Basis Kegiatan: {SITE_CONFIG.mosqueBase}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-mono font-bold uppercase tracking-wider px-4 py-2.5 border border-ristek-gold/40 rounded-xs transition-colors duration-200"
              >
                <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-ristek-gold" />
              </a>
              <a
                href={SITE_CONFIG.recruitmentFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center gap-2 bg-ristek-gold hover:bg-ristek-gold/90 text-ristek-void text-xs font-mono font-extrabold uppercase tracking-wider px-4 py-2.5 rounded-xs transition-colors duration-200"
              >
                <span>Oprec Ristek 2026</span>
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Kolom 2: 8 Departemen & Program Asli (4 Kolom) */}
          <div className="lg:col-span-4 py-14 lg:px-10 border-t lg:border-t-0 lg:border-r border-ristek-teal/50 grid grid-cols-2 gap-8 text-sm">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-4">
                01 / Departemen
              </h2>
              <ul className="space-y-1 text-divider text-xs">
                <li>
                  <Link href="/pengurus" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    MIO & Kaderisasi
                  </Link>
                </li>
                <li>
                  <Link href="/pengurus" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    Syiar & Pembinaan
                  </Link>
                </li>
                <li>
                  <Link href="/pengurus" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    Kemuslimahan
                  </Link>
                </li>
                <li>
                  <Link href="/pengurus" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    Pelumat, Ekraf & Komdigi
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-4">
                02 / Agenda Utama
              </h2>
              <ul className="space-y-1 text-divider text-xs">
                <li>
                  <Link href="/program-kerja" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    PECIS, GERATIS & DIRTEK
                  </Link>
                </li>
                <li>
                  <Link href="/program-kerja" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    PKMIT 1–3 & SIMABA FT
                  </Link>
                </li>
                <li>
                  <Link href="/program-kerja" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    Muslimah Academy
                  </Link>
                </li>
                <li>
                  <Link href="/program-kerja" className="min-h-11 inline-flex items-center hover:text-ristek-gold">
                    Gebyar Ramadhan (GRT)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Kolom 3: Pintasan Ristek Peduli, Open Rental & Medpart (3 Kolom) */}
          <div className="lg:col-span-3 py-14 lg:pl-8 border-t lg:border-t-0 border-ristek-teal/50 flex flex-col justify-between space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
              03 / Layanan Umat & Ekraf
            </h2>

            <Link
              href="/kontak"
              className="block p-3.5 bg-ristek-deep/80 hover:bg-ristek-teal/80 border border-ristek-gold/30 rounded-xs transition-colors duration-200"
            >
              <div className="flex items-center justify-between text-ristek-gold mb-1">
                <span className="text-xs font-mono font-bold uppercase">
                  QRIS Peduli & RI-CYCLE
                </span>
                <QrCode aria-hidden="true" className="w-4 h-4" />
              </div>
              <p className="text-xs text-surface-muted leading-relaxed">
                Donasi Karhutla Indonesia (CP: Ilham) & barang layak pakai.
              </p>
            </Link>

            <Link
              href="/kontak"
              className="block p-3.5 bg-ristek-deep/80 hover:bg-ristek-teal/80 border border-ristek-teal rounded-xs transition-colors duration-200"
            >
              <div className="flex items-center justify-between text-ristek-gold mb-1">
                <span className="text-xs font-mono font-bold uppercase">
                  Ristek Open Rental
                </span>
                <Package aria-hidden="true" className="w-4 h-4" />
              </div>
              <p className="text-xs text-surface-muted leading-relaxed">
                Sewa proyektor, layar, sound portable, mic, kamera & HT.
              </p>
            </Link>

            <Link
              href="/kontak"
              className="block p-3.5 bg-ristek-deep/80 hover:bg-ristek-teal/80 border border-ristek-teal rounded-xs transition-colors duration-200"
            >
              <div className="flex items-center justify-between text-ristek-gold mb-1">
                <span className="text-xs font-mono font-bold uppercase">
                  Media Partner
                </span>
                <Handshake aria-hidden="true" className="w-4 h-4" />
              </div>
              <p className="text-xs text-surface-muted leading-relaxed">
                Sinergi publikasi event kampus, Munas MEF & volunteer.
              </p>
            </Link>
          </div>
        </div>

        {/* Baris Bawah: Tipografi Monumental & Copyright */}
        <div className="py-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-ristek-gold">
              {SITE_CONFIG.cabinetName} • {SITE_CONFIG.anniversary}
            </p>
            <p className="text-3xl sm:text-5xl font-extrabold tracking-tighter text-surface/90 mt-1">
              RISTEK FT UNNES.
            </p>
          </div>
          <div className="text-xs font-mono text-divider space-y-1 md:text-right">
            <p>© {currentYear} {SITE_CONFIG.name}. Masjid Baitul Al-Fikri FT UNNES, Semarang.</p>
            <p className="text-ristek-gold">
              Ruang Tumbuh — Ilmu, Iman, Ukhuwah.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}