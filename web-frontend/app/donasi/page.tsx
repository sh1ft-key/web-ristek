"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import {
  HeartHandshake,
  QrCode,
  CreditCard,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Share2,
  Copy,
  CheckCircle2,
  Image as ImageIcon,
} from "lucide-react";
import { SITE_CONFIG, DONATION_CAMPAIGNS } from "@/data/ristek-data";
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

export default function DonasiPage() {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [copiedRekening, setCopiedRekening] = useState<string | null>(null);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMouseTilt({ x, y });
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRekening(id);
    setTimeout(() => setCopiedRekening(null), 2000);
  };

  return (
    <main className="overflow-x-hidden">
      
      {/* =================================================================
          02. INFAQ RUTIN & QRIS (BENTO GRID PREMIUM)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-3">
              INFAQ & KAS ORGANISASI
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
              Infaq Operasional Dakwah.
            </h2>
            <p className="text-sm text-ink-muted mt-4">
              Dukung kelancaran program kerja rutin, kajian, dan pemeliharaan fasilitas pergerakan melalui rekening resmi atau pindai QRIS di bawah ini.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* Kartu QRIS Raksasa (Kiri) */}
            <Reveal delay={100} className="md:col-span-5">
              <div className="h-full bg-ristek-void rounded-2xl p-8 border-2 border-ristek-gold/40 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-ristek-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-3 py-1.5 rounded-sm mb-6 flex items-center gap-2">
                  <QrCode className="w-3.5 h-3.5" />
                  SCAN QRIS
                </span>

                {/* Placeholder Kotak QRIS */}
                <div className="w-48 h-48 sm:w-56 sm:h-56 bg-surface rounded-xl p-4 flex items-center justify-center relative shadow-lg">
                  <div className="absolute inset-2 border-2 border-dashed border-divider rounded-lg flex flex-col items-center justify-center text-ink-muted/50">
                    <QrCode className="w-12 h-12 mb-2" />
                    <span className="text-[10px] font-mono font-bold">GAMBAR QRIS</span>
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-surface mt-6 mb-1">
                  Ristek Peduli UNNES
                </h3>
                <p className="text-xs font-mono text-surface-muted uppercase tracking-widest">
                  Menerima dari semua E-Wallet & Bank
                </p>
              </div>
            </Reveal>

            {/* Kartu Nomor Rekening (Kanan) */}
            <Reveal delay={200} className="md:col-span-7">
              <div className="h-full bg-surface-muted rounded-2xl p-8 border border-divider flex flex-col justify-between shadow-sm hover:shadow-xl transition-shadow duration-500">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-full bg-ristek-deep text-ristek-gold flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-extrabold text-ink">
                      Transfer Bank Resmi
                    </h3>
                  </div>

                  {/* Akun 1 */}
                  <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-surface border border-divider rounded-xl hover:border-ristek-teal transition-colors">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-1">
                        BANK SYARIAH INDONESIA (BSI)
                      </span>
                      <div className="text-xl sm:text-2xl font-extrabold text-ink tracking-widest">
                        7123 4567 89
                      </div>
                      <span className="text-xs text-ink-muted">
                        a.n. Ristek Peduli / Bendahara
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard("7123456789", "bsi")}
                      className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-muted text-xs font-mono font-bold uppercase tracking-wider text-ink hover:bg-ristek-deep hover:text-ristek-gold transition-colors border border-divider"
                    >
                      {copiedRekening === "bsi" ? (
                        <><CheckCircle2 className="w-4 h-4 text-green-500" /> Disalin</>
                      ) : (
                        <><Copy className="w-4 h-4" /> Salin</>
                      )}
                    </button>
                  </div>

                  {/* Akun 2 */}
                  <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-surface border border-divider rounded-xl hover:border-ristek-teal transition-colors">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-1">
                        BANK MANDIRI
                      </span>
                      <div className="text-xl sm:text-2xl font-extrabold text-ink tracking-widest">
                        136 00 1234567 8
                      </div>
                      <span className="text-xs text-ink-muted">
                        a.n. Ristek FT UNNES
                      </span>
                    </div>
                    <button
                      onClick={() => copyToClipboard("1360012345678", "mandiri")}
                      className="shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-muted text-xs font-mono font-bold uppercase tracking-wider text-ink hover:bg-ristek-deep hover:text-ristek-gold transition-colors border border-divider"
                    >
                      {copiedRekening === "mandiri" ? (
                        <><CheckCircle2 className="w-4 h-4 text-green-500" /> Disalin</>
                      ) : (
                        <><Copy className="w-4 h-4" /> Salin</>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-divider">
                  <a
                    href="https://wa.me/6281234567890?text=Assalamu'alaikum,%20saya%20ingin%20mengonfirmasi%20donasi/infaq..."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ristek-deep text-surface text-xs font-mono font-extrabold uppercase tracking-widest px-6 py-4 rounded-xs hover:bg-ristek-teal transition-colors"
                  >
                    <span>Konfirmasi Donasi via WA</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          03. PENGGALANGAN DANA AKTIF (CAMPAIGN GRID)
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
        <div className="absolute -top-10 -right-20 text-[12rem] font-extrabold text-surface font-mono opacity-50 pointer-events-none select-none">
          CROWD
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span>KAMPANYE DONASI KHUSUS</span>
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  Penggalangan Dana.
                </h2>
              </div>
              <p className="text-sm text-ink-muted max-w-sm">
                Salurkan bantuan terbaik Anda untuk program-program sosial, kemanusiaan, dan syiar insidental berikut ini.
              </p>
            </div>
          </Reveal>

          {/* GRID KAMPANYE */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DONATION_CAMPAIGNS.map((campaign, idx) => (
              <Reveal key={campaign.id} delay={idx * 100} className="h-full">
                <article className="group h-full bg-surface border border-divider hover:border-ristek-gold rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  
                  {/* Thumbnail Kampanye */}
                  <div className="relative h-56 bg-ristek-deep overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-transparent to-transparent z-10" />
                    <div className="absolute inset-0 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-700 ease-out">
                      {campaign.image ? (
                        <img src={campaign.image} alt={campaign.title} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-12 h-12 text-surface/20" />
                      )}
                    </div>
                    
                    {/* Badge Kategori */}
                    <div className="absolute top-4 left-4 z-20">
                      <span className="bg-ristek-gold text-ristek-void text-[10px] font-extrabold uppercase px-3 py-1.5 rounded-sm shadow-md">
                        {campaign.category}
                      </span>
                    </div>

                    {/* Deadline */}
                    <div className="absolute bottom-4 left-4 z-20 text-[10px] font-mono font-bold uppercase text-surface flex items-center gap-1.5 bg-ristek-void/70 backdrop-blur-md px-2.5 py-1 rounded-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      {campaign.deadline}
                    </div>
                  </div>

                  {/* Isi Kampanye */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col relative">
                    <h3 className="text-xl font-extrabold text-ink leading-snug mb-3 line-clamp-2">
                      {campaign.title}
                    </h3>
                    <p className="text-sm text-ink-muted line-clamp-2 mb-6">
                      {campaign.description}
                    </p>

                    <div className="mt-auto space-y-4">
                      {/* Progres Bar */}
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono font-bold text-ink mb-2">
                          <span>Terkumpul: <span className="text-ristek-teal">{campaign.collected}</span></span>
                          <span className="text-ink-muted">dari {campaign.target}</span>
                        </div>
                        <div className="w-full h-2 bg-divider rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-ristek-teal to-ristek-gold rounded-full relative"
                            style={{ width: `${campaign.progress}%` }}
                          >
                            <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20 animate-pulse" />
                          </div>
                        </div>
                      </div>

                      {/* Aksi */}
                      <div className="pt-4 flex gap-3">
                        <a
                          href={`https://wa.me/6281234567890?text=Assalamu'alaikum,%20saya%20ingin%20berdonasi%20untuk%20kampanye:%20${encodeURIComponent(campaign.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-ristek-deep hover:bg-ristek-gold text-surface hover:text-ristek-void text-xs font-extrabold uppercase tracking-widest px-4 py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
                        >
                          <HeartHandshake className="w-4 h-4" />
                          Donasi
                        </a>
                        <button
                          type="button"
                          className="w-12 h-12 rounded-lg bg-surface-muted text-ink hover:text-ristek-teal border border-divider flex items-center justify-center transition-colors"
                          aria-label="Bagikan kampanye"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          04. CALL TO ACTION (GABUNG BERSAMA KAMI)
          ================================================================= */}
      <Reveal>
        <JoinCTA />
      </Reveal>
    </main>
  );
}