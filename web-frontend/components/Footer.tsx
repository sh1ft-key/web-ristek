export default function Footer() {
  const sotmList = [
    {
      role: "The Most Inspiring Staff",
      name: "Zulfa Khusniyah",
      dept: "Kepala Dept. Kaderisasi",
      achievement: "Lolos Pendanaan PKM-PM 2026",
    },
    {
      role: "Staff of Three Months (SOTM)",
      name: "Fungsionaris Terbaik",
      dept: "Dept. Syiar & Pelayanan Umat",
      achievement: "Dedikasi & Keaktifan Triwulan Terbaik",
    },
    {
      role: "Staff of Three Months (SOTM)",
      name: "Kader Inspiratif",
      dept: "Dept. Media & Informasi",
      achievement: "Kreativitas Publikasi & Syiar Digital",
    },
  ];

  const departments = [
    "Pengurus Harian (PH)",
    "Dept. Kaderisasi",
    "Dept. Syiar & Pelayanan Umat",
    "Dept. Kemuslimahan",
    "Dept. Media & Informasi",
    "Dept. Kemanusiaan & Sosial",
    "Dept. Ekonomi & Kewirausahaan",
  ];

  return (
    <>
      {/* Section Hall of Fame: SOTM & Inspiring Staff */}
      <section id="apresiasi" className="py-20 bg-ristek-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="px-3.5 py-1 rounded-md bg-ristek-gold text-ristek-dark font-extrabold text-xs uppercase tracking-wider">
              Apresiasi Fungsionaris
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3">
              SOTM &{" "}
              <span className="font-serif italic font-normal text-ristek-gold">
                The Most Inspiring
              </span>{" "}
              Staff
            </h2>
            <p className="text-sm text-ristek-mint/85 mt-2">
              Mengapresiasi dedikasi, kontribusi, dan prestasi terbaik pengurus Ristek FT UNNES.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sotmList.map((person, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center hover:border-ristek-gold transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-ristek-gold text-ristek-dark font-extrabold text-xl flex items-center justify-center mx-auto shadow-md border-4 border-white/30">
                  ★
                </div>
                <span className="inline-block mt-4 px-3 py-0.5 rounded-full bg-ristek-dark/70 text-ristek-gold text-[11px] font-bold">
                  {person.role}
                </span>
                <h3 className="text-xl font-extrabold text-white mt-2">
                  {person.name}
                </h3>
                <p className="text-xs text-ristek-mint font-medium mt-0.5">
                  {person.dept}
                </p>
                <div className="mt-4 pt-3 border-t border-white/15">
                  <span className="text-xs font-bold text-ristek-gold">
                    🏆 {person.achievement}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Struktur Departemen Kabinet Lentera Ukhuwah */}
      <section id="kabinet" className="py-16 bg-ristek-mint/50 border-t border-ristek-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-serif italic text-ristek-primary font-semibold">
            Mengenal Lebih Dekat
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ristek-dark mt-1">
            Departemen Kabinet Lentera Ukhuwah
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {departments.map((dept) => (
              <span
                key={dept}
                className="px-4 py-2.5 rounded-xl bg-white border border-ristek-primary/20 text-ristek-dark font-bold text-xs sm:text-sm shadow-2xs hover:bg-ristek-primary hover:text-white transition-colors"
              >
                {dept}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Utama */}
      <footer className="bg-ristek-dark text-white border-t-4 border-ristek-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-extrabold text-lg text-white">
                RISTEK FT UNNES
              </h3>
              <p className="font-serif italic text-ristek-gold text-sm">
                Kabinet Lentera Ukhuwah 2026
              </p>
              <p className="text-xs text-ristek-mint/80 mt-3 leading-relaxed">
                Lembaga Kerohanian Islam Fakultas Teknik Universitas Negeri Semarang.
                Gedung PKM Fakultas Teknik UNNES, Kampus Sekaran, Gunungpati, Semarang.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-sm text-ristek-gold uppercase tracking-wider">
                Program Utama
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-ristek-mint/85">
                <li>• PECIS (Pembuka Cakrawala Islam)</li>
                <li>• GERATIS (Gerakan Tilawah Kampus)</li>
                <li>• Muslimah Academy & Kajian Rutin</li>
                <li>• Ristek Peduli & Pekan Amal</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm text-ristek-gold uppercase tracking-wider">
                Media Sosial Resmi
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-ristek-mint/85">
                <li>• Instagram: @ristekftunnes</li>
                <li>• TikTok & YouTube: Ristek FT UNNES</li>
                <li>• Masjid Baitul Al-Alim FT UNNES</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-ristek-mint/60">
            © {new Date().getFullYear()} Ristek FT UNNES — Kabinet Lentera Ukhuwah. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}