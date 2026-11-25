"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon, Users } from "lucide-react";
import type { PageContent } from "@/lib/page-content";
import Reveal from "@/components/Reveal";

export type HomeHeroCard = {
  id: string;
  code: string;
  tag: string;
  title: string;
  desc: string;
  image?: string;
};

export default function HomeHero({
  content,
  cards,
}: {
  content: PageContent;
  cards: HomeHeroCard[];
}) {
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isPaused || cards.length === 0) return;
    const interval = setInterval(() => {
      setActiveCard((previous) => (previous + 1) % cards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, cards.length]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
    setMouseTilt({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
      className="relative bg-ristek-void text-surface overflow-hidden min-h-[calc(100vh-56px)] flex items-center pt-20 lg:pt-0"
    >
      {/* Ornamen Background (Blob) */}
      <div
        className="absolute top-1/4 -left-32 w-[30rem] h-[30rem] rounded-full bg-ristek-teal/15 blur-[100px] pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mouseTilt.x * -12}px, ${mouseTilt.y * -12}px, 0)`,
        }}
      />
      <div className="absolute -bottom-32 right-0 w-[40rem] h-[40rem] rounded-full bg-ristek-gold/5 blur-[120px] pointer-events-none" />
      
      {/* Efek Tekstur Bintik (Film Grain) */}
      <div className="film-grain absolute inset-0 pointer-events-none z-10 opacity-40 mix-blend-overlay" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16 lg:pb-0">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-8 items-center h-full">
          
          {/* =========================================
              KOLOM KIRI: TEKS & CALL TO ACTION
              ========================================= */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left pt-10 lg:pt-0">
            <div className="space-y-6">
              <Reveal delay={200}>
                <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-surface leading-[1.1]">
                  {content.hero_title || (
                    <>
                      Bertumbuh Dalam <span className="text-ristek-teal">Ilmu.</span><br />
                      Bergerak Dalam <span className="text-ristek-gold">Ukhuwah.</span>
                    </>
                  )}
                </h1>
              </Reveal>

              <Reveal delay={350}>
                <p className="text-base sm:text-lg lg:text-xl text-surface/70 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                  {content.hero_description || "Ruang tumbuh Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada ilmu, teguh dalam iman, dan hangat dalam persaudaraan."}
                </p>
              </Reveal>
            </div>

            <Reveal delay={500}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                {/* Tombol Utama */}
                <Link
                  href="/program"
                  className="w-full sm:w-auto min-h-14 inline-flex items-center justify-center gap-3 bg-ristek-gold hover:bg-surface text-ristek-void font-extrabold text-sm uppercase tracking-wider px-8 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] group"
                >
                  <span>{content.program_button_text || "Jelajahi Program"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* =========================================
              KOLOM KANAN: ANIMASI KARTU 3D
              ========================================= */}
          <Reveal
            direction="left"
            delay={400}
            className="lg:col-span-6 relative flex flex-col items-center lg:items-end w-full mt-10 lg:mt-0"
          >
            {/* Wadah Kartu Utama */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative w-full max-w-[320px] sm:max-w-[400px] aspect-[4/5] z-10 transition-transform duration-500 ease-out lg:mr-8"
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
                transform: `rotateX(${mouseTilt.y}deg) rotateY(${mouseTilt.x}deg)`,
              }}
            >
              {cards.map((card, index) => {
                const offset = (index - activeCard + cards.length) % cards.length;
                const isExiting = cards.length > 0 && offset === cards.length - 1;
                const leftPos = isExiting ? "-10%" : `${offset * 12}%`;
                const translateZ = isExiting ? 100 : offset * -120;
                const opacity = isExiting ? 0 : 1 - offset * 0.3;
                const zIndex = isExiting ? 20 : 10 - offset;

                return (
                  <div
                    key={card.id}
                    onClick={() =>
                      cards.length > 0 &&
                      setActiveCard((previous) => (previous + 1) % cards.length)
                    }
                    className="absolute top-0 w-[85%] h-full rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-ristek-gold/20 bg-ristek-deep group"
                    style={{
                      left: leftPos,
                      zIndex,
                      opacity,
                      transform: `rotateY(-15deg) translateZ(${translateZ}px)`,
                      transformOrigin: "center left",
                      transition: "all 600ms ease-out",
                    }}
                  >
                    {/* Overlay Gelap Agar Teks Terbaca */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent z-10" />
                    
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-ristek-void z-0">
                        <ImageIcon className="w-16 h-16 text-surface/20" />
                      </div>
                    )}
                    
                    {/* Konten Kartu */}
                    <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 z-20">
                      <span className="inline-block bg-ristek-teal text-ristek-void text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-sm mb-3">
                        {card.tag}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-surface leading-tight mb-2">
                        {card.title}
                      </h3>
                      <p className="text-sm text-surface/70 leading-relaxed line-clamp-2">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Indikator Slide (Dots) */}
            <div className="mt-12 flex justify-center lg:justify-end w-full max-w-[320px] sm:max-w-[400px] lg:mr-8 gap-3 z-20 -translate-x-5 lg:-translate-x-40">
              {cards.map((card, index) => {
                const isActive = index === activeCard;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveCard(index)}
                    aria-label={`Lihat ${card.title}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                      isActive
                        ? "w-12 bg-ristek-gold"
                        : "w-3 bg-surface/20 hover:bg-surface/50"
                    }`}
                  />
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}