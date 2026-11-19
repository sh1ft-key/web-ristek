import Link from "next/link";
import { client } from "@/utils/sanity";

type Post = {
  _id: string;
  title: string;
  slug?: string;
  publishedAt?: string;
  category?: string;
};

// Data fallback otomatis jika dataset Sanity masih kosong saat pengembangan frontend
const FALLBACK_POSTS: Post[] = [
  {
    _id: "fallback-1",
    title: "Press Release: GERATIS (Gerakan Tilawah Kampus) di Gazebo FT UNNES",
    slug: "press-release-geratis",
    publishedAt: "Oktober 2026",
    category: "Syiar & Qur'ani",
  },
  {
    _id: "fallback-2",
    title: "Press Release: PECIS — Pembuka Cakrawala Islam Bersama Mahasiswa Baru",
    slug: "press-release-pecis",
    publishedAt: "Oktober 2026",
    category: "Kajian Islam",
  },
  {
    _id: "fallback-3",
    title: "Laporan Pertanggungjawaban Tengah Periode (LPJ TP) Kabinet Lentera Ukhuwah",
    slug: "lpj-tp-lentera-ukhuwah",
    publishedAt: "September 2026",
    category: "Organisasi",
  },
  {
    _id: "fallback-4",
    title: "Diskusi Gazebo Teknik: Kolaborasi RISTEK x BEM FT UNNES",
    slug: "diskusi-gazebo-teknik",
    publishedAt: "Maret 2026",
    category: "Diskusi",
  },
  {
    _id: "fallback-5",
    title: "SOTR (Sahur On The Road) & Pekan Amal Kemanusiaan",
    slug: "sotr-dan-pekan-amal",
    publishedAt: "Maret 2026",
    category: "Sosial",
  },
  {
    _id: "fallback-6",
    title: "Khotmil Qur'an & Pembagian Iftar Gebyar Ramadhan Teknik",
    slug: "khotmil-quran-ft-unnes",
    publishedAt: "Maret 2026",
    category: "Gebyar Ramadhan",
  },
];

export default async function PostList() {
  let posts: Post[] = [];

  try {
    posts = await client.fetch(`*[_type == "post"] | order(_createdAt desc)[0...6]{
      _id,
      title,
      "slug": slug.current
    }`);
  } catch (error) {
    console.error("Gagal mengambil data dari Sanity:", error);
  }

  const displayPosts = posts && posts.length > 0 ? posts : FALLBACK_POSTS;
  const isUsingFallback = !posts || posts.length === 0;

  return (
    <section id="press-release" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="font-serif italic text-lg text-ristek-tosca font-semibold">
              Press Release & Kabar Terkini
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ristek-dark mt-1">
              Jejak Langkah{" "}
              <span className="font-serif italic font-normal text-ristek-primary">
                Lentera Ukhuwah
              </span>
            </h2>
          </div>

          {isUsingFallback ? (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
              ⚡ Menampilkan Pratinjau Konten (Sanity Studio belum ada dokumen post)
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ristek-mint text-ristek-primary text-xs font-bold">
              ✓ Terhubung Live dengan Sanity CMS ({posts.length} Artikel)
            </span>
          )}
        </div>

        {/* Grid Kartu Bergaya Polaroid IG Ristek */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPosts.map((post, index) => {
            const rotationClass =
              index % 2 === 0
                ? "hover:-rotate-1"
                : "hover:rotate-1";

            return (
              <article
                key={post._id}
                className={`group bg-slate-50 rounded-2xl p-4 border border-slate-200/80 polaroid-shadow transition-all duration-300 hover:-translate-y-1.5 ${rotationClass} flex flex-col justify-between`}
              >
                <div>
                  {/* Bingkai Foto Polaroid */}
                  <div className="bg-white p-2.5 pb-5 rounded-lg shadow-xs border border-slate-100">
                    <div className="h-44 rounded bg-ristek-grid relative overflow-hidden flex flex-col items-center justify-center p-4 text-center">
                      <span className="font-serif italic text-xs text-ristek-gold">
                        Press Release
                      </span>
                      <p className="text-white font-extrabold text-base sm:text-lg line-clamp-2 mt-1 px-2">
                        {post.title}
                      </p>
                      <span className="mt-3 px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[10px] font-semibold">
                        {post.category || "Liputan Ristek"}
                      </span>
                    </div>
                    <p className="mt-2.5 text-center font-serif italic text-[11px] text-slate-500">
                      Fakultas Teknik UNNES • {post.publishedAt || "2026"}
                    </p>
                  </div>

                  {/* Judul Artikel */}
                  <h3 className="mt-4 text-lg font-extrabold text-ristek-dark group-hover:text-ristek-tosca transition-colors line-clamp-2 px-1">
                    {post.title}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between px-1">
                  <span className="text-xs font-medium text-slate-500">
                    @ristekftunnes
                  </span>
                  <Link
                    href={post.slug ? `/post/${post.slug}` : "#press-release"}
                    className="text-xs font-extrabold text-ristek-primary group-hover:text-ristek-amber transition-colors"
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}