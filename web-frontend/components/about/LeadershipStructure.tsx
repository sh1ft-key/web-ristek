import Reveal from "@/components/Reveal";
import LeaderPortraitCard from "@/components/about/LeaderPortraitCard";
import type { PageContent } from "@/lib/page-content";

type ManagementItem = {
  id: string;
  role: string;
  name: string;
  major: string;
  quote: string;
  image: string | null;
  groupName: string;
};

export default function LeadershipStructure({
  content,
  management,
}: {
  content: PageContent;
  management: ManagementItem[];
}) {
  const leaders = management.filter((item) => item.groupName === "top");
  const core = management.filter((item) => item.groupName !== "top");
  const primaryLeader = leaders.find((item) =>
    item.role.toLowerCase().includes("ketua umum")
  );
  const otherLeaders = leaders.filter(
    (item) => item.id !== primaryLeader?.id
  );
  const orderedLeaders =
    primaryLeader && leaders.length >= 3
      ? [otherLeaders[0], primaryLeader, ...otherLeaders.slice(1)]
      : leaders;

  return (
    <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
            {content.leadership_section_title || "Struktur Pengurus"}
          </h2>
        </Reveal>

        {leaders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {orderedLeaders.map((leader, index) => (
              <Reveal
                key={leader.id}
                delay={index * 100}
                className={
                  leader.id === primaryLeader?.id
                    ? orderedLeaders.length === 1
                      ? "md:col-start-2"
                      : "md:mt-0"
                    : "md:mt-14"
                }
              >
                <LeaderPortraitCard
                  role={leader.role}
                  name={leader.name}
                  image={leader.image}
                  isPrimary={leader.id === primaryLeader?.id}
                />
              </Reveal>
            ))}
          </div>
        )}

        {core.length > 0 && (
          <>
            <Reveal delay={200}>
              <div className="my-14 flex flex-col items-center justify-center" />
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
              {core.map((leader, index) => (
                <Reveal key={leader.id} delay={150 + index * 150}>
                  <LeaderPortraitCard
                    role={leader.role}
                    name={leader.name}
                    image={leader.image}
                  />
                </Reveal>
              ))}
            </div>
          </>
        )}

        {management.length === 0 && (
          <p className="text-center text-sm text-ink-muted">
            Data struktur pengurus belum tersedia.
          </p>
        )}
      </div>
    </section>
  );
}
