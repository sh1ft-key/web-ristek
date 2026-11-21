const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const programs = [
  {
    number: "01",
    title: "PECIS & DIRTEK",
    fullName: "Pembuka Cakrawala Islam & Diskusi Ristek",
    department: "Departemen Syiar",
    summary: "Kajian keislaman rutin di Masjid Baitul Al-Fikri FT UNNES (seperti tema 'Sentuh Iman' bersama Ustadz Zaidan Al-Hafidz) serta ruang dialektika mahasiswa teknik melalui DIRTEK.",
    details: "Terbuka untuk seluruh mahasiswa umum guna menyegarkan iman dan mendiskusikan persoalan umat serta kehidupan kampus.",
    highlightTag: "Masjid Baitul Al-Fikri FT",
  },
  {
    number: "02",
    title: "PKMIT 1–3, TFT 2.0 & SIMABA FT",
    fullName: "Kaderisasi Berjenjang & Penyambutan Maba Muslim FT",
    department: "Departemen Kaderisasi",
    summary: "Rangkaian pelatihan kepemimpinan PKMIT 1, PKMIT 2 (Gelombang 1 & 2), PKMIT 3 (23–25 Okt 2026), Training for Trainer 2.0, MECCA RISTEK, hingga penyambutan Maba jalur SNBP, SNBT, dan Mandiri.",
    details: "Mencetak kader pemimpin muslim teknik yang tangguh sekaligus mendampingi adaptasi mahasiswa baru di LKBSO EXPO FT UNNES.",
    highlightTag: "Kaderisasi & Maba",
  },
  {
    number: "03",
    title: "Muslimah Academy & Ruang Perempuan",
    fullName: "Pemberdayaan & Lingkar Belajar Mahasiswi Muslimah FT",
    department: "Departemen Kemuslimahan",
    summary: "Mencakup kajian rutin Muslimah Academy, Series Bincang di Ruang Perempuan ('Gaul tapi Taat, Emang Bisa?'), kampanye Muslimah Untouchable Feeling, dan Saluran WhatsApp Kemuslimahan.",
    details: "Hadir secara luring maupun daring (Zoom Meeting) untuk mempererat ukhuwah dan keilmuan mahasiswi muslimah teknik.",
    highlightTag: "Khusus Muslimah FT",
  },
  {
    number: "04",
    title: "GERATIS & Mentoring",
    fullName: "Gerakan Tilawah Al-Qur'an & Pembinaan Rutin",
    department: "Departemen Pembinaan",
    summary: "Menghidupkan interaksi bersama Al-Qur'an lewat GERATIS, Grand Opening Mentoring di gedung E12–E11 FT UNNES, serta Khotmil Qur'an pada momentum Dies Natalis ke-61 UNNES.",
    details: "Menjaga kebiasaan tilawah dan halaqah pembinaan ruhiyah di tengah padatnya jadwal kuliah dan praktikum.",
    highlightTag: "Al-Qur'an & Halaqah",
  },
  {
    number: "05",
    title: "Ristek Peduli & RI-CYCLE",
    fullName: "Donasi Kemanusiaan QRIS, Lingkungan & Pengabdian",
    department: "Departemen Pelayanan Umat",
    summary: "Penyaluran donasi QRIS untuk bencana seperti Karhutla Indonesia, program RI-CYCLE (donasi pakaian, buku, dan barang layak pakai), Pekan Amal, serta Ristek Mengajar & Bukber.",
    details: "Wujud kepedulian sosial mahasiswa Fakultas Teknik untuk masyarakat sekitar dan kelestarian lingkungan.",
    highlightTag: "QRIS Donasi & Sosial",
  },
  {
    number: "06",
    title: "Gebyar Ramadhan Teknik (GRT) & Open Rental",
    fullName: "Kolaborasi Akbar Ramadhan & Kemandirian Ekraf",
    department: "Lintas Departemen & Ekonomi Kreatif",
    summary: "Semarak Ramadhan 1447 H melalui Kare x Muse, Kabata, Tabata, SOTR (RISTEK x BEM FT), dan Diskusi Gazebo Teknik, didukung unit usaha Ristek Open Rental serta layanan Media Partner.",
    details: "Menghubungkan syiar kolaboratif lintas lembaga di Fakultas Teknik dengan kemandirian finansial organisasi.",
    highlightTag: "Kolaborasi & Ekraf",
  },
];

