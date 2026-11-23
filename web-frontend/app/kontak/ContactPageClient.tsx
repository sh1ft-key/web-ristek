"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import {
  Mail,
  ArrowUpRight,
  Navigation,
  Users,
  Camera,
  Briefcase,
} from "lucide-react";
import type { PageContent } from "@/lib/page-content";
import JoinCTA from "@/components/JoinCTA";
import SocialIcon from "@/components/SocialIcon";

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

type ContactService = {
  id: string;
  title: string;
  department: string;
  description: string;
  icon: string;
  url: string;
};

type SocialLink = {
  id: string;
  label: string;
  footerLabel?: string;
  url: string;
  icon: "instagram" | "youtube" | "tiktok" | "link";
  variant?: "instagram" | "youtube";
  description?: string;
};

export default function KontakPage({
  content,
  siteConfig,
  socialLinks,
  contactServices,
}: {
  content: PageContent;
  siteConfig: Record<string, string>;
  socialLinks: SocialLink[];
  contactServices: ContactService[];
}) {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMouseTilt({ x, y });
  };

  return (
    <main>
      {/* =================================================================
          01. HERO & LOKASI (DARK CINEMATIC)
          ================================================================= */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
        className="relative bg-ristek-void text-surface pt-20 pb-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-ristek-teal/30 overflow-hidden"
      >
        <div
          className="absolute -top-28 -left-28 w-[460px] h-[460px] rounded-full bg-ristek-teal/15 blur-3xl pointer-events-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mouseTilt.x * -14}px, ${mouseTilt.y * -14}px, 0)`,
          }}
        />
        <div className="film-grain absolute inset-0 pointer-events-none opacity-60" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <Reveal delay={120}>
                <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-surface leading-[1.04]">
                  {content.hero_title || "MARI BERKOLABORASI & BERSINERGI."}
                </h1>
              </Reveal>

              <Reveal delay={240}>
                <p className="text-base sm:text-xl text-surface/80 leading-relaxed max-w-2xl font-editorial">
                  {content.hero_desc || "Kami selalu terbuka untuk inisiatif baru, kerja sama media partner, hingga penyewaan alat kreatif. Temukan saluran komunikasi yang tepat atau kunjungi pusat kegiatan kami."}
                </p>
              </Reveal>
            </div>

            {/* Kolom Kanan: Kartu Alamat & Embed Maps */}
            <Reveal direction="right" delay={300} className="lg:col-span-5">
              <div className="bg-ristek-deep/60 backdrop-blur-md border border-ristek-gold/30 rounded-2xl p-2 sm:p-2.5 hover:border-ristek-gold transition-colors duration-500 group flex flex-col shadow-2xl">
                
                {/* Frame Google Maps Preview (Titik Akurat & Zoom Lebih Dekat) */}
                <div className="relative w-full h-48 sm:h-64 rounded-xl overflow-hidden mb-5 border border-ristek-void/50 bg-ristek-void touch-auto">
                  <iframe
                    src={siteConfig.mapsEmbedUrl || ""}
                    className="w-full h-full lg:grayscale lg:opacity-80 lg:group-hover:grayscale-0 lg:group-hover:opacity-100 transition-all duration-700 ease-out"
                    loading="lazy"
                    title={content.location_map_title || "Peta Lokasi Basecamp Ristek FT UNNES"}
                    style={{ border: 0 }}
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {/* Efek Inner Ring agar tepian map menyatu halus */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-surface/10 rounded-xl" />
                </div>
                
                {/* Teks & Tombol */}
                <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-2">
                    {content.location_label || "PUSAT KEGIATAN & SEKRETARIAT"}
                  </span>
                  <h3 className="text-xl font-extrabold text-surface leading-snug mb-2">
                    {siteConfig.mosqueBase || "Masjid Salman Al-Farisi FT UNNES"}
                  </h3>
                  <a
                    href={siteConfig.mapsUrl || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-3 bg-surface hover:bg-ristek-gold text-ink hover:text-ristek-void font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs transition-colors duration-300"
                  >
                    <span className="flex items-center gap-10">
                      <Navigation className="w-4 h-4" />
                      {content.location_map_button || "Google Maps"}
                    </span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* =================================================================
          02. LAYANAN TERPADU (WHATSAPP BENTO GRID)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  {content.services_section_title || "Layanan"}
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {contactServices.map((service, idx) => {
              const Icon =
                service.icon === "users"
                  ? Users
                  : service.icon === "camera"
                    ? Camera
                    : Briefcase;
              const openInNewTab = /^https?:\/\//i.test(service.url);
              return (
                <Reveal key={service.id} delay={idx * 100} className="h-full">
                  <article className="group h-full bg-surface-muted border border-divider hover:border-ristek-teal rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden relative">
                    <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-ristek-teal/5 rounded-full blur-2xl group-hover:bg-ristek-teal/20 transition-colors duration-500" />

                    <div>
                      <div className="flex items-center justify-between mb-8 relative z-10">
                        <div className="w-14 h-14 rounded-lg bg-surface border border-divider group-hover:bg-ristek-deep flex items-center justify-center transition-colors duration-300 shadow-sm">
                          <Icon className="w-6 h-6 text-ristek-teal group-hover:text-ristek-gold transition-colors" />
                        </div>
                      </div>

                      <div className="relative z-10">
                        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal mb-2">
                          {service.department}
                        </span>
                        <h3 className="text-2xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug mb-3">
                          {service.title}
                        </h3>
                        <p className="text-sm text-ink-muted leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <a
                      href={service.url}
                      target={openInNewTab ? "_blank" : undefined}
                      rel={openInNewTab ? "noopener noreferrer" : undefined}
                      aria-label={`Buka tautan layanan ${service.title}`}
                      className="relative z-10 mt-6 inline-flex w-fit cursor-pointer items-center gap-2 rounded-md text-xs font-bold uppercase tracking-wider text-ristek-teal transition-colors hover:text-ristek-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ristek-teal"
                    >
                      Buka tautan layanan
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          03. RADAR DIGITAL (SOCIAL MEDIA LINKS)
          ================================================================= */}
      <section className="bg-surface-muted py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-divider relative">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mb-4">
              {content.social_section_title || "Terhubung dengan Kami"}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {socialLinks.map((social, index) => {
              const isYouTube = social.variant === "youtube";
              const hoverBorderClass = isYouTube
                ? "hover:border-[#FF0000]"
                : "hover:border-ristek-teal";
              const iconHoverClass = isYouTube
                ? "group-hover:bg-[#FF0000]/10 text-ink group-hover:text-[#FF0000]"
                : "group-hover:bg-ristek-deep text-ink group-hover:text-ristek-gold";
              const labelHoverClass = isYouTube
                ? "group-hover:text-[#FF0000]"
                : "group-hover:text-ristek-teal";

              return (
                <Reveal key={social.id} delay={(index + 1) * 100}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex flex-col items-center justify-center gap-3 p-8 bg-surface border border-divider ${hoverBorderClass} rounded-xl hover:shadow-lg transition-all duration-300`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full bg-surface-muted ${iconHoverClass} flex items-center justify-center transition-colors`}
                    >
                      <SocialIcon
                        name={social.icon ?? "link"}
                        className="w-5 h-5"
                      />
                    </div>
                    <div>
                      <span
                        className={`block text-sm font-extrabold text-ink ${labelHoverClass}`}
                      >
                        {social.label}
                      </span>
                      <span className="text-[10px] font-mono text-ink-muted">
                        {social.description ?? social.url}
                      </span>
                    </div>
                  </a>
                </Reveal>
              );
            })}

            <Reveal delay={(socialLinks.length + 1) * 100}>
              <a
                href={`mailto:${siteConfig.email || ""}`}
                className="group flex flex-col items-center justify-center gap-3 p-8 bg-surface border border-divider hover:border-ristek-teal rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-surface-muted group-hover:bg-ristek-deep text-ink group-hover:text-surface flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-sm font-extrabold text-ink group-hover:text-ristek-teal">
                    {content.social_email_label || "Email Kelembagaan"}
                  </span>
                  <span className="text-[10px] font-mono text-ink-muted">
                    {siteConfig.email || ""}
                  </span>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          04. TERMINAL PENDAFTARAN (JOIN CTA)
          ================================================================= */}
      <Reveal>
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}