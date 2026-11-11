import Link from "next/link";
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/ristek-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ristek-void text-surface border-t-4 border-ristek-gold relative overflow-hidden">
      {/* Efek Tekstur Sinematik */}
      <div className="film-grain absolute inset-0 pointer-events-none opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 border-b border-ristek-teal/30">
          
          {/* Bagian Kiri: Identitas Utama (6 Kolom) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="w-12 h-14 bg-ristek-gold text-ristek-void mihrab-arch flex items-center justify-center font-extrabold text-xl shadow-lg"
              >
                R
              </div>
              <div>
                <span className="block font-extrabold text-2xl tracking-tight text-surface">
                  {SITE_CONFIG.name}
                </span>
                <span className="block text-xs font-mono uppercase tracking-widest text-ristek-teal">
                  FAKULTAS TEKNIK UNNES
                </span>
              </div>
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl text-surface-muted leading-relaxed max-w-lg">
              “Mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan.”
            </h3>

            {/* Kontak & Lokasi */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 text-sm text-divider font-mono">
                <MapPin className="w-5 h-5 text-ristek-teal shrink-0" />
                <p>
                  Sekretariat Ristek FT<br />
                  {SITE_CONFIG.mosqueBase}<br />
                  Kampus Timur UNNES, Sekaran, Gunungpati
                </p>
              </div>
              <div className="flex items-center gap-3 text-sm text-divider font-mono">
                <Mail className="w-5 h-5 text-ristek-teal shrink-0" />
                <a href="mailto:ristekft@gmail.com" className="hover:text-ristek-gold transition-colors">
                  ristekft@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Bagian Kanan: Menu Cepat & Sosial Media (6 Kolom) */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Jelajahi */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-6">
                Jelajahi
              </h4>
              <ul className="space-y-3 text-sm text-surface/80">
                <li><Link href="/" className="hover:text-ristek-teal transition-colors">Beranda</Link></li>
                <li><Link href="/tentang" className="hover:text-ristek-teal transition-colors">Tentang Kami</Link></li>
                <li><Link href="/program" className="hover:text-ristek-teal transition-colors">Program & Agenda</Link></li>
                <li><Link href="/galeri" className="hover:text-ristek-teal transition-colors">Galeri & Arsip</Link></li>
              </ul>
            </div>

            {/* Aksi & Layanan */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-6">
                Layanan
              </h4>
              <ul className="space-y-3 text-sm text-surface/80">
                <li><Link href="/kontak" className="hover:text-ristek-teal transition-colors">Kontak Medpart</Link></li>
                <li><Link href="/donasi" className="hover:text-ristek-teal transition-colors">Donasi QRIS</Link></li>
                <li><Link href="/kontak" className="hover:text-ristek-teal transition-colors">Ristek Open Rental</Link></li>
              </ul>
            </div>

            {/* Sosial Media (Full lebar di mobile, 1 kolom di desktop) */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-6">
                Sosial Media
              </h4>
              <div className="flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-surface/80 hover:text-ristek-teal transition-colors group"
                >
                  <svg className="w-4 h-4 text-ristek-teal group-hover:text-ristek-gold transition-colors" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="https://youtube.com/@ristekftunnes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-surface/80 hover:text-ristek-teal transition-colors group"
                >
                  <svg className="w-4 h-4 text-ristek-teal group-hover:text-ristek-gold transition-colors" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                  <span>YouTube</span>
                  <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="https://tiktok.com/@ristekftunnes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-surface/80 hover:text-ristek-teal transition-colors group"
                >
                  <svg className="w-4 h-4 text-ristek-teal group-hover:text-ristek-gold transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                  <span>TikTok</span>
                  <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Baris Bawah: Copyright */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-divider">
          <p>© {currentYear} {SITE_CONFIG.name}. Hak Cipta Dilindungi.</p>
          <p className="text-ristek-teal/80 text-center md:text-right">
            Dikelola oleh Departemen Pelumat, Ekraf & Komdigi
          </p>
        </div>
      </div>
    </footer>
  );
}