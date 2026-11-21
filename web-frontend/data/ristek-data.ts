import { Briefcase, Camera, Users } from "lucide-react";

export const SITE_CONFIG = {
  name: "Ristek FT UNNES",
  shortName: "RISTEK FT",
  cabinetName: "Kabinet Lentera Ukhuwah",
  hijriYear: "1447H / 1448H",
  anniversary: "24 Tahun (Milad 12 Maret 2026)",
  faculty: "Fakultas Teknik — Universitas Negeri Semarang",
  mosqueBase: "Masjid Salman Al-Farisi FT UNNES, Kampus Sekaran",
  tagline: "Ruang Tumbuh Mahasiswa Muslim Fakultas Teknik",
  instagramUrl: "https://www.instagram.com/ristekftunnes/",
  instagramHandle: "@ristekftunnes",
  youtubeUrl: "https://youtube.com/@ristekftunnes",
  email: "ristekftunnes@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/QtQHuBMwFCTPkiQ66",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500.0!2d110.3994108086687!3d-7.048391428352963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708bddee3cc54d%3A0x274db94b915bb436!2sMasjid%20Salman%20Al-Farisi%20FT%20UNNES!5e0!3m2!1sid!2sid!4v1794910571823!5m2!1sid!2sid",
  recruitmentFormUrl:
    "https://docs.google.com/forms/u/0/?placeholder=open-recruitment-ristek-2026",
  mediaPartnerContactUrl: "https://www.instagram.com/ristekftunnes/",
};

export type SocialIconName = "instagram" | "youtube" | "tiktok" | "link";

export interface SocialLink {
  id: string;
  label: string;
  footerLabel?: string;
  url: string;
  icon?: SocialIconName;
  variant?: "instagram" | "youtube";
  description?: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: SITE_CONFIG.instagramUrl,
    icon: "instagram",
    variant: "instagram",
    description: SITE_CONFIG.instagramHandle,
  },
  {
    id: "youtube",
    label: "YouTube Official",
    footerLabel: "YouTube",
    url: SITE_CONFIG.youtubeUrl,
    icon: "youtube",
    variant: "youtube",
    description: "Video Profile & Dokumenter",
  },
  {
    id: "tiktok",
    label: "TikTok",
    url: "https://tiktok.com/@ristekftunnes",
    icon: "tiktok",
    description: "@ristekftunnes",
  },
];