const agendas = [
  { dateNumber: "23–25", monthLabel: "OKT 2026", title: "Pelaksanaan PKMIT 3 Ristek FT UNNES", category: "Departemen Kaderisasi", locationNote: "Fakultas Teknik UNNES • Kaderisasi Tingkat Lanjut", edition: "Ristek Reminder — October Edition" },
  { dateNumber: "22", monthLabel: "OKT 2026", title: "PECIS (Pembuka Cakrawala Islam): 'Sentuh Iman'", category: "Departemen Syiar", locationNote: "15.45 WIB–Maghrib • Masjid Baitul Al-Fikri FT UNNES (Ustadz Zaidan Al-Hafidz)", edition: "Ristek Reminder — October Edition" },
  { dateNumber: "16", monthLabel: "OKT 2026", title: "Muslimah Academy: Ruang Belajar Muslimah FT", category: "Departemen Kemuslimahan", locationNote: "19.30–21.30 WIB • Online via Zoom Meeting", edition: "Ristek Reminder — October Edition" },
  { dateNumber: "26–29", monthLabel: "SEP 2026", title: "MECCA RISTEK & Sidang LPJ Tengah Periode (LPJ TP)", category: "Internal & Kaderisasi", locationNote: "Kampus Sekaran FT UNNES • Kabinet Lentera Ukhuwah", edition: "Ristek Reminder — September Edition" },
];

const galleryPhotos = [
  { code: "DOC-01", title: "Sahur on the Road Ristek x BEM FT", category: "Kolaborasi", date: "Ramadhan 1447H", caption: "Aksi berbagi santap sahur dan perajut ukhuwah lintas lembaga kemahasiswaan Fakultas Teknik UNNES.", previewAspect: "aspect-[16/10]" },
  { code: "DOC-02", title: "Kajian PECIS: Sentuh Iman", category: "Syiar", date: "Maret 2026", caption: "Lingkar kajian rutin Pembuka Cakrawala Islam bersama mahasiswa muslim lintas jurusan di Masjid Baitul Al-Fikri.", previewAspect: "aspect-[4/5]" },
  { code: "DOC-03", title: "Penyaluran Ristek Peduli & RI-CYCLE", category: "Pelumat", date: "Februari 2026", caption: "Penggalangan donasi kemanusiaan dan pengumpulan barang layak pakai dari sivitas akademika Teknik.", previewAspect: "aspect-[4/3]" },
  { code: "DOC-04", title: "Barakallahu Fiikum PKMIT 3", category: "Kaderisasi", date: "Januari 2026", caption: "Pelatihan Kepemimpinan Mahasiswa Islam Teknik tingkat lanjut sebagai kawah candradimuka kader Ristek.", previewAspect: "aspect-[3/4]" },
  { code: "DOC-05", title: "Grand Opening Mentoring FT", category: "Pembinaan", date: "Februari 2026", caption: "Pembukaan kelompok mentoring keislaman mahasiswa baru Fakultas Teknik UNNES.", previewAspect: "aspect-[16/9]" },
  { code: "DOC-06", title: "Muslimah Academy: Ruang Perempuan", category: "Kemuslimahan", date: "Maret 2026", caption: "Diskusi kemuslimahan dan peningkatan kapasitas mahasiswi muslimah teknik.", previewAspect: "aspect-square" },
];

const archives = [
  { year: "2026", cabinetName: "Lentera Ukhuwah", type: "Kabinet Berjalan", description: "Arsip aktif surat-menyurat, proposal kegiatan, dokumentasi agenda bulanan, dan press release periode berjalan.", link: "https://drive.google.com" },
  { year: "2025", cabinetName: "Sinergi Karya", type: "Arsip Demisioner", description: "Kumpulan LPJ, Surat Menyurat, Proposal, dan Dokumentasi Mentah kegiatan selama periode 2025.", link: "https://drive.google.com/drive/u/0/folders/contoh-link-2025" },
  { year: "2024", cabinetName: "Inspirasi Madani", type: "Arsip Demisioner", description: "Database terpadu Kabinet Inspirasi Madani, mencakup administrasi MIO dan media publikasi Komdigi.", link: "https://drive.google.com/drive/u/0/folders/contoh-link-2024" },
];

const campaigns = [
  { title: "Ristek Peduli Bencana Karhutla", category: "Kemanusiaan", target: 10000000, collected: 7500000, progress: 75, deadline: "Berakhir dalam 5 Hari", description: "Penyaluran bantuan masker, obat-obatan, dan logistik untuk korban terdampak kabut asap akibat kebakaran hutan dan lahan." },
  { title: "Tebar Buka & Sahur Ramadhan 1447H", category: "Syiar & Sosial", target: 15000000, collected: 4500000, progress: 30, deadline: "Berakhir dalam 20 Hari", description: "Program berbagi paket berbuka puasa dan sahur gratis untuk mahasiswa perantauan dan masyarakat sekitar area kampus." },
  { title: "Pemeliharaan Inventaris Masjid", category: "Fasilitas Ummat", target: 5000000, collected: 4900000, progress: 98, deadline: "Hampir Terpenuhi", description: "Pengadaan Al-Qur'an baru, mukena layak pakai, dan perbaikan sound system untuk kenyamanan ibadah di Masjid Salman Al-Farisi." },
];

