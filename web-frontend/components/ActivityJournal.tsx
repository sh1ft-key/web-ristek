"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/ristek-data";

export default function ActivityJournal() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const currentItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <div>
      {/* Grid Editorial Asimetris dengan Reservasi Aspect Ratio (CLS < 0.1) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {GALLERY_ITEMS.map((item, idx) => (
          <figure
            key={item.id}
            tabIndex={0}
            role="button"
            aria-label={`Buka dokumentasi ${item.title}`}
            onClick={() => setSelectedIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedIndex(idx);
              }
            }}
            className={`${item.aspectClass} group relative bg-ristek-deep border border-divider overflow-hidden flex flex-col justify-between p-6 cursor-pointer text-left`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ristek-deep/85 to-ristek-teal/50 transition-transform duration-300 group-hover:scale-105" />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="bg-ristek-gold text-ristek-deep text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-sm">
                {item.category}
              </span>
              <span
                aria-hidden="true"
                className="min-w-11 min-h-11 rounded-sm bg-ink/60 text-surface flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity duration-200"
              >
                <Maximize2 className="w-4 h-4" />
              </span>
            </div>

            <div className="relative z-10 my-auto py-6 text-center border border-dashed border-ristek-gold/40 bg-ink/30 px-4">
              <p className="text-xs font-mono text-ristek-gold">
                [Aset Foto Dokumentasi]
              </p>
              <p className="text-xs text-surface-muted mt-1">
                {item.imagePlaceholderLabel}
              </p>
            </div>

            <figcaption className="relative z-10 pt-4 border-t border-ristek-teal">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-surface">{item.title}</h3>
                <span className="text-xs font-mono text-ristek-gold">{item.dateNote}</span>
              </div>
              <p className="text-sm text-divider mt-1 line-clamp-2">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Modal Lightbox Interaktif */}
      {currentItem && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          <div className="max-w-4xl w-full bg-ristek-deep border border-ristek-teal p-6 sm:p-8 relative">
            <div className="flex items-center justify-between pb-4 border-b border-ristek-teal gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-ristek-gold">
                  {currentItem.category} • {currentItem.dateNote}
                </span>
                <h3 className="text-xl font-bold text-surface mt-0.5">
                  {currentItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="min-w-11 min-h-11 inline-flex items-center justify-center text-surface hover:bg-ristek-teal rounded-sm transition-colors duration-200"
                aria-label="Tutup jendela dokumentasi"
              >
                <X aria-hidden="true" className="w-6 h-6" />
              </button>
            </div>

            <div className="my-6 aspect-video bg-ink border border-dashed border-ristek-gold/50 flex flex-col items-center justify-center p-6 text-center">
              <p className="text-sm font-mono text-ristek-gold mb-2">
                {currentItem.imagePlaceholderLabel}
              </p>
              <p className="text-sm text-divider max-w-md">
                Simpan foto dokumentasi asli dari Instagram @ristekftunnes ke dalam folder <code className="text-ristek-gold">public/images/</code>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-sm text-surface-muted">{currentItem.caption}</p>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  className="min-h-11 px-4 py-2 bg-ristek-teal hover:bg-ristek-mint text-surface text-xs font-bold inline-flex items-center gap-1.5 rounded-sm transition-colors duration-200"
                >
                  <ChevronLeft aria-hidden="true" className="w-4 h-4" /> Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="min-h-11 px-4 py-2 bg-ristek-teal hover:bg-ristek-mint text-surface text-xs font-bold inline-flex items-center gap-1.5 rounded-sm transition-colors duration-200"
                >
                  Selanjutnya <ChevronRight aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}