export const PAGE_CONTENT = {
  beranda: {
    hero: {
      title: "BERTUMBUH DALAM ILMU. BERGERAK DALAM UKHUWAH.",
      description:
        "Ruang tumbuh Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada ilmu, teguh dalam iman, dan hangat dalam persaudaraan.",
      programButtonText: "Jelajahi Program",
    },
    videoProfile: {
      thumbnailUrl: "https://img.youtube.com/vi/orjlcto_I98/maxresdefault.jpg",
      thumbnailAlt: "Thumbnail Panggilan Short Movie",
      eyebrow: "OFFICIAL SHORT MOVIE",
      title: "Panggilan (2026)",
      embedUrl: "https://www.youtube.com/embed/orjlcto_I98?autoplay=1",
      embedTitle: "Video Profile Ristek FT UNNES",
      sectionTitle:
        "Satu-satunya wadah pergerakan Islam di Fakultas Teknik UNNES.",
      sectionDescription:
        "Lebih dari sekadar kajian. Kami hadir sebagai ruang tumbuh mahasiswa muslim teknik untuk mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan.",
      aboutLinkText: "Kenali Struktur & Departemen Kami",
    },
    latestPrograms: {
      title: "Program Terkini",
      viewMoreLine1: "Lihat",
      viewMoreLine2: "Program Lainnya",
    },
  },
  tentang: {
    hero: {
      title: "Lebih dari sekadar organisasi. Rumah pergerakan mahasiswa muslim Teknik.",
      organizationDescription:
        "Rohani Islam Teknik (Ristek) FT UNNES lahir dari kesadaran mahasiswa muslim Fakultas Teknik akan pentingnya ruang penjagaan iman dan intelektualitas di tengah padatnya aktivitas laboratorium, bengkel, dan perkuliahan keteknikan.",
      locationDescription:
        "Berbasis kegiatan di Masjid Salman Al-Farisi FT UNNES, Kampus Sekaran, Ristek FT terus beregenerasi dari masa ke masa menjadi pusat pembinaan karakter, lingkar kajian keislaman, pemberdayaan kemuslimahan, hingga gerakan sosial kemanusiaan di lingkungan kampus.",
    },
    cabinet: {
      visionLabel: "VISI",
      missionLabel: "MISI",
    },
    leadership: {
      sectionTitle: "Struktur Pengurus",
    },
    departments: {
      sectionTitle: "Departemen Ristek FT UNNES",
      codeSuffix: " / DEPT",
      taskLabel: "Tugas",
    },
    staff: {
      headingPrefix: "Pengurus & Staff ",
      previousButtonLabel: "Geser foto ke kiri",
      nextButtonLabel: "Geser foto ke kanan",
      photoLabelPrefix: "FOTO STAFF ",
    },
  },
  program: {
    hero: {
      title: "JEJAK AKSI & KEBERMANFAATAN NYATA.",
      description:
        "Dari lingkar kajian keislaman, pembinaan kader berjenjang, pemberdayaan muslimah, hingga aksi sosial kemanusiaan dan kemandirian ekonomi kreatif di Fakultas Teknik UNNES.",
    },
    catalog: {
      filterLabel: "Filter",
      allCategory: "SEMUA",
      searchPlaceholder: "Cari",
      clearSearchLabel: "Hapus pencarian",
      emptyTitle: "Program tidak ditemukan",
      emptyDescription:
        "Tidak ada program kerja yang cocok dengan kata kunci atau filter yang dipilih.",
      resetButton: "Reset Filter",
      detailsLabel: "LIHAT DETAIL PROGRAM",
    },
    agenda: {
      sectionTitle: "Kalender Agenda",
      nearestSchedule: "Jadwal Terdekat",
      time: "15.30 WIB — Selesai",
      openStatus: "Terbuka Umum",
    },
    detailModal: {
      closeLabel: "Tutup detail program",
      fullNameLabel: "NAMA LENGKAP PROGRAM",
      descriptionLabel: "DESKRIPSI & TUJUAN KEGIATAN",
      basePrefix: "Basis Pelaksanaan: ",
      closeButton: "Tutup Detail",
    },
  },
  galeri: {
    hero: {
      title: "REKAM JEJAK & MEMORI GERAK.",
      description:
        "Setiap momen didokumentasikan utuh tanpa terpotong. Jelajahi pameran foto kegiatan kami serta akses pusat arsip Google Drive lintas kepengurusan.",
    },
    archives: {
      sectionTitle: "Arsip Publik",
      openDriveLabel: "BUKA GOOGLE DRIVE",
    },
    showcase: {
      sectionTitle: "Galeri & Dokumentasi",
      allCategory: "SEMUA",
      automaticRatioLabel: "RASIO OTOMATIS • ",
    },
    lightbox: {
      closeLabel: "Tutup pratinjau foto",
      previousLabel: "Foto sebelumnya",
      nextLabel: "Foto selanjutnya",
      originalRatioLabel: "PRATINJAU RASIO ASLI",
    },
  },
  kontak: {
    hero: {
      title: "MARI BERKOLABORASI & BERSINERGI.",
      description:
        "Kami selalu terbuka untuk inisiatif baru, kerja sama media partner, hingga penyewaan alat kreatif. Temukan saluran komunikasi yang tepat atau kunjungi pusat kegiatan kami.",
    },
    location: {
      label: "PUSAT KEGIATAN & SEKRETARIAT",
      mapButton: "Google Maps",
      mapTitle: "Peta Lokasi Basecamp Ristek FT UNNES",
    },
    services: {
      sectionTitle: "Layanan",
    },
    social: {
      sectionTitle: "Terhubung dengan Kami",
      emailLabel: "Email Kelembagaan",
    },
  },
  donasi: {
    routine: {
      eyebrow: "INFAQ & KAS ORGANISASI",
      title: "Infaq Operasional Dakwah.",
      description:
        "Dukung kelancaran program kerja rutin, kajian, dan pemeliharaan fasilitas pergerakan melalui rekening resmi atau pindai QRIS di bawah ini.",
      qrisBadge: "SCAN QRIS",
      qrisPlaceholder: "GAMBAR QRIS",
      organizationName: "Ristek Peduli UNNES",
      acceptedPayments: "Menerima dari semua E-Wallet & Bank",
      bankTransferTitle: "Transfer Bank Resmi",
      bsiName: "BANK SYARIAH INDONESIA (BSI)",
      bsiAccount: "7123 4567 89",
      bsiCopyValue: "7123456789",
      bsiOwner: "a.n. Ristek Peduli / Bendahara",
      mandiriName: "BANK MANDIRI",
      mandiriAccount: "136 00 1234567 8",
      mandiriCopyValue: "1360012345678",
      mandiriOwner: "a.n. Ristek FT UNNES",
      copyButton: "Salin",
      copiedButton: "Disalin",
      confirmationButton: "Konfirmasi Donasi via WA",
      confirmationUrl:
        "https://wa.me/6281234567890?text=Assalamu'alaikum,%20saya%20ingin%20mengonfirmasi%20donasi/infaq...",
    },
    campaigns: {
      watermark: "CROWD",
      eyebrow: "KAMPANYE DONASI KHUSUS",
      title: "Penggalangan Dana.",
      description:
        "Salurkan bantuan terbaik Anda untuk program-program sosial, kemanusiaan, dan syiar insidental berikut ini.",
      collectedLabel: "Terkumpul: ",
      targetPrefix: "dari ",
      donateButton: "Donasi",
      shareButtonLabel: "Bagikan kampanye",
      whatsappUrlPrefix:
        "https://wa.me/6281234567890?text=Assalamu'alaikum,%20saya%20ingin%20berdonasi%20untuk%20kampanye:%20",
    },
  },
  shared: {
    joinCTA: {
      description:
        "Mari bergabung bersama keluarga besar Mahasiswa Muslim Fakultas Teknik UNNES",
      buttonText: "Daftar",
    },
    pagination: {
      navigationLabel: "Navigasi halaman",
      previousButton: "Sebelumnya",
      nextButton: "Selanjutnya",
      pageLabel: "Halaman",
      pageSeparator: "dari",
    },
    footer: {
      facultyLabel: "FAKULTAS TEKNIK UNNES",
      tagline:
        "“Mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan.”",
      officeLabel: "Sekretariat Ristek FT",
      campusAddress: "Kampus Timur UNNES, Sekaran, Gunungpati",
      email: "ristekft@gmail.com",
      exploreTitle: "Jelajahi",
      exploreLinks: [
        { href: "/", label: "Beranda" },
        { href: "/tentang", label: "Tentang Kami" },
        { href: "/program", label: "Program & Agenda" },
        { href: "/galeri", label: "Galeri & Arsip" },
      ],
      servicesTitle: "Layanan",
      serviceLinks: [
        { href: "/kontak", label: "Kontak Medpart" },
        { href: "/donasi", label: "Donasi QRIS" },
      ],
      socialTitle: "Sosial Media",
      copyright: "Hak Cipta Dilindungi.",
      managedBy: "Dikelola oleh Departemen Pelumat, Ekraf & Komdigi",
    },
  },
};

