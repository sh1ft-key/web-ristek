import { ArrowUpRight, FolderOpen } from "lucide-react";
import Reveal from "@/components/Reveal";
import type { PageContent } from "@/lib/page-content";

type ArchiveItem = {
  id: string;
  year: string;
  cabinetName: string;
  type: string;
  description: string;
  link: string;
};

export default function GalleryArchives({
  content,
  archives,
}: {
  content: PageContent;
  archives: ArchiveItem[];
}) {
  return (
    <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                {content.archives_section_title || "Arsip Publik"}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {archives.map((archive, index) => (
            <Reveal key={archive.id} delay={index * 100} className="h-full">
              <a
                href={archive.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full bg-surface border border-divider hover:border-ristek-teal rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:-translate-y-1.5 relative overflow-hidden"
              >
                <div className="absolute top-0 right-10 w-16 h-2 bg-divider group-hover:bg-ristek-gold transition-colors duration-500 rounded-b-md" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg bg-ristek-deep/5 group-hover:bg-ristek-deep border border-divider group-hover:border-ristek-teal flex items-center justify-center transition-colors duration-300">
                      <FolderOpen className="w-6 h-6 text-ristek-teal group-hover:text-ristek-gold transition-colors" />
                    </div>
                    <span className="text-2xl font-mono font-extrabold text-divider group-hover:text-ristek-teal/30 transition-colors">
                      {archive.year}
                    </span>
                  </div>

                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal mb-2">
                    {archive.type}
                  </span>
                  <h3 className="text-xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug mb-3">
                    {archive.cabinetName}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {archive.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-divider flex items-center justify-between text-xs font-mono font-bold text-ink group-hover:text-ristek-teal transition-colors">
                  <span>{content.archives_open_drive_label || "BUKA GOOGLE DRIVE"}</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
