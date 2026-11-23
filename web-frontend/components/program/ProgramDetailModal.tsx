"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { ProgramItem } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

interface ProgramDetailModalProps {
  program: ProgramItem;
  onClose: () => void;
  content: PageContent;
  mosqueBase?: string;
}

export default function ProgramDetailModal({
  program,
  onClose,
  content,
  mosqueBase,
}: ProgramDetailModalProps) {
  const [detailProgram, setDetailProgram] = useState(program);
  const [isLoadingDetails, setIsLoadingDetails] = useState(true);
  const [detailsError, setDetailsError] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProgramDetails() {
      try {
        const response = await fetch(`/api/programs/${program.id}`, {
          signal: controller.signal,
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Gagal memuat detail program.");
        }
        setDetailProgram(data);
      } catch (error) {
        if (controller.signal.aborted) return;
        setDetailsError(
          error instanceof Error
            ? error.message
            : "Gagal memuat detail program."
        );
      } finally {
        if (!controller.signal.aborted) setIsLoadingDetails(false);
      }
    }

    void loadProgramDetails();
    return () => controller.abort();
  }, [program.id]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-ristek-void/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="bg-surface text-ink border-2 border-ristek-gold max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl animate-fadeIn"
      >
        <div className="relative h-48 sm:h-56 bg-ristek-deep p-6 sm:p-8 flex flex-col justify-between">
          {detailProgram.image && (
            <img
              src={detailProgram.image}
              alt={detailProgram.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/40 to-transparent" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="bg-ristek-gold text-ristek-void text-xs font-mono font-extrabold uppercase px-3 py-1 rounded-xs">
              {detailProgram.highlightTag}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={content.detail_modal_close_label || "Tutup detail program"}
              className="w-9 h-9 rounded-full bg-ristek-void/80 text-surface hover:bg-ristek-gold hover:text-ristek-void flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative z-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold block">
              {detailProgram.department}
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-surface leading-tight mt-1">
              {detailProgram.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {detailProgram.fullName && (
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-1">
                {content.detail_modal_full_name_label || "NAMA LENGKAP PROGRAM"}
              </span>
              <p className="font-editorial italic text-lg text-ink">
                “{detailProgram.fullName}”
              </p>
            </div>
          )}

          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ristek-teal block mb-2">
              {content.detail_modal_description_label || "DESKRIPSI & TUJUAN KEGIATAN"}
            </span>
            {isLoadingDetails ? (
              <p className="text-sm text-ink-muted">Memuat detail program...</p>
            ) : detailsError ? (
              <p role="alert" className="text-sm text-red-600">
                {detailsError}
              </p>
            ) : (
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {detailProgram.details || detailProgram.summary}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-divider flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs font-mono text-ink-muted">
              {content.detail_modal_base_prefix || "Basis Pelaksanaan: "}
              <strong className="text-ink">
                {mosqueBase || "Masjid Salman Al-Farisi FT UNNES"}
              </strong>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 bg-ristek-deep hover:bg-ristek-teal text-surface text-xs font-mono font-extrabold uppercase tracking-wider px-6 py-3 rounded-xs transition-colors"
            >
              {content.detail_modal_close_button || "Tutup Detail"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
