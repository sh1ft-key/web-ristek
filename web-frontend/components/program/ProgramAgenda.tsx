import { Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import type { AgendaItem } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

export default function ProgramAgenda({
  content,
  agendas,
}: {
  content: PageContent;
  agendas: AgendaItem[];
}) {
  return (
    <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
                {content.agenda_section_title || "Kalender Agenda"}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-divider border-t-2 border-b-2 border-ink">
          {agendas.map((agenda, index) => (
            <Reveal key={agenda.id} delay={index * 100}>
              <article className="group py-7 px-4 -mx-4 hover:bg-surface-muted transition-colors duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-3 flex items-center gap-4">
                  <span className="w-12 h-12 rounded-lg bg-ristek-deep text-ristek-gold font-mono font-extrabold text-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {agenda.dateNumber}
                  </span>
                  <div>
                    <span className="inline-block text-[10px] font-mono font-extrabold uppercase tracking-widest text-ristek-teal">
                      {agenda.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-sm font-mono font-bold text-ink mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-ristek-teal" />
                      <span>{agenda.monthLabel}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug">
                    {agenda.title}
                  </h3>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-ink-muted">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-ristek-teal shrink-0" />
                      <span>{content.agenda_time || "15.30 WIB — Selesai"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-ristek-teal shrink-0" />
                      <span className="text-ink font-bold">
                        {agenda.locationNote}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-extrabold uppercase tracking-wider text-ristek-deep bg-ristek-gold/30 px-3 py-1.5 rounded-xs w-fit">
                    <CheckCircle2 className="w-3.5 h-3.5 text-ristek-deep" />
                    {content.agenda_open_status || "Terbuka Umum"}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
