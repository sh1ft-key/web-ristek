"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import DepartmentStaffSlider from "@/components/about/DepartmentStaffSlider";
import type { DepartmentStaffMember } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

type DepartmentItem = {
  id: string;
  name: string;
  alias: string;
  focus: string;
  headName: string;
  description: string;
  code: string | null;
  staff?: DepartmentStaffMember[];
};

export default function DepartmentsSection({
  content,
  departments,
}: {
  content: PageContent;
  departments: DepartmentItem[];
}) {
  const [openDeptIdx, setOpenDeptIdx] = useState<number | null>(0);

  const toggleDept = (index: number) => {
    setOpenDeptIdx((previous) => (previous === index ? null : index));
  };

  return (
    <section className="bg-surface-muted py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="w-full text-center">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                {content.departments_section_title || "Departemen Ristek FT UNNES"}
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          {departments.map((department, index) => {
            const isOpen = openDeptIdx === index;
            const deptCode =
              department.code ||
              `${String(index + 1).padStart(2, "0")}${content.departments_code_suffix || " / DEPT"}`;
            const deptDesc = department.description || department.focus;
            const staffMembers: DepartmentStaffMember[] = department.staff || [];

            return (
              <Reveal key={department.id} delay={index * 60}>
                <div
                  className={`rounded-xl border transition-all duration-500 overflow-hidden ${
                    isOpen
                      ? "bg-ristek-deep text-surface border-ristek-gold shadow-2xl"
                      : "bg-surface text-ink border-divider hover:border-ristek-teal"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleDept(index)}
                    aria-expanded={isOpen}
                    className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                      <span
                        className={`inline-flex items-center justify-center px-3 py-1 rounded-xs text-xs font-mono font-extrabold uppercase tracking-wider w-fit ${
                          isOpen
                            ? "bg-ristek-gold text-ristek-void"
                            : "bg-ristek-deep text-ristek-gold"
                        }`}
                      >
                        {deptCode}
                      </span>
                      <div>
                        <h3
                          className={`text-xl sm:text-2xl font-extrabold leading-snug ${
                            isOpen ? "text-surface" : "text-ink"
                          }`}
                        >
                          {department.name}
                        </h3>
                        {!isOpen && (
                          <p className="text-xs sm:text-sm text-ink-muted line-clamp-1 mt-1">
                            {department.alias} • {department.focus || deptDesc}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-ristek-gold text-ristek-void border-ristek-gold rotate-180"
                          : "border-divider text-ink"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-ristek-teal/30 space-y-8">
                        <div className="max-w-3xl space-y-2">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-ristek-gold">
                            {content.departments_task_label || "Tugas"}
                          </span>
                          <p className="text-sm sm:text-base text-surface/90 leading-relaxed">
                            {deptDesc}
                          </p>
                          {department.headName && department.headName !== "-" && (
                            <p className="text-sm text-surface/75">
                              Kepala Departemen: {department.headName}
                            </p>
                          )}
                        </div>

                        {staffMembers.length > 0 ? (
                          <DepartmentStaffSlider
                            deptName={department.name}
                            staffList={staffMembers}
                            content={content}
                          />
                        ) : (
                          <p className="text-sm text-surface/70">
                            Data anggota staf belum tersedia.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
