export const SITE_CONFIG = {
  name: "Ristek FT UNNES",
  shortName: "RISTEK FT",
  cabinetName: "Kabinet Lentera Ukhuwah",
  hijriYear: "1447H / 1448H",
  anniversary: "24 Tahun (Milad 12 Maret 2026)",
  faculty: "Fakultas Teknik — Universitas Negeri Semarang",
  mosqueBase: "Masjid Baitul Al-Fikri FT UNNES, Kampus Sekaran",
  tagline: "Ruang Tumbuh Mahasiswa Muslim Fakultas Teknik",
  instagramUrl: "https://www.instagram.com/ristekftunnes/",
  instagramHandle: "@ristekftunnes",
  recruitmentFormUrl:
    "https://docs.google.com/forms/u/0/?placeholder=open-recruitment-ristek-2026",
  mediaPartnerContactUrl: "https://www.instagram.com/ristekftunnes/",
};

// ============================================================================
// IDENTITAS KABINET
// ============================================================================
// ============================================================================
// 1. IDENTITAS KABINET
// ============================================================================
export const CABINET_INFO = {
  name: "Lentera Ukhuwah",
  year: "2026",
  hijriYear: "1447H / 1448H",
  grandNarrative: "Menyalakan lentera keilmuan, memperkokoh pondasi keimanan, dan menghangatkan ikatan ukhuwah bagi seluruh sivitas akademika muslim Fakultas Teknik UNNES.",
  philosophy: "Lentera melambangkan cahaya petunjuk dan harapan di tengah zaman yang dinamis, sementara Ukhuwah adalah energi persaudaraan yang memastikan tidak ada satu pun kader yang tertinggal dalam perjalanan dakwah ini.",
  logoUrl: "/images/logo-kabinet.png",
  // Tambahkan Visi Misi Kabinet di sini:
  vision: "Menjadi wadah pembinaan dan pergerakan mahasiswa muslim Fakultas Teknik UNNES yang profesional, berkarakter Islami, dan unggul dalam menebar kebermanfaatan.",
  missions: [
    "Menyelenggarakan sistem pembinaan karakter (kaderisasi) yang berjenjang, komprehensif, dan berkelanjutan.",
    "Mengoptimalkan peran masjid kampus sebagai pusat ibadah, diskusi intelektual, dan perajut ukhuwah mahasiswa.",
    "Membangun pelayanan sosial dan kemanusiaan yang responsif terhadap dinamika kampus dan masyarakat.",
    "Menjalin sinergi dan kolaborasi strategis dengan birokrasi, lembaga kemahasiswaan, dan alumni Fakultas Teknik.",
    "Mewujudkan kemandirian finansial organisasi melalui unit usaha dan pengelolaan ekonomi kreatif yang profesional."
  ]
};

// ============================================================================
// 2. STRUKTUR PIMPINAN (BPH) - Format Instagram Feed
// ============================================================================
export const LEADERSHIP_CORE = [
  {
    id: "masul",
    role: "Mas'ul (Ketua Umum)",
    name: "Rasyad Fatih Rabbani",
    major: "Fakultas Teknik UNNES", // Lengkapi jurusannya nanti
    quote: "Bergerak dengan ilmu, memimpin dengan keteladanan.",
    image: "/images/placeholder-masul.jpg",
    group: "top", // Muncul di baris paling atas
  },
  {
    id: "wamasul",
    role: "Wamas'ul (Wakil Ketua)",
    name: "Kemaludin Yoga Pratama",
    major: "Fakultas Teknik UNNES",
    quote: "Membersamai setiap langkah, memastikan arah tetap lurus.",
    image: "/images/placeholder-wamasul.jpg",
    group: "top",
  },
  {
    id: "korwat",
    role: "Koordinator Akhwat (Korwat)",
    name: "Aisyah Nadhifah",
    major: "Fakultas Teknik UNNES",
    quote: "Menjaga kehormatan dakwah muslimah, menguatkan dari dalam.",
    image: "/images/placeholder-korwat.jpg",
    group: "top",
  },
  {
    id: "sekum",
    role: "Sekretaris Umum 1 & 2",
    name: "Risna Melani & Diah Ayu Ningtyas",
    major: "Pengurus Inti",
    quote: "Merawat memori organisasi, menata roda administrasi.",
    image: "/images/placeholder-sekum.jpg",
    group: "core", // Muncul di baris kedua
  },
  {
    id: "bendum",
    role: "Bendahara Umum 1 & 2",
    name: "Lulu Fauziah & Asma Nur Azizah",
    major: "Pengurus Inti",
    quote: "Mengelola amanah umat dengan transparan dan berkah.",
    image: "/images/placeholder-bendum.jpg",
    group: "core",
  },
];

