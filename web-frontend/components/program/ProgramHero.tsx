"use client";

import { useState, type MouseEvent } from "react";
import Reveal from "@/components/Reveal";

export default function ProgramHero() {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    setMouseTilt({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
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
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <Reveal delay={120}>
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight text-surface leading-[1.04]">
              JEJAK AKSI &{" "}
              <span className="text-ristek-gold font-editorial italic font-normal">
                KEBERMANFAATAN
              </span>{" "}
              NYATA.
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mx-auto max-w-2xl text-base sm:text-xl text-surface/80 leading-relaxed font-editorial">
              Dari lingkar kajian keislaman, pembinaan kader berjenjang,
              pemberdayaan muslimah, hingga aksi sosial kemanusiaan dan
              kemandirian ekonomi kreatif di Fakultas Teknik UNNES.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
