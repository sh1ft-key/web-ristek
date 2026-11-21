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
    item.role.toLowerCase().includes("ketua")
  );
  
  const otherLeaders = leaders.filter(
    (item) => item.id !== primaryLeader?.id
  );

  // PERBAIKAN 1: Pastikan Ketua selalu berada di index 0 (pertama)
  const orderedLeaders = primaryLeader
    ? [primaryLeader, ...otherLeaders]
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
            {orderedLeaders.map((leader, index) => {
              // PERBAIKAN 2: Atur urutan visual menggunakan CSS Order Tailwind
              let orderClass = "";
              if (leader.id === primaryLeader?.id) {
                // Ketua: Urutan 1 di HP, Urutan 2 (Tengah) di Desktop
                orderClass = "order-1 md:order-2"; 
              } else if (index === 1) {
                // Wakil: Urutan 2 di HP, Urutan 1 (Kiri) di Desktop
                orderClass = "order-2 md:order-1";
              } else {
                // Sisanya (Korwat): Urutan 3 di HP & Desktop
                orderClass = "order-3";
              }

              return (
                <Reveal
                  key={leader.id}
                  delay={index * 100}
                  className={`${orderClass} ${
                    leader.id === primaryLeader?.id
                      ? orderedLeaders.length === 1
                        ? "md:col-start-2"
                        : "md:mt-0"
                      : "md:mt-14"
                  }`}
                >
                  <LeaderPortraitCard
                    role={leader.role}
                    name={leader.name}
                    image={leader.image}
                    isPrimary={leader.id === primaryLeader?.id}
                  />
                </Reveal>
              );
            })}
          </div>
        )}

        {/* ... sisa kode untuk "core" tetap sama persis ... */}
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