// ============================================================================
// 3. ETALASE 8 DEPARTEMEN
// ============================================================================
export const DEPARTMENTS = [
  {
    id: "mio",
    name: "Manajemen Internal Organisasi",
    alias: "MIO",
    focus: "Soliditas & Apresiasi",
    headName: "-", // Isi dengan nama Kadep jika ada
    description: "Penjagaan soliditas internal, evaluasi LPJ Tengah Periode (LPJ TP), dan apresiasi Staff of Three Months (SOTM).",
  },
  {
    id: "kaderisasi",
    name: "Departemen Kaderisasi",
    alias: "Kader",
    focus: "Regenerasi Kader",
    headName: "-",
    description: "Penyelenggara PKMIT 1, 2, dan 3, Training for Trainer (TFT) 2.0, MECCA RISTEK, serta SIMABA FT.",
  },
  {
    id: "syiar",
    name: "Departemen Syiar",
    alias: "Syiar",
    focus: "Kajian & Syiar Kreatif",
    headName: "-",
    description: "Penggerak kajian PECIS (Pembuka Cakrawala Islam), DIRTEK (Diskusi Ristek), dan syiar kreatif kampus.",
  },
  {
    id: "kemuslimahan",
    name: "Departemen Kemuslimahan",
    alias: "Muslimah",
    focus: "Wadah Pemberdayaan",
    headName: "-",
    description: "Wadah Muslimah Academy, Series Bincang di Ruang Perempuan, dan Saluran Kemuslimahan FT UNNES.",
  },
  {
    id: "pembinaan",
    name: "Departemen Pembinaan",
    alias: "Bina",
    focus: "Mentoring & Al-Qur'an",
    headName: "-",
    description: "Pengelolaan Grand Opening Mentoring, GERATIS (Gerakan Tilawah Al-Qur'an), Kabata, dan Tabata.",
  },
  {
    id: "pelumat",
    name: "Departemen Pelayanan Umat",
    alias: "Pelumat",
    focus: "Sosial Kemanusiaan",
    headName: "-",
    description: "Aksi Ristek Peduli (Karhutla Indonesia), RI-CYCLE (donasi barang layak pakai), Pekan Amal, dan Ristek Mengajar.",
  },
  {
    id: "ekraf",
    name: "Departemen Ekonomi Kreatif",
    alias: "Ekraf",
    focus: "Kemandirian Dana",
    headName: "-",
    description: "Layanan kemandirian organisasi melalui Ristek Open Rental (proyektor, sound system, kamera, HT, tripod).",
  },
  {
    id: "komdigi",
    name: "Departemen Komunikasi & Digital",
    alias: "Komdigi",
    focus: "Visual & Relasi",
    headName: "-",
    description: "Pengelolaan branding visual Lentera Ukhuwah, Video Profile, Ristek Reminder bulanan, dan relasi Media Partner.",
  },
];