export const CONTACT_SERVICES = [
  {
    id: "humas",
    title: "Media Partner & Humas",
    department: "Dept. Komdigi",
    description:
      "Untuk pengajuan kerja sama media partner, studi banding, atau undangan kelembagaan.",
    icon: Users,
    waNumber: "6281234567890",
    waMessage:
      "Halo Admin Ristek FT UNNES, saya ingin berdiskusi terkait kerja sama / media partner...",
  },
  {
    id: "rental",
    title: "Ristek Open Rental",
    department: "Dept. Ekonomi Kreatif",
    description:
      "Penyewaan proyektor, kamera, HT, tripod, dan sound system untuk wilayah UNNES sekitarnya.",
    icon: Camera,
    waNumber: "6281234567891",
    waMessage:
      "Halo Admin Ekraf Ristek, saya ingin bertanya tentang penyewaan barang (Open Rental)...",
  },
  {
    id: "umum",
    title: "Layanan Umum & Mentoring",
    department: "Sekretariat & Pembinaan",
    description:
      "Informasi pendaftaran anggota, jadwal kajian, atau pertanyaan seputar kelompok mentoring.",
    icon: Briefcase,
    waNumber: "6281234567892",
    waMessage:
      "Assalamu'alaikum, saya ingin bertanya terkait kegiatan dan mentoring di Ristek FT UNNES...",
  },
];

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
  vision: "Menjadi wadah pergerakan mahasiswa muslim Fakultas Teknik UNNES yang mengakar pada keilmuan, kokoh dalam keimanan, dan terdepan menebar kebermanfaatan.",
  missions: [
    "Menyelenggarakan kaderisasi berjenjang dan berkelanjutan yang mencetak pemimpin muslim berintegritas di Fakultas Teknik.",
    "Menghadirkan syiar Islam kampus yang inklusif, kreatif, dan relevan melalui kajian rutin serta media digital.",
    "Mengoptimalkan pembinaan ruhiyah dan pemberdayaan kemuslimahan yang suportif bagi mahasiswi teknik.",
    "Memperluas dampak sosial lewat aksi kemanusiaan responsif serta penguatan kemandirian finansial berbasis ekonomi kreatif."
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
export interface DepartmentStaffMember {
  role: string;
  name: string;
  image?: string | null;
}

export interface RistekDepartment {
  id: string;
  name: string;
  alias: string;
  focus: string;
  headName: string;
  description: string;
  code?: string;
  staff?: DepartmentStaffMember[];
}

export const DEFAULT_DEPARTMENT_STAFF: {
  role: string;
  nameTemplate: string;
}[] = [
  { role: "Kepala Departemen", nameTemplate: "Kadep {department}" },
  { role: "Sekretaris Dept.", nameTemplate: "Sekdep {department}" },
  { role: "Staff Ahli", nameTemplate: "Anggota Staff 01" },
  { role: "Staff Ahli", nameTemplate: "Anggota Staff 02" },
  { role: "Staff Muda", nameTemplate: "Anggota Staff 03" },
  { role: "Staff Muda", nameTemplate: "Anggota Staff 04" },
];

// 3. ETALASE 8 DEPARTEMEN
// ============================================================================
export const DEPARTMENTS: RistekDepartment[] = [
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
  image?: string | null;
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

// ============================================================================
// 7. KAMPANYE DONASI / RISTEK PEDULI
// ============================================================================
export const DONATION_CAMPAIGNS = [
  {
    id: "karhutla-2026",
    title: "Ristek Peduli Bencana Karhutla",
    category: "Kemanusiaan",
    target: "Rp 10.000.000",
    collected: "Rp 7.500.000",
    progress: 75,
    deadline: "Berakhir dalam 5 Hari",
    image: "", // Placeholder foto kampanye
    description: "Penyaluran bantuan masker, obat-obatan, dan logistik untuk korban terdampak kabut asap akibat kebakaran hutan dan lahan.",
  },
  {
    id: "ramadhan-1447",
    title: "Tebar Buka & Sahur Ramadhan 1447H",
    category: "Syiar & Sosial",
    target: "Rp 15.000.000",
    collected: "Rp 4.500.000",
    progress: 30,
    deadline: "Berakhir dalam 20 Hari",
    image: "",
    description: "Program berbagi paket berbuka puasa dan sahur gratis untuk mahasiswa perantauan dan masyarakat sekitar area kampus.",
  },
  {
    id: "infaq-masjid",
    title: "Pemeliharaan Inventaris Masjid",
    category: "Fasilitas Ummat",
    target: "Rp 5.000.000",
    collected: "Rp 4.900.000",
    progress: 98,
    deadline: "Hampir Terpenuhi",
    image: "",
    description: "Pengadaan Al-Qur'an baru, mukena layak pakai, dan perbaikan sound system untuk kenyamanan ibadah di Masjid Salman Al-Farisi.",
  }
];