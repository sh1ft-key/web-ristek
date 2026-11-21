"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import {
  HeartHandshake,
  QrCode,
  CreditCard,
  ArrowRight,
  Sparkles,
  Share2,
  Copy,
  CheckCircle2,
  Image as ImageIcon,
  Download,
} from "lucide-react";
import type { PageContent } from "@/lib/page-content";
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

type DonationCampaign = {
  id: string;
  title: string;
  category: string;
  target: number;
  collected: number;
  progress: number;
  deadline: string;
  image: string;
  description: string;
};

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function DonasiPage({
  content,
  campaigns,
}: {
  content: PageContent;
  campaigns: DonationCampaign[];
}) {
  const [copiedRekening, setCopiedRekening] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRekening(id);
    setTimeout(() => setCopiedRekening(null), 2000);
  };

  return (
    <main className="overflow-x-hidden">
      
      {/* =================================================================
          02. INFAQ RUTIN & QRIS (CENTERED BENTO)
          ================================================================= */}
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative">
        <div className="max-w-4xl mx-auto relative z-10">

          {/* Kartu QRIS Raksasa (Tengah) */}
          <Reveal delay={100} className="max-w-md mx-auto">
            <div className="bg-ristek-void rounded-2xl p-10 border-2 border-ristek-gold/40 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-ristek-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-3 py-1.5 rounded-sm mb-8 flex items-center gap-2 relative z-10">
                <QrCode className="w-3.5 h-3.5" />
                {content.routine_qris_badge || "SCAN QRIS UNTUK BERDONASI"}
              </span>

              {/* Gambar QRIS Aktual */}
              <div className="w-64 h-64 bg-surface rounded-xl p-4 flex items-center justify-center relative shadow-lg overflow-hidden group-hover:scale-105 transition-transform duration-500 z-10">
                {content.qris_image_url ? (
                  <img 
                    src={content.qris_image_url} 
                    alt="QRIS Ristek Peduli" 
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="absolute inset-3 border-2 border-dashed border-divider rounded-lg flex flex-col items-center justify-center text-ink-muted/50">
                    <QrCode className="w-16 h-16 mb-3" />
                    <span className="text-xs font-mono font-bold text-center px-4">
                      {content.routine_qris_placeholder || "GAMBAR QRIS BELUM DIATUR DI ADMIN"}
                    </span>
                  </div>
                )}
              </div>

              {/* Tombol Unduh QRIS */}
              {content.qris_image_url && (
                <a
                  href={content.qris_image_url}
                  download="QRIS-Ristek-Peduli.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-surface-muted/10 hover:bg-ristek-teal text-surface text-sm font-mono font-bold uppercase tracking-wider rounded-lg border border-surface/20 transition-all z-10"
                >
                  <Download className="w-4 h-4" />
                  Simpan Gambar QRIS
                </a>
              )}

              <div className="mt-8 pt-6 border-t border-surface/10 w-full relative z-10">
                <p className="text-xs font-mono text-surface-muted uppercase tracking-widest mb-6">
                  {content.routine_accepted_payments || "Menerima dari semua E-Wallet & Bank"}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================
          03. PENGGALANGAN DANA AKTIF (CAMPAIGN GRID)
          ================================================================= */}
      <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  {content.campaign_title || "Penggalangan Dana."}
                </h2>
              </div>
            </div>
          </Reveal>

          {/* GRID KAMPANYE */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.map((campaign, idx) => (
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
                          <span>
                            {content.campaigns_collected_label || "Terkumpul: "}
                            <span className="text-ristek-teal">
                              {formatRupiah(campaign.collected)}
                            </span>
                          </span>
                          <span className="text-ink-muted">
                            {content.campaigns_target_prefix || "dari "}
                            {formatRupiah(campaign.target)}
                          </span>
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
        <JoinCTA content={content} />
      </Reveal>
    </main>
  );
}