export interface ProgramItem {
  number: string;
  id: string;
  title: string;
  fullName: string;
  department: string;
  summary: string;
  details: string;
  highlightTag: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    number: "01",
    id: "pecis-dirtek",
    title: "PECIS & DIRTEK",
    fullName: "Pembuka Cakrawala Islam & Diskusi Ristek",
    department: "Departemen Syiar",
    summary:
      "Kajian keislaman rutin di Masjid Baitul Al-Fikri FT UNNES (seperti tema 'Sentuh Iman' bersama Ustadz Zaidan Al-Hafidz) serta ruang dialektika mahasiswa teknik melalui DIRTEK.",
    details:
      "Terbuka untuk seluruh mahasiswa umum guna menyegarkan iman dan mendiskusikan persoalan umat serta kehidupan kampus.",
    highlightTag: "Masjid Baitul Al-Fikri FT",
  },
  {
    number: "02",
    id: "pkmit-simaba",
    title: "PKMIT 1–3, TFT 2.0 & SIMABA FT",
    fullName: "Kaderisasi Berjenjang & Penyambutan Maba Muslim FT",
    department: "Departemen Kaderisasi",
    summary:
      "Rangkaian pelatihan kepemimpinan PKMIT 1, PKMIT 2 (Gelombang 1 & 2), PKMIT 3 (23–25 Okt 2026), Training for Trainer 2.0, MECCA RISTEK, hingga penyambutan Maba jalur SNBP, SNBT, dan Mandiri.",
    details:
      "Mencetak kader pemimpin muslim teknik yang tangguh sekaligus mendampingi adaptasi mahasiswa baru di LKBSO EXPO FT UNNES.",
    highlightTag: "Kaderisasi & Maba",
  },
  {
    number: "03",
    id: "muslimah-academy",
    title: "Muslimah Academy & Ruang Perempuan",
    fullName: "Pemberdayaan & Lingkar Belajar Mahasiswi Muslimah FT",
    department: "Departemen Kemuslimahan",
    summary:
      "Mencakup kajian rutin Muslimah Academy, Series Bincang di Ruang Perempuan ('Gaul tapi Taat, Emang Bisa?'), kampanye Muslimah Untouchable Feeling, dan Saluran WhatsApp Kemuslimahan.",
    details:
      "Hadir secara luring maupun daring (Zoom Meeting) untuk mempererat ukhuwah dan keilmuan mahasiswi muslimah teknik.",
    highlightTag: "Khusus Muslimah FT",
  },
  {
    number: "04",
    id: "geratis-mentoring",
    title: "GERATIS & Mentoring",
    fullName: "Gerakan Tilawah Al-Qur'an & Pembinaan Rutin",
    department: "Departemen Pembinaan",
    summary:
      "Menghidupkan interaksi bersama Al-Qur'an lewat GERATIS, Grand Opening Mentoring di gedung E12–E11 FT UNNES, serta Khotmil Qur'an pada momentum Dies Natalis ke-61 UNNES.",
    details:
      "Menjaga kebiasaan tilawah dan halaqah pembinaan ruhiyah di tengah padatnya jadwal kuliah dan praktikum.",
    highlightTag: "Al-Qur'an & Halaqah",
  },
  {
    number: "05",
    id: "ristek-peduli-ricycle",
    title: "Ristek Peduli & RI-CYCLE",
    fullName: "Donasi Kemanusiaan QRIS, Lingkungan & Pengabdian",
    department: "Departemen Pelayanan Umat",
    summary:
      "Penyaluran donasi QRIS untuk bencana seperti Karhutla Indonesia, program RI-CYCLE (donasi pakaian, buku, dan barang layak pakai), Pekan Amal, serta Ristek Mengajar & Bukber.",
    details:
      "Wujud kepedulian sosial mahasiswa Fakultas Teknik untuk masyarakat sekitar dan kelestarian lingkungan.",
    highlightTag: "QRIS Donasi & Sosial",
  },
  {
    number: "06",
    id: "gebyar-ramadhan-ekraf",
    title: "Gebyar Ramadhan Teknik (GRT) & Open Rental",
    fullName: "Kolaborasi Akbar Ramadhan & Kemandirian Ekraf",
    department: "Lintas Departemen & Ekonomi Kreatif",
    summary:
      "Semarak Ramadhan 1447 H melalui Kare x Muse, Kabata, Tabata, SOTR (RISTEK x BEM FT), dan Diskusi Gazebo Teknik, didukung unit usaha Ristek Open Rental serta layanan Media Partner.",
    details:
      "Menghubungkan syiar kolaboratif lintas lembaga di Fakultas Teknik dengan kemandirian finansial organisasi.",
    highlightTag: "Kolaborasi & Ekraf",
  },
];

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  dateLabel: string;
  excerpt: string;
  content: string[];
  featured?: boolean;
  badge?: string;
}

