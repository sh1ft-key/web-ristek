"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import type { PageContent } from "@/lib/page-content";
import type { SocialLink } from "@/data/ristek-data";

const EXPLORE_LINKS = [
  { href: "/", key: "footer_home_link", fallback: "Beranda" },
  { href: "/tentang", key: "footer_about_link", fallback: "Tentang Kami" },
  { href: "/program", key: "footer_program_link", fallback: "Program & Agenda" },
  { href: "/galeri", key: "footer_gallery_link", fallback: "Galeri & Arsip" },
];

const SERVICE_LINKS = [
  { href: "/kontak", key: "footer_contact_link", fallback: "Kontak Medpart" },
  { href: "/donasi", key: "footer_donation_link", fallback: "Donasi QRIS" },
];

export default function Footer({
  content,
  siteConfig,
  socialLinks,
  logoUrl,
}: {
  content: PageContent;
  siteConfig: Record<string, string>;
  socialLinks: SocialLink[];
  logoUrl?: string;
}) {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || pathname.startsWith("/login")) {
    return null;
  }

  return (
    <footer className="bg-ristek-void text-surface border-t-4 border-ristek-gold relative overflow-hidden">
      {/* Efek Tekstur Sinematik */}
      <div className="film-grain absolute inset-0 pointer-events-none opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 border-b border-ristek-teal/30">
          
          {/* Bagian Kiri: Identitas Utama (6 Kolom) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-4">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={siteConfig.name || content.site_name || "Ristek FT UNNES"}
                  className="h-14 w-auto max-w-[190px] object-contain"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="w-12 h-14 bg-ristek-gold text-ristek-void mihrab-arch flex items-center justify-center font-extrabold text-xl shadow-lg"
                >
                  R
                </div>
              )}
              <div>
                <span className="block font-extrabold text-2xl tracking-tight text-surface">
                  {siteConfig.name || content.site_name || "Ristek FT UNNES"}
                </span>
                <span className="block text-xs font-mono uppercase tracking-widest text-ristek-teal">
                  {siteConfig.faculty || content.faculty || "FAKULTAS TEKNIK UNNES"}
                </span>
              </div>
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl text-surface-muted leading-relaxed max-w-lg">
              {content.tagline || "“Mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan.”"}
            </h3>

            {/* Kontak & Lokasi */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 text-sm text-divider font-mono">
                <MapPin className="w-5 h-5 text-ristek-teal shrink-0" />
                <p>
                  {content.footer_office_label || "Sekretariat Ristek FT"}<br />
                  {siteConfig.mosqueBase || content.mosque_base || "Masjid Salman Al-Farisi FT UNNES, Kampus Sekaran"}<br />
                  {content.footer_campus_address || "Kampus Timur UNNES, Sekaran, Gunungpati"}
                </p>
              </div>
              <div className="flex items-center gap-3 text-sm text-divider font-mono">
                <Mail className="w-5 h-5 text-ristek-teal shrink-0" />
                <a href={`mailto:${siteConfig.email || content.email || "ristekft@gmail.com"}`} className="hover:text-ristek-gold transition-colors">
                  {siteConfig.email || content.email || "ristekft@gmail.com"}
                </a>
              </div>
            </div>
          </div>

          {/* Bagian Kanan: Menu Cepat & Sosial Media (6 Kolom) */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Jelajahi */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-6">
                {content.footer_explore_title || "Jelajahi"}
              </h4>
              <ul className="space-y-3 text-sm text-surface/80">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-ristek-teal transition-colors"
                    >
                      {content[link.key] || link.fallback}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Aksi & Layanan */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-6">
                {content.footer_services_title || "Layanan"}
              </h4>
              <ul className="space-y-3 text-sm text-surface/80">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-ristek-teal transition-colors"
                    >
                      {content[link.key] || link.fallback}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sosial Media (Full lebar di mobile, 1 kolom di desktop) */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-6">
                {content.footer_social_title || "Sosial Media"}
              </h4>
              <div className="flex flex-col gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-surface/80 hover:text-ristek-teal transition-colors group"
                  >
                    <SocialIcon
                      name={social.icon ?? "link"}
                      className="w-4 h-4 text-ristek-teal group-hover:text-ristek-gold transition-colors"
                    />
                    <span>{social.footerLabel ?? social.label}</span>
                    <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Baris Bawah: Copyright */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-divider">
          <p>
            © {currentYear} {siteConfig.name || content.site_name || "Ristek FT UNNES"}.{" "}
            {content.footer_copyright || "Hak Cipta Dilindungi."}
          </p>
          <p className="text-ristek-teal/80 text-center md:text-right">
            {content.footer_managed_by || "Dikelola oleh Departemen Pelumat, Ekraf & Komdigi"}
          </p>
        </div>
      </div>
    </footer>
  );
}