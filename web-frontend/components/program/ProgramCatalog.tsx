"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Image as ImageIcon,
  Layers,
  Search,
  X,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ProgramDetailModal from "@/components/program/ProgramDetailModal";
import { PROGRAMS, type ProgramItem } from "@/data/ristek-data";

export default function ProgramCatalog() {
  const [activeCategory, setActiveCategory] = useState("SEMUA");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );

  const categories = useMemo(() => {
    const uniqueDepartments = Array.from(
      new Set(PROGRAMS.map((program) => program.department.trim()))
    );
    return ["SEMUA", ...uniqueDepartments];
  }, []);

  const filteredPrograms = useMemo(() => {
    return PROGRAMS.filter((program) => {
      const matchesCategory =
        activeCategory === "SEMUA" ||
        program.department.trim() === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        program.title.toLowerCase().includes(query) ||
        program.fullName.toLowerCase().includes(query) ||
        program.summary.toLowerCase().includes(query) ||
        program.department.toLowerCase().includes(query) ||
        program.highlightTag.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      <section className="bg-surface-muted py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-divider relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="bg-surface border border-divider rounded-xl p-4 sm:p-6 mb-14 shadow-sm space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono font-extrabold uppercase tracking-widest text-ristek-deep">
                  <Layers className="w-4 h-4 text-ristek-teal" />
                  <span>Filter</span>
                </div>

                <div className="relative w-full lg:w-50">
                  <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Cari"
                    className="w-full pl-10 pr-9 py-2.5 text-xs font-mono bg-surface-muted border border-divider rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:border-ristek-teal transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-divider/60">
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-ristek-deep text-ristek-gold shadow-md scale-[1.02]"
                          : "bg-surface-muted text-ink-muted hover:bg-ristek-teal/10 hover:text-ristek-deep"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {filteredPrograms.length === 0 ? (
            <div className="bg-surface border border-divider rounded-xl p-12 text-center space-y-4">
              <p className="text-lg font-extrabold text-ink">
                Program tidak ditemukan
              </p>
              <p className="text-sm text-ink-muted max-w-md mx-auto">
                Tidak ada program kerja yang cocok dengan kata kunci atau filter
                yang dipilih.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("SEMUA");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-2 bg-ristek-deep text-ristek-gold text-xs font-mono font-bold uppercase tracking-wider px-5 py-2.5 rounded-xs"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPrograms.map((program, index) => {
                const isFeatured =
                  index === 0 &&
                  activeCategory === "SEMUA" &&
                  !searchQuery;

                return (
                  <Reveal
                    key={program.id}
                    delay={index * 100}
                    className={
                      isFeatured ? "md:col-span-2 lg:col-span-2" : "col-span-1"
                    }
                  >
                    <article
                      onClick={() => setSelectedProgram(program)}
                      className="group h-full bg-surface border border-divider hover:border-ristek-teal rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5 relative"
                    >
                      <div
                        className={`relative bg-ristek-deep overflow-hidden ${
                          isFeatured ? "h-64 sm:h-72" : "h-56"
                        }`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent z-10" />
                        <div className="absolute inset-0 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700 ease-out">
                          <ImageIcon className="w-16 h-16 text-surface/20" />
                        </div>
                        <div className="absolute top-4 left-4 z-20 text-xs font-mono font-extrabold text-surface bg-ristek-void/80 px-3 py-1 rounded-xs backdrop-blur-md group-hover:bg-ristek-gold group-hover:text-ristek-void transition-colors">
                          {program.number || `0${index + 1}`}
                        </div>
                        <div className="absolute top-4 right-4 z-20">
                          <span className="bg-ristek-gold text-ristek-void text-[10px] font-mono font-extrabold uppercase px-3 py-1 rounded-xs shadow-md">
                            {program.highlightTag}
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-6 right-6 z-20">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-ristek-gold block">
                            {program.department}
                          </span>
                          <h2
                            className={`font-extrabold text-surface leading-tight mt-0.5 ${
                              isFeatured ? "text-2xl sm:text-4xl" : "text-2xl"
                            }`}
                          >
                            {program.title}
                          </h2>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-surface relative">
                        <div className="space-y-3">
                          {program.fullName && (
                            <p className="text-xs font-editorial italic text-ristek-teal font-medium">
                              “{program.fullName}”
                            </p>
                          )}
                          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                            {program.summary}
                          </p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-divider/70 flex items-center justify-between text-xs font-mono font-bold text-ink group-hover:text-ristek-teal transition-colors">
                          <span>LIHAT DETAIL PROGRAM</span>
                          <span className="w-8 h-8 rounded-full bg-surface-muted group-hover:bg-ristek-deep group-hover:text-ristek-gold flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                        <div className="absolute bottom-0 left-0 w-0 h-1 bg-ristek-teal group-hover:w-full transition-all duration-500 ease-out" />
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {selectedProgram && (
        <ProgramDetailModal
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
        />
      )}
    </>
  );
}
