import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/ristek-data";

export default function JoinCTA() {
  return (
    <section className="relative bg-ristek-deep text-surface border-t border-ristek-teal/30 py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements (Gradien & Film Grain) */}
      <div className="absolute inset-0 bg-gradient-to-br from-ristek-deep to-ristek-void pointer-events-none z-0" />
      <div className="film-grain absolute inset-0 pointer-events-none opacity-40 z-0" />

      {/* Tipografi Raksasa Dekoratif di Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12vw] font-extrabold text-surface font-mono opacity-5 whitespace-nowrap pointer-events-none select-none z-0">
        RUANG TUMBUH
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Label Atas */}
        
        {/* Headline Raksasa */}
        <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-extrabold tracking-tighter text-surface leading-[1.05]">
          Temukan <span className="text-ristek-teal font-editorial italic font-normal">ruangmu</span><br className="hidden sm:block" />
          untuk bertumbuh.
        </h2>
        
        {/* Deskripsi */}
        <p className="text-lg sm:text-xl text-surface-muted leading-relaxed max-w-2xl font-editorial mt-6">
          Mari bergabung bersama keluarga besar Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan.
        </p>

        {/* Tombol Aksi Tunggal (Super Besar) */}
        <div className="pt-8">
          <a
            href={SITE_CONFIG.recruitmentFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-4 bg-ristek-gold text-ristek-void font-extrabold text-sm sm:text-base uppercase tracking-widest px-8 sm:px-12 py-5 sm:py-6 rounded-xs shadow-2xl hover:shadow-ristek-gold/20 transition-all duration-500 overflow-hidden"
          >
            {/* Background Hover (Animasi geser dari bawah) */}
            <div className="absolute inset-0 bg-surface transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
            
            <span className="relative z-10">Daftar Sekarang (Google Forms)</span>
            <ArrowUpRight aria-hidden="true" className="relative z-10 w-6 h-6 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}