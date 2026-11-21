import Reveal from "@/components/Reveal";
import type { PageContent } from "@/lib/page-content";

type CabinetData = {
  name: string;
  year: string;
  vision: string;
  missions: { id: string; content: string }[];
};

export default function CabinetVisionMission({
  content,
  cabinet,
}: {
  content: PageContent;
  cabinet: CabinetData;
}) {
  return (
    <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
      <div className="max-w-4xl mx-auto space-y-16">
        <Reveal className="text-center space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-teal block">
            {cabinet.year}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            {cabinet.name}
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="bg-ristek-deep text-surface p-8 sm:p-12 rounded-xl shadow-xl text-center space-y-5 relative overflow-hidden">
            <span className="inline-block bg-ristek-gold text-ristek-void text-xs font-mono font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-xs">
              {content.vision_label || "VISI"}
            </span>
            <p className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-surface leading-snug max-w-3xl mx-auto">
              “{cabinet.vision}”
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={200}>
            <div className="flex items-center justify-between border-b-2 border-ink pb-4">
              <h3 className="text-sm font-mono font-extrabold uppercase tracking-widest text-ink">
                {content.mission_label || "MISI"}
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4">
            {cabinet.missions.map((mission, index) => {
              return (
                <Reveal key={mission.id} delay={240 + index * 90}>
                  <div className="group bg-surface border border-divider hover:border-ristek-teal p-6 rounded-lg flex items-start gap-5 transition-all duration-300 shadow-xs hover:shadow-md">
                    <span className="font-mono text-xl font-extrabold bg-ristek-deep text-ristek-gold px-3 py-1.5 rounded-xs shrink-0 group-hover:bg-ristek-gold group-hover:text-ristek-void transition-colors">
                      0{index + 1}
                    </span>
                    <p className="text-base sm:text-lg text-ink font-medium leading-relaxed">
                      {mission.content}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
