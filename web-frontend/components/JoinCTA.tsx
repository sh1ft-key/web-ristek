import { ArrowUpRight } from "lucide-react";
import type { PageContent } from "@/lib/page-content";

export default function JoinCTA({ content }: { content: PageContent }) {
  return (
    <section className="relative bg-ristek-deep text-surface py-8 lg:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements (Gradien & Film Grain) */}
      <div className="absolute inset-0 bg-gradient-to-br from-ristek-deep to-ristek-void pointer-events-none z-0" />
      <div className="film-grain absolute inset-0 pointer-events-none opacity-40 z-0" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ristek-teal/50 via-ristek-teal/20 to-transparent pointer-events-none z-10" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center space-y-5">
        {/* Label Atas */}
        
        {/* Deskripsi */}
        <p className="max-w-sm text-center text-base sm:text-lg text-surface-muted leading-relaxed font-editorial">
          {content.join_cta_description || "Mari bergabung bersama keluarga besar Mahasiswa Muslim Fakultas Teknik UNNES"}
        </p>

        {/* Tombol Aksi Tunggal (Super Besar) */}
        <div className="pt-2">
          <a
            href={
              content.recruitment_form_url ||
              content.recruitmentFormUrl ||
              "https://docs.google.com/forms/u/0/?placeholder=open-recruitment-ristek-2026"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 bg-ristek-gold text-ristek-void font-extrabold text-xs sm:text-sm uppercase tracking-widest px-6 sm:px-8 py-3 sm:py-4 rounded-xs shadow-2xl hover:shadow-ristek-gold/20 transition-all duration-500 overflow-hidden"
          >
            {/* Background Hover (Animasi geser dari bawah) */}
            <div className="absolute inset-0 bg-surface transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
            
            <span className="relative z-10">
              {content.join_cta_button_text || "Daftar"}
            </span>
            <ArrowUpRight aria-hidden="true" className="relative z-10 w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}