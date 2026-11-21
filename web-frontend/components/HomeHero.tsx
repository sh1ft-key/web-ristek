"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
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
      className="relative bg-ristek-void text-surface overflow-hidden min-h-[calc(100vh-56px)] flex items-center"
    >
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-ristek-teal/15 blur-3xl pointer-events-none transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mouseTilt.x * -12}px, ${mouseTilt.y * -12}px, 0)`,
        }}
      />
      <div className="film-grain absolute inset-0 pointer-events-none z-10 opacity-60" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <Reveal delay={200}>
              <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-tight text-surface leading-[1.05]">
                {content.hero_title || "BERTUMBUH DALAM ILMU. BERGERAK DALAM UKHUWAH."}
              </h1>
            </Reveal>

            <Reveal delay={350}>
              <p className="text-base sm:text-lg text-surface/80 leading-relaxed max-w-lg">
                {content.hero_description || "Ruang tumbuh Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada ilmu, teguh dalam iman, dan hangat dalam persaudaraan."}
              </p>
            </Reveal>

            <Reveal delay={500}>
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/program"
                  className="group relative min-h-12 inline-flex items-center gap-2.5 bg-ristek-gold text-ristek-void font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs overflow-hidden transition-all duration-300 shadow-lg hover:shadow-ristek-gold/25 hover:-translate-y-0.5"
                >
                  <span className="absolute inset-0 bg-surface translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10">
                    {content.program_button_text || "Jelajahi Program"}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal
            direction="right"
            delay={300}
            className="lg:col-span-7 relative py-12 lg:py-20 flex flex-col items-center lg:items-end"
          >
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative w-full max-w-[340px] sm:max-w-[420px] h-[360px] sm:h-[440px] z-10 mr-0 lg:mr-40 transition-transform duration-300 ease-out"
              style={{
                perspective: "800px",
                transformStyle: "preserve-3d",
                transform: `rotateX(${mouseTilt.y}deg) rotateY(${mouseTilt.x}deg)`,
              }}
            >
              {cards.map((card, index) => {
                const offset =
                  (index - activeCard + cards.length) % cards.length;
                const isExiting = cards.length > 0 && offset === cards.length - 1;
                const leftPos = isExiting ? "-6%" : `${6 + offset * 10}%`;
                const translateZ = isExiting ? 60 : offset * -80;
                const opacity = isExiting ? 0 : 1 - offset * 0.25;
                const zIndex = isExiting ? 20 : 10 - offset;

                return (
                  <div
                    key={card.id}
                    onClick={() =>
                      cards.length > 0 &&
                      setActiveCard((previous) => (previous + 1) % cards.length)
                    }
                    className="absolute top-0 w-[90%] h-full rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-ristek-gold/30 bg-ristek-deep group select-none"
                    style={{
                      left: leftPos,
                      zIndex,
                      opacity,
                      transform: `rotateY(-12deg) translateZ(${translateZ}px)`,
                      transformOrigin: "center left",
                      transition: "all 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-ristek-void/95 via-ristek-void/30 to-transparent z-10" />
                    {card.image && (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center z-0 opacity-20 group-hover:scale-110 transition-transform duration-700 ease-out">
                      <ImageIcon className="w-24 h-24 sm:w-32 sm:h-32 text-surface" />
                    </div>
                    <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7 z-20 transform transition-transform duration-500 ease-out group-hover:-translate-y-2">
                      <span className="inline-block bg-ristek-gold text-ristek-void text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-sm mb-3">
                        {card.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-surface leading-snug mb-1.5 drop-shadow-md">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-surface/80 leading-relaxed line-clamp-2 pr-2">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-15 mr-0 lg:mr-70 flex items-center gap-2.5 z-20">
              {cards.map((card, index) => {
                const isActive = index === activeCard;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveCard(index)}
                    aria-label={`Tampilkan kartu ${card.title}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      isActive
                        ? "w-10 bg-ristek-gold"
                        : "w-2.5 bg-surface/30 hover:bg-surface/60"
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
