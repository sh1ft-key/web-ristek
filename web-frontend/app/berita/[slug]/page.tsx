import { notFound } from "next/navigation";
import Link from "next/link";
import { ARTICLES } from "@/data/ristek-data";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function DetailBeritaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/berita"
        className="min-h-11 inline-flex items-center text-xs font-mono uppercase tracking-wider text-ristek-teal hover:underline"
      >
        ← Kembali ke Indeks Berita
      </Link>

      <header className="mt-4 pb-8 border-b border-divider space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-ristek-gold text-ristek-deep text-xs font-extrabold px-3 py-1 rounded-sm">
            {article.badge}
          </span>
          <span className="text-xs font-mono text-ink-muted">
            {article.category} • {article.dateLabel}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
          {article.title}
        </h1>
      </header>

      <div className="py-10 space-y-6 font-editorial text-lg text-ink leading-relaxed">
        {article.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}