import type { Metadata } from "next";
import { AGENDAS } from "@/data/ristek-data";

export const metadata: Metadata = {
  title: "Ristek Reminder & Agenda",
  description: "Jadwal kegiatan bulanan Ristek Reminder Ristek FT UNNES.",
};

export default function AgendaPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="border-b-2 border-ristek-deep pb-8 mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-ristek-teal">
          KALENDER KOMUNITAS
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-ink mt-2">
          Ristek Reminder
        </h1>
      </header>

      <div className="divide-y divide-divider border-t border-b border-divider">
        {AGENDAS.map((item) => (
          <div key={item.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-2 bg-ristek-deep text-surface p-4 text-center border-b-4 border-ristek-gold">
              <span className="block text-2xl font-mono font-extrabold text-ristek-gold">
                {item.dateNumber}
              </span>
              <span className="text-xs font-mono uppercase">{item.monthLabel}</span>
            </div>
            <div className="md:col-span-10 space-y-1">
              <span className="text-xs font-mono font-bold text-ristek-teal">
                {item.edition} — {item.category}
              </span>
              <h2 className="text-xl font-extrabold text-ink">{item.title}</h2>
              <p className="text-base text-ink-muted">{item.locationNote}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}