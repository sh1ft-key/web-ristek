"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import type { DepartmentStaffMember } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

interface DepartmentStaffSliderProps {
  deptName: string;
  staffList: DepartmentStaffMember[];
  content: PageContent;
}

export default function DepartmentStaffSlider({
  deptName,
  staffList,
  content,
}: DepartmentStaffSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = direction === "left" ? -300 : 300;
    sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
          {content.staff_heading_prefix || "Pengurus & Staff "}
          {deptName}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => slide("left")}
            aria-label={content.staff_previous_button_label || "Geser foto ke kiri"}
            className="w-9 h-9 rounded-full border border-ristek-gold/40 bg-ristek-void/60 text-surface hover:bg-ristek-gold hover:text-ristek-void flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => slide("right")}
            aria-label={content.staff_next_button_label || "Geser foto ke kanan"}
            className="w-9 h-9 rounded-full border border-ristek-gold/40 bg-ristek-void/60 text-surface hover:bg-ristek-gold hover:text-ristek-void flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {staffList.map((member) => (
          <div
            key={`${member.role}-${member.name}`}
            className="snap-start shrink-0 w-48 sm:w-56 aspect-[4/5] rounded-xl bg-ristek-void border border-ristek-teal/40 hover:border-ristek-gold overflow-hidden relative group/staff transition-all duration-300"
          >
            {member.image ? (
              <img
                src={member.image}
                alt={`${member.name} - ${member.role}`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/staff:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-surface/20">
                <ImageIcon className="h-10 w-10" aria-hidden="true" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ristek-void via-ristek-void/80 to-transparent px-4 pb-4 pt-12">
              <p className="font-bold text-surface leading-snug">{member.name}</p>
              <p className="mt-1 text-xs text-ristek-gold">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