export const ARTICLES: ArticleItem[] = [
  {
    slug: "zulfa-khusniyah-inspiring-staff-pkm-pm-2026",
    title: "The Most Inspiring Staff: Zulfa Khusniyah Lolos Pendanaan PKM-PM 2026",
    category: "Departemen Kaderisasi",
    dateLabel: "Penghargaan 2026",
    badge: "The Most Inspiring Staff",
    featured: true,
    excerpt:
      "Apresiasi tertinggi bagi Zulfa Khusniyah (Staff Departemen Kaderisasi Kabinet Lentera Ukhuwah) atas keberhasilannya meraih pendanaan PKM-PM 2026.",
    content: [
      "Melalui rubrik The Most Inspiring Staff, Ristek FT UNNES Kabinet Lentera Ukhuwah memberikan apresiasi kepada Zulfa Khusniyah dari Departemen Kaderisasi yang berhasil lolos pendanaan Program Kreativitas Mahasiswa Pengabdian kepada Masyarakat (PKM-PM) 2026.",
      "Capaian ini membuktikan bahwa keaktifan mengurus dakwah dan kaderisasi di Fakultas Teknik dapat berjalan beriringan dengan prestasi akademik dan pengabdian masyarakat tingkat nasional.",
    ],
  },
  {
    slug: "press-release-pecis-sentuh-iman-ustadz-zaidan",
    title: "Press Release PECIS: 'Sentuh Iman' Bersama Ustadz Zaidan Al-Hafidz di Masjid Baitul Al-Fikri",
    category: "Departemen Syiar",
    dateLabel: "22 Oktober 2026",
    badge: "Press Release PECIS",
    excerpt:
      "Pelaksanaan kajian Pembuka Cakrawala Islam (PECIS) pada Kamis sore hingga Maghrib di Masjid Baitul Al-Fikri FT UNNES untuk menumbuhkan kembali semangat beribadah.",
    content: [
      "Kamis, 22 Oktober 2026, Departemen Syiar Ristek FT UNNES kembali menggelar kajian Pembuka Cakrawala Islam (PECIS) bertajuk 'Sentuh Iman: Menyentuh Kembali Iman dan Menumbuhkan Kembali Semangat Beribadah'.",
      "Bertempat di Masjid Baitul Al-Fikri FT UNNES mulai pukul 15.45 WIB hingga waktu Maghrib, kegiatan ini menghadirkan Ustadz Zaidan Al-Hafidz dan diikuti dengan antusias oleh mahasiswa Fakultas Teknik.",
    ],
  },
  {
    slug: "barakallahu-fiikum-peserta-pkmit-3-2026",
    title: "Barakallahu Fiikum: Tuntasnya Rangkaian Kaderisasi PKMIT 3 Ristek FT UNNES",
    category: "Departemen Kaderisasi",
    dateLabel: "23–25 Oktober 2026",
    badge: "PKMIT 3",
    excerpt:
      "Selamat kepada seluruh peserta Pelatihan Kepemimpinan Mahasiswa Islam Teknik (PKMIT) 3 yang telah mengikuti rangkaian pembinaan selama tiga hari penuh.",
    content: [
      "Setelah sukses menyelenggarakan PKMIT 1, PKMIT 2 Gelombang 1 (9–10 Mei 2026), PKMIT 2 Gelombang 2 (23–24 Mei 2026), dan Training for Trainer 2.0 (27–28 Juni 2026), Ristek FT UNNES menuntaskan pelaksanaan PKMIT 3 pada 23–25 Oktober 2026.",
      "Semoga ilmu dan ukhuwah yang terbangun menjadi bekal kepemimpinan yang amanah bagi keberlanjutan dakwah di Fakultas Teknik.",
    ],
  },
  {
    slug: "sidang-lpj-tengah-periode-lentera-ukhuwah",
    title: "Press Release LPJ Tengah Periode (LPJ TP) & SOTM (Staff of Three Months) Lentera Ukhuwah",
    category: "Manajemen Internal Organisasi",
    dateLabel: "Oktober 2026",
    badge: "LPJ TP & SOTM",
    excerpt:
      "Evaluasi paruh periode kepengurusan Ristek 1447H/1448H sekaligus pemberian apresiasi Staff of Three Months (SOTM) kepada fungsionaris terbaik.",
    content: [
      "Kabinet Lentera Ukhuwah menyelenggarakan forum Laporan Pertanggungjawaban Tengah Periode (LPJ TP) sebagai wujud transparansi dan evaluasi capaian seluruh departemen.",
      "Bersamaan dengan evaluasi berkala ini, diumumkan pula penerima penghargaan SOTM (Staff of Three Months) bagi para pengurus yang konsisten menjaga amanah selama tiga bulan berjalan.",
    ],
  },
];

