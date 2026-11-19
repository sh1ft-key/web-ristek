import Reveal from "@/components/Reveal";
import LeaderPortraitCard from "@/components/about/LeaderPortraitCard";
import { LEADERSHIP_CORE } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

export default function LeadershipStructure({ content }: { content: PageContent }) {
  const [masul, wamasul, korwat, sekum, bendum] = LEADERSHIP_CORE;

  return (
    <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            {content.leadership_section_title || "Struktur Pengurus"}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
          <Reveal delay={150} className="order-2 md:order-1 md:mt-14">
            <LeaderPortraitCard role={wamasul.role} name={wamasul.name} />
          </Reveal>

          <Reveal delay={0} className="order-1 md:order-2 md:mt-0">
            <LeaderPortraitCard
              role={masul.role}
              name={masul.name}
              isPrimary
            />
          </Reveal>

          <Reveal delay={250} className="order-3 md:order-3 md:mt-14">
            <LeaderPortraitCard role={korwat.role} name={korwat.name} />
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="my-14 flex flex-col items-center justify-center" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
          <Reveal delay={150}>
            <LeaderPortraitCard role={sekum.role} name={sekum.name} />
          </Reveal>
          <Reveal delay={300}>
            <LeaderPortraitCard role={bendum.role} name={bendum.name} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
