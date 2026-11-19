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
        {staffList.map((member, index) => (
          <div
            key={`${member.role}-${member.name}`}
            className="snap-start shrink-0 w-48 sm:w-56 aspect-[4/5] rounded-xl bg-ristek-void border border-ristek-teal/40 hover:border-ristek-gold overflow-hidden relative group/staff flex flex-col justify-end p-4 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/30 to-ristek-deep/50 z-10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-surface/20 group-hover/staff:scale-105 transition-transform duration-500">
              <ImageIcon className="w-10 h-10 mb-1" />
              <span className="text-[10px] font-mono uppercase tracking-widest">
                {content.staff_photo_label_prefix || "FOTO STAFF "}0{index + 1}
              </span>
            </div>

            <div className="relative z-20">
              <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-ristek-gold mb-0.5">
                {member.role}
              </span>
              <h4 className="text-sm sm:text-base font-extrabold text-surface leading-snug">
                {member.name}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
