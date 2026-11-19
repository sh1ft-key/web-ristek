"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PageContent } from "@/lib/page-content";
import Reveal from "@/components/Reveal";

export default function HomeVideoProfile({ content }: { content: PageContent }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative w-full bg-ristek-void pb-20 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface pointer-events-none" />
      <div className="film-grain absolute inset-0 pointer-events-none opacity-40" />

      <Reveal
        direction="scale"
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="relative w-full aspect-video bg-ristek-deep rounded-2xl overflow-hidden shadow-2xl border border-divider/20">
          {!isPlaying ? (
            <div
              className="absolute inset-0 group cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              <img
                src={content.video_thumbnail_url || "https://img.youtube.com/vi/orjlcto_I98/maxresdefault.jpg"}
                alt={content.video_thumbnail_alt || "Thumbnail Panggilan Short Movie"}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent opacity-90" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 sm:p-4">
                <div className="relative mb-2 sm:mb-6 flex items-center justify-center">
                  <span className="absolute w-14 h-14 sm:w-28 sm:h-28 rounded-full bg-ristek-gold/30 animate-ping pointer-events-none" />
                  <div className="relative w-12 h-12 sm:w-24 sm:h-24 rounded-full bg-ristek-gold/95 text-ristek-deep flex items-center justify-center transform transition-all duration-500 ease-out group-hover:scale-110 group-hover:bg-surface shadow-xl">
                    <svg
                      className="w-5 h-5 sm:w-10 sm:h-10 ml-1 sm:ml-2 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold mb-1 sm:mb-2 drop-shadow-md">
                  {content.video_eyebrow || "OFFICIAL SHORT MOVIE"}
                </span>
                <h2 className="text-xl sm:text-4xl font-extrabold text-surface drop-shadow-md leading-tight transition-transform duration-500 group-hover:-translate-y-0.5">
                  {content.video_title || "Panggilan (2026)"}
                </h2>
              </div>
            </div>
          ) : (
            <iframe
              src={content.video_embed_url || "https://www.youtube.com/embed/orjlcto_I98?autoplay=1"}
              title={content.video_embed_title || "Video Profile Ristek FT UNNES"}
              className="w-full h-full animate-fadeIn"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </Reveal>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-4 sm:mt-8">
        <Reveal delay={100}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-tight tracking-tight mb-6 drop-shadow-sm">
            {content.video_section_title || "Satu-satunya wadah pergerakan Islam di Fakultas Teknik UNNES."}
          </h2>
        </Reveal>
        <Reveal delay={250}>
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl mx-auto mb-10">
            {content.video_section_desc || "Lebih dari sekadar kajian. Kami hadir sebagai ruang tumbuh mahasiswa muslim teknik untuk mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan."}
          </p>
        </Reveal>
        <Reveal delay={400}>
          <Link
            href="/tentang"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ristek-deep hover:text-ristek-teal border-b-2 border-ristek-deep hover:border-ristek-teal pb-1 transition-all duration-300"
          >
            <span>{content.video_about_link_text || "Kenali Struktur & Departemen Kami"}</span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
