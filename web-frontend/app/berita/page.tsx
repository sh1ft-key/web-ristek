import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/data/ristek-data";

export const metadata: Metadata = {
  title: "Berita & Publikasi",
  description: "Publikasi kegiatan, Ristek Inspiring Staff, SOTM, dan kabar terbaru Ristek FT UNNES.",
};

export default function BeritaPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="border-b-2 border-ristek-deep pb-8 mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-ristek-teal">
          JURNAL & PUBLIKASI
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-ink mt-2">
          Berita & Cerita Komunitas
        </h1>
      </header>

      <div className="divide-y divide-divider">
        {ARTICLES.map((article) => (
          <article key={article.slug} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3 space-y-1">
              <span className="inline-block bg-ristek-deep text-ristek-gold text-xs font-bold px-2.5 py-1 rounded-sm">
                {article.badge}
              </span>
              <p className="text-xs font-mono text-ink-muted pt-1">
                {article.dateLabel} • {article.category}
              </p>
            </div>
            <div className="lg:col-span-9 space-y-3">
              <h2 className="text-2xl font-extrabold text-ink">
                <Link href={`/berita/${article.slug}`} className="hover:text-ristek-teal transition-colors duration-200">
                  {article.title}
                </Link>
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {article.excerpt}
              </p>
              <Link
                href={`/berita/${article.slug}`}
                className="min-h-11 inline-flex items-center text-xs font-bold uppercase tracking-wider text-ristek-deep hover:text-ristek-teal border-b border-ristek-deep transition-colors duration-200"
              >
                Baca Artikel →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}