export interface AgendaItem {
  id: string;
  dateNumber: string;
  monthLabel: string;
  title: string;
  category: string;
  locationNote: string;
  edition: string;
}

export const AGENDAS: AgendaItem[] = [
  {
    id: "agenda-pkmit-3",
    dateNumber: "23–25",
    monthLabel: "OKT 2026",
    title: "Pelaksanaan PKMIT 3 Ristek FT UNNES",
    category: "Departemen Kaderisasi",
    locationNote: "Fakultas Teknik UNNES • Kaderisasi Tingkat Lanjut",
    edition: "Ristek Reminder — October Edition",
  },
  {
    id: "agenda-pecis-okt",
    dateNumber: "22",
    monthLabel: "OKT 2026",
    title: "PECIS (Pembuka Cakrawala Islam): 'Sentuh Iman'",
    category: "Departemen Syiar",
    locationNote: "15.45 WIB–Maghrib • Masjid Baitul Al-Fikri FT UNNES (Ustadz Zaidan Al-Hafidz)",
    edition: "Ristek Reminder — October Edition",
  },
  {
    id: "agenda-muslimah-academy",
    dateNumber: "16",
    monthLabel: "OKT 2026",
    title: "Muslimah Academy: Ruang Belajar Muslimah FT",
    category: "Departemen Kemuslimahan",
    locationNote: "19.30–21.30 WIB • Online via Zoom Meeting",
    edition: "Ristek Reminder — October Edition",
  },
  {
    id: "agenda-mecca-ristek",
    dateNumber: "26–29",
    monthLabel: "SEP 2026",
    title: "MECCA RISTEK & Sidang LPJ Tengah Periode (LPJ TP)",
    category: "Internal & Kaderisasi",
    locationNote: "Kampus Sekaran FT UNNES • Kabinet Lentera Ukhuwah",
    edition: "Ristek Reminder — September Edition",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  dateNote: string;
  caption: string;
  aspectClass: string;
  imagePlaceholderLabel: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Press Release PECIS: Pembuka Cakrawala Islam",
    category: "Departemen Syiar",
    dateNote: "22 Oktober 2026",
    caption: "Suasana kajian PECIS di Masjid Baitul Al-Fikri FT UNNES bersama Ustadz Zaidan Al-Hafidz.",
    aspectClass: "md:col-span-7 aspect-[16/10]",
    imagePlaceholderLabel: "Foto Press Release PECIS 22 Okt 2026 (/public/images/pecis-okt.jpg)",
  },
  {
    id: "gal-2",
    title: "Peserta PKMIT 3 & TFT 2.0",
    category: "Departemen Kaderisasi",
    dateNote: "23–25 Oktober 2026",
    caption: "Dokumentasi kebersamaan peserta PKMIT 3, PKMIT 2 Gelombang 1 & 2, serta Training for Trainer 2.0.",
    aspectClass: "md:col-span-5 aspect-[4/4]",
    imagePlaceholderLabel: "Foto Barakallahu Fiikum PKMIT 3 (/public/images/pkmit3.jpg)",
  },
  {
    id: "gal-3",
    title: "GERATIS (Gerakan Tilawah Al-Qur'an) & DIRTEK",
    category: "Pembinaan & Syiar",
    dateNote: "Oktober 2026",
    caption: "Potret lingkar tilawah Al-Qur'an GERATIS dan Diskusi Ristek (DIRTEK) di lingkungan Fakultas Teknik.",
    aspectClass: "md:col-span-5 aspect-[4/3]",
    imagePlaceholderLabel: "Foto Press Release GERATIS & DIRTEK (/public/images/geratis.jpg)",
  },
  {
    id: "gal-4",
    title: "Studi Banding RISTEK x KIFS & SOTR BEM FT",
    category: "Relasi & Kolaborasi",
    dateNote: "1447H / 2026",
    caption: "Kunjungan studi banding bersama KIFS serta aksi Sahur On The Road (SOTR) kolaborasi RISTEK x BEM FT.",
    aspectClass: "md:col-span-7 aspect-[16/9]",
    imagePlaceholderLabel: "Foto Studi Banding RISTEK x KIFS (/public/images/stuban-kifs.jpg)",
  },
];

