"use client";

import { useState } from "react";

export default function RistekPeduli() {
  const [showQrisModal, setShowQrisModal] = useState(false);

  return (
    <section id="peduli" className="py-20 bg-gradient-to-br from-ristek-dark via-ristek-primary to-ristek-tosca text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-serif italic text-ristek-gold text-lg">
            Kemanusiaan & Pengabdian
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Pojok Aksi: Ristek Peduli
          </h2>
          <p className="text-sm sm:text-base text-ristek-mint/90 mt-3">
            Salurkan infaq dan donasi terbaikmu untuk respon kebencanaan, Pekan Amal, dan program pengabdian masyarakat Fakultas Teknik UNNES.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Ristek Peduli / Donasi Bencana */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded bg-ristek-gold text-ristek-dark font-extrabold text-xs uppercase">
                Open Donasi Aktif
              </div>
              <h3 className="font-serif italic text-2xl sm:text-3xl font-bold mt-3 text-white">
                Ristek Peduli: Karhutla & Pekan Amal
              </h3>
              <p className="text-sm text-ristek-mint/90 mt-3 leading-relaxed">
                Mari bersama membantu saudara-saudara kita yang terdampak bencana kebakaran hutan dan lahan serta kegiatan santunan panti asuhan Pekan Amal Ristek FT UNNES.
              </p>

              <div className="mt-5 p-4 rounded-xl bg-ristek-dark/60 border border-white/10 space-y-1.5 text-xs sm:text-sm">
                <p className="font-semibold text-ristek-gold">Rekening & E-Wallet Donasi:</p>
                <p>• QRIS Terpadu Ristek Peduli</p>
                <p>• Dana / Shopeepay / Gopay (Konfirmasi via CP)</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowQrisModal(true)}
                className="px-6 py-3 rounded-xl bg-ristek-gold hover:bg-ristek-amber text-ristek-dark font-extrabold text-sm shadow-lg cursor-pointer transition-all"
              >
                📱 Tampilkan QRIS Donasi
              </button>
              <a
                href="https://instagram.com/ristekftunnes"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-all"
              >
                Konfirmasi WA / IG
              </a>
            </div>
          </div>

          {/* Card 2: Open Volunteer & Media Partner */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded bg-emerald-300 text-ristek-dark font-extrabold text-xs uppercase">
                Teknik Mengabdi
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-3 text-white">
                Open Volunteer & Media Partner
              </h3>
              <p className="text-sm text-ristek-mint/90 mt-3 leading-relaxed">
                Bergabunglah dalam gerakan aksi lapangan seperti Penanaman Mangrove, Ristek Mengajar & Bukber, maupun kolaborasi publikasi acara melalui Media Partner Ristek FT UNNES.
              </p>

              <ul className="mt-5 space-y-2 text-xs sm:text-sm text-ristek-mint">
                <li className="flex items-center gap-2">
                  <span className="text-ristek-gold font-bold">✓</span> Relawan Penanaman Mangrove & Aksi Lingkungan
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-ristek-gold font-bold">✓</span> Ristek Mengajar & Bakti Sosial
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-ristek-gold font-bold">✓</span> Kerjasama Media Partner Organisasi Kampus
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <a
                href="https://instagram.com/ristekftunnes"
                target="_blank"
                rel="noreferrer"
                className="inline-block px-6 py-3 rounded-xl bg-white text-ristek-dark hover:bg-ristek-mint font-extrabold text-sm shadow-lg transition-all"
              >
                Daftar Relawan / Ajukan Medpart →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Pop-up QRIS */}
      {showQrisModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="bg-white text-slate-900 rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl relative">
            <button
              onClick={() => setShowQrisModal(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              ✕
            </button>
            <span className="px-3 py-1 rounded bg-ristek-mint text-ristek-primary font-bold text-xs">
              RISTEK PEDULI FT UNNES
            </span>
            <h4 className="text-xl font-extrabold text-ristek-dark mt-2">
              Scan QRIS Donasi
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Mendukung semua aplikasi Mobile Banking & E-Wallet
            </p>

            {/* Placeholder Kotak QRIS */}
            <div className="my-5 mx-auto w-56 h-56 rounded-xl border-4 border-ristek-primary bg-slate-50 flex flex-col items-center justify-center p-4">
              <div className="w-36 h-36 border-2 border-dashed border-ristek-primary/50 rounded flex items-center justify-center text-xs text-slate-500 text-center p-2">
                [Ganti dengan gambar QRIS Ristek di folder public/]
              </div>
              <span className="mt-2 text-[11px] font-bold text-ristek-primary">
                NMID: RISTEK FT UNNES
              </span>
            </div>

            <p className="text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
              Setelah transfer, mohon lakukan konfirmasi wajib melalui narahubung resmi di Instagram{" "}
              <strong className="text-ristek-primary">@ristekftunnes</strong>.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}