const siteConfig = [
  ["name", "Ristek FT UNNES"],
  ["faculty", "Fakultas Teknik — Universitas Negeri Semarang"],
  ["mapsUrl", "https://maps.app.goo.gl/QtQHuBMwFCTPkiQ66"],
  ["mapsEmbedUrl", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500.0!2d110.3994108086687!3d-7.048391428352963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708bddee3cc54d%3A0x274db94b915bb436!2sMasjid%20Salman%20Al-Farisi%20FT%20UNNES!5e0!3m2!1sid!2sid!4v1794910571823!5m2!1sid!2sid"],
  ["mosqueBase", "Masjid Salman Al-Farisi FT UNNES, Kampus Sekaran"],
  ["email", "ristekftunnes@gmail.com"],
  ["recruitmentFormUrl", "https://docs.google.com/forms/u/0/?placeholder=open-recruitment-ristek-2026"],
];

const socialLinks = [
  { label: "Instagram", url: "https://www.instagram.com/ristekftunnes/", icon: "instagram", variant: "instagram", description: "@ristekftunnes" },
  { label: "YouTube Official", footerLabel: "YouTube", url: "https://youtube.com/@ristekftunnes", icon: "youtube", variant: "youtube", description: "Video Profile & Dokumenter" },
  { label: "TikTok", url: "https://tiktok.com/@ristekftunnes", icon: "tiktok", description: "@ristekftunnes" },
];

const contactServices = [
  { title: "Media Partner & Humas", department: "Dept. Komdigi", description: "Untuk pengajuan kerja sama media partner, studi banding, atau undangan kelembagaan.", icon: "users", waNumber: "6281234567890", waMessage: "Halo Admin Ristek FT UNNES, saya ingin berdiskusi terkait kerja sama / media partner..." },
  { title: "Ristek Open Rental", department: "Dept. Ekonomi Kreatif", description: "Penyewaan proyektor, kamera, HT, tripod, dan sound system untuk wilayah UNNES sekitarnya.", icon: "camera", waNumber: "6281234567891", waMessage: "Halo Admin Ekraf Ristek, saya ingin bertanya tentang penyewaan barang (Open Rental)..." },
  { title: "Layanan Umum & Mentoring", department: "Sekretariat & Pembinaan", description: "Informasi pendaftaran anggota, jadwal kajian, atau pertanyaan seputar kelompok mentoring.", icon: "briefcase", waNumber: "6281234567892", waMessage: "Assalamu'alaikum, saya ingin bertanya terkait kegiatan dan mentoring di Ristek FT UNNES..." },
];

async function main() {
  for (const program of programs) {
    const existing = await prisma.program.findFirst({ where: { title: program.title } });
    if (existing) {
      await prisma.program.update({ where: { id: existing.id }, data: program });
    } else {
      await prisma.program.create({ data: program });
    }
  }

  for (const agenda of agendas) {
    const existing = await prisma.agenda.findFirst({ where: { title: agenda.title } });
    if (existing) {
      await prisma.agenda.update({ where: { id: existing.id }, data: agenda });
    } else {
      await prisma.agenda.create({ data: agenda });
    }
  }

  for (const photo of galleryPhotos) {
    const existing = await prisma.galleryPhoto.findUnique({ where: { code: photo.code } });
    if (existing) await prisma.galleryPhoto.update({ where: { id: existing.id }, data: photo });
    else await prisma.galleryPhoto.create({ data: photo });
  }

  for (const archive of archives) {
    const existing = await prisma.driveArchive.findFirst({ where: { year: archive.year } });
    if (existing) await prisma.driveArchive.update({ where: { id: existing.id }, data: archive });
    else await prisma.driveArchive.create({ data: archive });
  }

  for (const campaign of campaigns) {
    const existing = await prisma.campaign.findFirst({ where: { title: campaign.title } });
    if (existing) await prisma.campaign.update({ where: { id: existing.id }, data: { ...campaign, isActive: true } });
    else await prisma.campaign.create({ data: { ...campaign, isActive: true } });
  }

  for (const [key, value] of siteConfig) {
    const existing = await prisma.siteConfig.findUnique({ where: { key } });
    if (existing) await prisma.siteConfig.update({ where: { key }, data: { value } });
    else await prisma.siteConfig.create({ data: { id: `site-${key}`, key, value } });
  }

  for (const social of socialLinks) {
    const existing = await prisma.socialLink.findFirst({ where: { label: social.label } });
    if (existing) await prisma.socialLink.update({ where: { id: existing.id }, data: social });
    else await prisma.socialLink.create({ data: social });
  }

  for (const service of contactServices) {
    const existing = await prisma.contactService.findFirst({ where: { title: service.title } });
    if (existing) await prisma.contactService.update({ where: { id: existing.id }, data: service });
    else await prisma.contactService.create({ data: service });
  }

  console.log(`Seed selesai: ${programs.length} program, ${agendas.length} agenda, ${galleryPhotos.length} foto, ${archives.length} arsip, ${campaigns.length} kampanye, ${socialLinks.length} sosial, ${contactServices.length} layanan.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