export interface GalleryPhoto {
  code: string;
  title: string;
  category: string;
  date: string;
  caption: string;
  image?: string;
  previewAspect: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    code: "DOC-01",
    title: "Sahur on the Road Ristek x BEM FT",
    category: "Kolaborasi",
    date: "Ramadhan 1447H",
    caption:
      "Aksi berbagi santap sahur dan perajut ukhuwah lintas lembaga kemahasiswaan Fakultas Teknik UNNES.",
    previewAspect: "aspect-[16/10]",
  },
  {
    code: "DOC-02",
    title: "Kajian PECIS: Sentuh Iman",
    category: "Syiar",
    date: "Maret 2026",
    caption:
      "Lingkar kajian rutin Pembuka Cakrawala Islam bersama mahasiswa muslim lintas jurusan di Masjid Baitul Al-Fikri.",
    previewAspect: "aspect-[4/5]",
  },
  {
    code: "DOC-03",
    title: "Penyaluran Ristek Peduli & RI-CYCLE",
    category: "Pelumat",
    date: "Februari 2026",
    caption:
      "Penggalangan donasi kemanusiaan dan pengumpulan barang layak pakai dari sivitas akademika Teknik.",
    previewAspect: "aspect-[4/3]",
  },
  {
    code: "DOC-04",
    title: "Barakallahu Fiikum PKMIT 3",
    category: "Kaderisasi",
    date: "Januari 2026",
    caption:
      "Pelatihan Kepemimpinan Mahasiswa Islam Teknik tingkat lanjut sebagai kawah candradimuka kader Ristek.",
    previewAspect: "aspect-[3/4]",
  },
  {
    code: "DOC-05",
    title: "Grand Opening Mentoring FT",
    category: "Pembinaan",
    date: "Februari 2026",
    caption:
      "Pembukaan kelompok mentoring keislaman mahasiswa baru Fakultas Teknik UNNES.",
    previewAspect: "aspect-[16/9]",
  },
  {
    code: "DOC-06",
    title: "Muslimah Academy: Ruang Perempuan",
    category: "Kemuslimahan",
    date: "Maret 2026",
    caption:
      "Diskusi kemuslimahan dan peningkatan kapasitas mahasiswi muslimah teknik.",
    previewAspect: "aspect-square",
  },
];

// ============================================================================
// 6. ARSIP DRIVE / DATABASE KABINET
// ============================================================================
export const DRIVE_ARCHIVES = [
  {
    id: "arsip-2026",
    year: "2026",
    cabinetName: "Lentera Ukhuwah",
    type: "Kabinet Berjalan",
    description:
      "Arsip aktif surat-menyurat, proposal kegiatan, dokumentasi agenda bulanan, dan press release periode berjalan.",
    link: "https://drive.google.com",
  },
  {
    id: "arsip-2025",
    year: "2025",
    cabinetName: "Sinergi Karya",
    type: "Arsip Demisioner",
    description: "Kumpulan LPJ, Surat Menyurat, Proposal, dan Dokumentasi Mentah kegiatan selama periode 2025.",
    link: "https://drive.google.com/drive/u/0/folders/contoh-link-2025",
  },
  {
    id: "arsip-2024",
    year: "2024",
    cabinetName: "Inspirasi Madani",
    type: "Arsip Demisioner",
    description: "Database terpadu Kabinet Inspirasi Madani, mencakup administrasi MIO dan media publikasi Komdigi.",
    link: "https://drive.google.com/drive/u/0/folders/contoh-link-2024",
  },
  {
    id: "arsip-2023",
    year: "2023",
    cabinetName: "Titik Kumpul",
    type: "Arsip Demisioner",
    description: "Dokumentasi program kerja unggulan, notulensi syuro, dan laporan keuangan bendahara.",
    link: "https://drive.google.com/drive/u/0/folders/contoh-link-2023",
  },
  {
    id: "arsip-2022",
    year: "2022",
    cabinetName: "Langkah Harmoni",
    type: "Arsip Demisioner",
    description: "Arsip transisi pasca-pandemi, meliputi SOP organisasi dan cetak biru kaderisasi Ristek FT.",
    link: "https://drive.google.com/drive/u/0/folders/contoh-link-2022",
  },
];