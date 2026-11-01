import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pengurus, SOTM & Inspiring Staff",
  description: "Struktur fungsionaris, apresiasi Staff of The Month (SOTM), dan Ristek Inspiring Staff PKM-PM 2026.",
};

export default function PengurusPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <header className="border-b-2 border-ristek-deep pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-ristek-teal">
          SUMBER DAYA & APRESIASI
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-ink mt-2">
          Fungsionaris, SOTM & Inspiring Staff
        </h1>
        <p className="text-base text-ink-muted max-w-2xl mt-3">
          Halaman penghormatan bagi para penggerak Ristek FT UNNES, penerima apresiasi Staff of The Month (SOTM), serta pencetak prestasi akademik.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-ristek-deep text-surface p-8 border-t-4 border-ristek-gold">
          <span className="bg-ristek-gold text-ristek-deep text-xs font-extrabold uppercase px-3 py-1 rounded-sm">
            Ristek Inspiring Staff
          </span>
          <h2 className="text-2xl font-bold mt-4">
            Apresiasi Capaian PKM-PM 2026
          </h2>
          <p className="text-base text-divider mt-2 leading-relaxed">
            Selamat dan sukses kepada pengurus Ristek FT UNNES yang berhasil membawa gagasan pengabdian masyarakat pada ajang Program Kreativitas Mahasiswa (PKM-PM) 2026.
          </p>
          <p className="text-xs font-mono text-ristek-gold mt-6">
            [Placeholder Nama & Prodi: Sesuaikan dengan poster Inspiring Staff PKM-PM 2026]
          </p>
        </div>

        <div className="bg-surface-muted text-ink p-8 border-t-4 border-ristek-deep">
          <span className="bg-ristek-deep text-ristek-gold text-xs font-extrabold uppercase px-3 py-1 rounded-sm">
            SOTM — Staff of The Month
          </span>
          <h2 className="text-2xl font-bold mt-4">
            Apresiasi Pengurus Terbaik Bulanan
          </h2>
          <p className="text-base text-ink-muted mt-2 leading-relaxed">
            Penghargaan bulanan bagi fungsionaris yang menunjukkan dedikasi, keaktifan, dan keteladanan terbaik dalam menjalankan program kerja Ristek FT UNNES.
          </p>
          <p className="text-xs font-mono text-ristek-teal mt-6">
            [Placeholder Daftar SOTM: Masukkan nama staf dan departemen sesuai poster SOTM]
          </p>
        </div>
      </section>

      <section className="border border-divider p-8 bg-surface">
        <h3 className="text-xl font-extrabold text-ink">
          Struktur Pengurus Harian & Departemen
        </h3>
        <p className="text-base text-ink-muted mt-2 leading-relaxed">
          Untuk menjaga keakuratan informasi publik, daftar nama pengurus inti dan kepala departemen tidak dikarang secara otomatis. Silakan isi struktur di bawah ini menggunakan SK Kepengurusan Ristek FT UNNES periode berjalan.
        </p>
      </section>
    </main>
  );
}