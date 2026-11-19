"use client";

import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

interface GalleryLightboxProps {
  photo: GalleryPhoto;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  content: PageContent;
}

export default function GalleryLightbox({
  photo,
  onClose,
  onPrevious,
  onNext,
  content,
}: GalleryLightboxProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-ristek-void/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div className="absolute top-5 left-6 right-6 flex items-center justify-between z-50">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
          {photo.code} • {photo.category}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={content.lightbox_close_label || "Tutup pratinjau foto"}
          className="w-11 h-11 rounded-full bg-surface/10 hover:bg-ristek-gold text-surface hover:text-ristek-void flex items-center justify-center transition-colors border border-surface/20"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPrevious();
        }}
        aria-label={content.lightbox_previous_label || "Foto sebelumnya"}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-surface/10 hover:bg-ristek-gold text-surface hover:text-ristek-void flex items-center justify-center transition-colors border border-surface/20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label={content.lightbox_next_label || "Foto selanjutnya"}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-surface/10 hover:bg-ristek-gold text-surface hover:text-ristek-void flex items-center justify-center transition-colors border border-surface/20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div
        onClick={(event) => event.stopPropagation()}
        className="max-w-5xl w-full flex flex-col items-center justify-center space-y-5"
      >
        {photo.image ? (
          <img
            src={photo.image}
            alt={photo.title}
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg border border-surface/15 shadow-2xl"
          />
        ) : (
          <div
            className={`w-full max-w-2xl ${photo.previewAspect} max-h-[65vh] bg-ristek-deep/60 rounded-xl border border-ristek-gold/30 flex flex-col items-center justify-center p-8`}
          >
            <ImageIcon className="w-20 h-20 text-surface/25 mb-3" />
            <span className="text-xs font-mono text-ristek-gold uppercase tracking-widest">
              {content.lightbox_original_ratio_label || "PRATINJAU RASIO ASLI"} ({photo.code})
            </span>
          </div>
        )}

        <div className="text-center max-w-2xl space-y-1.5">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-surface">
            {photo.title}
          </h3>
          <p className="text-sm text-surface/75">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
}
