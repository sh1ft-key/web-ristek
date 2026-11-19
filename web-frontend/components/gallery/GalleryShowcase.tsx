"use client";

import { useEffect, useMemo, useState } from "react";
import { Image as ImageIcon, Maximize2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import { GALLERY_PHOTOS } from "@/data/ristek-data";
import type { PageContent } from "@/lib/page-content";

const ITEMS_PER_PAGE = 12;

export default function GalleryShowcase({ content }: { content: PageContent }) {
  const allCategory = content.showcase_all_category || "SEMUA";
  const [activeCategory, setActiveCategory] = useState(allCategory);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(GALLERY_PHOTOS.map((photo) => photo.category))
    );
    return [allCategory, ...uniqueCategories];
  }, [allCategory]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === allCategory) {
      return GALLERY_PHOTOS;
    }
    return GALLERY_PHOTOS.filter(
      (photo) => photo.category === activeCategory
    );
  }, [activeCategory, allCategory]);

  const totalPages = Math.ceil(filteredPhotos.length / ITEMS_PER_PAGE);
  const pageStartIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPhotos = filteredPhotos.slice(
    pageStartIndex,
    currentPage * ITEMS_PER_PAGE
  );

  const currentPhoto =
    selectedPhotoIdx !== null
      ? filteredPhotos[selectedPhotoIdx] || null
      : null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedPhotoIdx === null) return;
      if (event.key === "Escape") setSelectedPhotoIdx(null);
      if (event.key === "ArrowRight") {
        setSelectedPhotoIdx((previous) =>
          previous !== null ? (previous + 1) % filteredPhotos.length : null
        );
      }
      if (event.key === "ArrowLeft") {
        setSelectedPhotoIdx((previous) =>
          previous !== null
            ? (previous - 1 + filteredPhotos.length) % filteredPhotos.length
            : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhotoIdx, filteredPhotos.length]);

  const changePhoto = (direction: -1 | 1) => {
    setSelectedPhotoIdx((previous) =>
      previous !== null
        ? (previous + direction + filteredPhotos.length) % filteredPhotos.length
        : null
    );
  };

  return (
    <>
      <section className="bg-surface py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-b border-divider">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight">
                  {content.showcase_section_title || "Galeri & Dokumentasi"}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setActiveCategory(category);
                        setSelectedPhotoIdx(null);
                        setCurrentPage(1);
                      }}
                      className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-ristek-deep text-ristek-gold shadow-md"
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

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {paginatedPhotos.map((photo, index) => (
              <Reveal
                key={photo.code}
                delay={index * 80}
                className="break-inside-avoid"
              >
                <article
                  onClick={() => setSelectedPhotoIdx(pageStartIndex + index)}
                  className="group bg-surface-muted border border-divider hover:border-ristek-teal rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
                >
                  <div className="relative w-full bg-ristek-deep overflow-hidden">
                    {photo.image ? (
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-auto block transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div
                        className={`w-full ${photo.previewAspect} bg-gradient-to-br from-ristek-deep via-ristek-void to-ristek-deep flex flex-col items-center justify-center p-6 text-center relative overflow-hidden`}
                      >
                        <ImageIcon className="w-12 h-12 text-surface/20 mb-2 transform group-hover:scale-110 transition-transform duration-500" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-surface/40">
                          {content.showcase_automatic_ratio_label || "RASIO OTOMATIS • "}
                          {photo.code}
                        </span>
                      </div>
                    )}

                    <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="w-9 h-9 rounded-full bg-ristek-void/80 text-ristek-gold border border-ristek-gold/40 flex items-center justify-center backdrop-blur-md shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 bg-surface space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                      <span className="bg-ristek-gold/25 text-ristek-deep font-extrabold uppercase px-2.5 py-0.5 rounded-xs">
                        {photo.category}
                      </span>
                      <span className="text-ink-muted uppercase">
                        {photo.date}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-ink group-hover:text-ristek-deep transition-colors leading-snug">
                      {photo.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          {totalPages > 1 && (
            <nav
              aria-label={content.pagination_navigation_label || "Navigasi halaman"}
              className="mt-10 flex items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
                className="rounded-xs border border-divider px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-ink transition-colors hover:border-ristek-teal hover:text-ristek-teal disabled:cursor-not-allowed disabled:opacity-40"
              >
                {content.pagination_previous_button || "Sebelumnya"}
              </button>
              <span className="text-xs font-mono text-ink-muted">
                {content.pagination_page_label || "Halaman"} {currentPage}{" "}
                {content.pagination_page_separator || "dari"} {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage === totalPages}
                className="rounded-xs border border-divider px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-ink transition-colors hover:border-ristek-teal hover:text-ristek-teal disabled:cursor-not-allowed disabled:opacity-40"
              >
                {content.pagination_next_button || "Selanjutnya"}
              </button>
            </nav>
          )}
        </div>
      </section>

      {currentPhoto && (
        <GalleryLightbox
          photo={currentPhoto}
          onClose={() => setSelectedPhotoIdx(null)}
          onPrevious={() => changePhoto(-1)}
          onNext={() => changePhoto(1)}
          content={content}
        />
      )}
    </>
  );
}
