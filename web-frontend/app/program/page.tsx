import type { Metadata } from "next";
import { PROGRAMS } from "@/data/ristek-data";
import JoinCTA from "@/components/JoinCTA";

export const metadata: Metadata = {
  title: "Program Kerja",
  description: "Daftar program kerja Ristek FT UNNES: PECIS, Muslimah Academy, GERATIS, Ristek Peduli, SIMABA FT, dan Media Partner.",
};

export default function ProgramKerjaPage() {
  return (
    <main>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="border-b-2 border-ristek-deep pb-8 mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-ristek-teal">
            KATALOG KEGIATAN
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-ink mt-2">
            Program Kerja Ristek FT UNNES
          </h1>
        </div>

        <div className="divide-y divide-divider">
          {PROGRAMS.map((prog) => (
            <article key={prog.id} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-3">
                <span className="font-mono text-4xl font-extrabold text-ristek-deep">
                  {prog.number}
                </span>
                <span className="block text-xs font-mono uppercase tracking-wider text-ristek-teal mt-2">
                  {prog.category}
                </span>
              </div>
              <div className="lg:col-span-9 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-extrabold text-ink">
                    {prog.title}
                  </h2>
                  <span className="text-xs font-bold bg-ristek-gold text-ristek-deep px-2.5 py-1 rounded-sm">
                    {prog.highlightTag}
                  </span>
                </div>
                <p className="text-base text-ink font-medium leading-relaxed">
                  {prog.summary}
                </p>
                <p className="text-base text-ink-muted leading-relaxed">
                  {prog.details}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <JoinCTA />
    </main>
  );
}