export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-ristek-grid text-white pt-12 pb-24 lg:py-24 border-b-4 border-ristek-gold"
    >
      {/* Cahaya Gradasi Tosca di Background */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-ristek-tosca/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-ristek-gold/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri: Teks & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-ristek-gold animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-ristek-gold uppercase">
                Rohani Islam Fakultas Teknik UNNES
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Merajut Dakwah,{" "}
              <span className="block mt-1 font-serif italic font-normal text-ristek-gold">
                Lentera Ukhuwah
              </span>{" "}
              di Bumi Teknik.
            </h1>

            <p className="text-base sm:text-lg text-ristek-mint/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Wadah kolaborasi mahasiswa muslim Fakultas Teknik UNNES dalam syiar Islam,
              pengembangan akademik, aksi sosial kemanusiaan, dan ukhuwah yang inklusif.
            </p>

            {/* Tombol CTA */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#agenda"
                className="px-7 py-3.5 rounded-xl bg-ristek-gold hover:bg-ristek-amber text-ristek-dark font-extrabold text-sm sm:text-base shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Lihat Agenda Bulan Ini →
              </a>
              <a
                href="#press-release"
                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/25 backdrop-blur-sm transition-all"
              >
                Baca Press Release
              </a>
            </div>

            {/* Statistik Singkat */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/15 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ristek-gold">24+</p>
                <p className="text-xs text-ristek-mint/80">Tahun Mengabdi</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">7+</p>
                <p className="text-xs text-ristek-mint/80">Departemen Aktif</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ristek-gold">30+</p>
                <p className="text-xs text-ristek-mint/80">Program & Syiar</p>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kolase Polaroid & Sticky Note ala Feed IG */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px]">
            {/* Kartu Polaroid 1 (Belakang Kiri) */}
            <div className="w-60 sm:w-64 bg-white p-3 pb-6 rounded-sm polaroid-shadow -rotate-6 -translate-x-8 translate-y-4 hover:rotate-0 hover:z-30 transition-all duration-300">
              <div className="h-40 bg-gradient-to-br from-ristek-primary to-ristek-tosca rounded-xs flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
                <span className="font-serif italic text-xs text-ristek-gold">Press Release</span>
                <span className="font-extrabold text-xl text-white tracking-wider mt-1">
                  GERATIS
                </span>
                <span className="text-[11px] text-white/85 mt-1">
                  Gerakan Tilawah Kampus
                </span>
              </div>
              <p className="mt-3 text-center font-serif italic text-xs text-slate-700">
                Gazebo FT UNNES • Rutinan
              </p>
            </div>

            {/* Kartu Polaroid 2 (Utama Tengah) */}
            <div className="w-64 sm:w-72 bg-white p-3.5 pb-7 rounded-sm polaroid-shadow rotate-3 z-20 hover:rotate-0 hover:scale-105 transition-all duration-300">
              <div className="h-48 bg-gradient-to-tr from-ristek-dark via-ristek-primary to-ristek-tosca rounded-xs flex flex-col items-center justify-center p-4 text-center relative">
                <span className="px-2.5 py-0.5 rounded bg-ristek-gold text-ristek-dark font-bold text-[10px] uppercase tracking-wider">
                  Kajian Unggulan
                </span>
                <h3 className="font-serif text-3xl font-bold text-white mt-2 tracking-wide">
                  PECIS
                </h3>
                <p className="text-xs text-ristek-mint mt-1">
                  Pembuka Cakrawala Islam
                </p>
                <div className="mt-3 pt-2 border-t border-white/20 w-full text-[11px] text-ristek-gold">
                  Masjid Baitul Al-im FT UNNES
                </div>
              </div>
              <p className="mt-3 text-center font-bold text-xs text-ristek-dark tracking-wide">
                #KabinetLenteraUkhuwah
              </p>
            </div>

            {/* Sticky Note Kuning (H-1 Mecca Ristek style) */}
            <div className="absolute -bottom-4 right-2 sm:right-6 w-40 bg-amber-200 text-ristek-dark p-3.5 rounded-xs sticky-note-shadow -rotate-3 z-30 border-t-8 border-amber-300">
              <div className="w-3 h-3 rounded-full bg-red-600 mx-auto -mt-5 mb-1 shadow" />
              <p className="text-[10px] font-bold uppercase tracking-wider text-center text-amber-900">
                Ristek Reminder!
              </p>
              <p className="text-xl font-extrabold text-center my-0.5">H-1</p>
              <p className="text-[11px] font-semibold text-center bg-ristek-primary text-white rounded py-0.5 px-1">
                MECCA RISTEK
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}