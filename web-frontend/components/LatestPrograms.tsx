import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import type { ProgramItem } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";
import Reveal from "@/components/Reveal";

export default function LatestPrograms({
  content,
  programs,
}: {
  content: PageContent;
  programs: ProgramItem[];
}) {
  return (
    <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-t border-divider/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
                {content.latest_programs_title || "Program Terkini"}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="mb-24 relative">
          <div
            className="flex gap-6 overflow-x-auto pb-8 pt-4 snap-x snap-mandatory scrollbar-none"
            style={{ scrollbarWidth: "none" }}
          >
            {programs.map((program, index) => (
              <Reveal
                key={program.id}
                delay={index * 100}
                direction="right"
                className="snap-center shrink-0 w-[280px] sm:w-[340px]"
              >
                <div className="group relative h-48 bg-ristek-deep overflow-hidden">
                  {program.image ? (
                    <img
                      src={program.image}
                      alt={program.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-surface/20" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent z-10" />
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-sm shadow-md">
                      {program.highlightTag}
                    </span>
                  </div>
                </div>

                <div className="p-6 relative">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-gold mb-2 block">
                    {program.department}
                  </span>
                  <h3 className="text-xl font-extrabold text-ink group-hover:text-ristek-deep leading-snug mb-3 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted line-clamp-2 leading-relaxed">
                    {program.summary}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal
              delay={600}
              direction="right"
              className="snap-center shrink-0 w-[200px] flex items-center justify-center"
            >
              <Link
                href="/program"
                className="group flex flex-col items-center justify-center gap-3 text-ink-muted hover:text-ristek-teal transition-colors p-6"
              >
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-current flex items-center justify-center group-hover:scale-110 group-hover:bg-ristek-teal/10 transition-all duration-300">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-center">
                  {content.latest_programs_view_more_line1 || "Lihat"}
                  <br />
                  {content.latest_programs_view_more_line2 || "Program Lainnya"}
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
