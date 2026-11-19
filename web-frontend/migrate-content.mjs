import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Data diekstrak dari ristek-data.txt
  const dataMigrasi = [
    // --- SITE CONFIG ---
    { page: "Global", key: "site_name", value: "Ristek FT UNNES" },
    { page: "Global", key: "short_name", value: "RISTEK FT" },
    { page: "Global", key: "cabinet_name", value: "Kabinet Lentera Ukhuwah" },
    { page: "Global", key: "hijri_year", value: "1447H / 1448H" },
    { page: "Global", key: "anniversary", value: "24 Tahun (Milad 12 Maret 2026)" },
    { page: "Global", key: "faculty", value: "Fakultas Teknik — Universitas Negeri Semarang" },
    { page: "Global", key: "mosque_base", value: "Masjid Salman Al-Farisi FT UNNES, Kampus Sekaran" },
    { page: "Global", key: "tagline", value: "Ruang Tumbuh Mahasiswa Muslim Fakultas Teknik" },
    
    // --- BERANDA ---
    { page: "Beranda", key: "hero_title", value: "BERTUMBUH DALAM ILMU. BERGERAK DALAM UKHUWAH." },
    { page: "Beranda", key: "hero_description", value: "Ruang tumbuh Mahasiswa Muslim Fakultas Teknik UNNES. Mengakar pada ilmu, teguh dalam iman, dan hangat dalam persaudaraan." },
    { page: "Beranda", key: "video_title", value: "Panggilan (2026)" },
    { page: "Beranda", key: "video_section_title", value: "Satu-satunya wadah pergerakan Islam di Fakultas Teknik UNNES." },
    { page: "Beranda", key: "video_section_desc", value: "Lebih dari sekadar kajian. Kami hadir sebagai ruang tumbuh mahasiswa muslim teknik untuk mengakar pada keilmuan, teguh dalam keimanan, dan hangat dalam persaudaraan." },
    
    // --- TENTANG ---
    { page: "Tentang", key: "hero_title", value: "Lebih dari sekadar organisasi. Rumah pergerakan mahasiswa muslim Teknik." },
    { page: "Tentang", key: "org_description", value: "Rohani Islam Teknik (Ristek) FT UNNES lahir dari kesadaran mahasiswa muslim Fakultas Teknik akan pentingnya ruang penjagaan iman dan intelektualitas di tengah padatnya aktivitas laboratorium, bengkel, dan perkuliahan keteknikan." },
    { page: "Tentang", key: "loc_description", value: "Berbasis kegiatan di Masjid Salman Al-Farisi FT UNNES, Kampus Sekaran, Ristek FT terus beregenerasi dari masa ke masa menjadi pusat pembinaan karakter, lingkar kajian keislaman, pemberdayaan kemuslimahan, hingga gerakan sosial kemanusiaan di lingkungan kampus." },
    { page: "Tentang", key: "cabinet_vision", value: "Menjadi wadah pergerakan mahasiswa muslim Fakultas Teknik UNNES yang mengakar pada keilmuan, kokoh dalam keimanan, dan terdepan menebar kebermanfaatan." },
    { page: "Tentang", key: "cabinet_mission_1", value: "Menyelenggarakan kaderisasi berjenjang dan berkelanjutan yang mencetak pemimpin muslim berintegritas di Fakultas Teknik." },
    { page: "Tentang", key: "cabinet_mission_2", value: "Menghadirkan syiar Islam kampus yang inklusif, kreatif, dan relevan melalui kajian rutin serta media digital." },
    { page: "Tentang", key: "cabinet_mission_3", value: "Mengoptimalkan pembinaan ruhiyah dan pemberdayaan kemuslimahan yang suportif bagi mahasiswi teknik." },
    { page: "Tentang", key: "cabinet_mission_4", value: "Memperluas dampak sosial lewat aksi kemanusiaan responsif serta penguatan kemandirian finansial berbasis ekonomi kreatif." },
    
    // --- PROGRAM ---
    { page: "Program", key: "hero_title", value: "JEJAK AKSI & KEBERMANFAATAN NYATA." },
    { page: "Program", key: "hero_desc", value: "Dari lingkar kajian keislaman, pembinaan kader berjenjang, pemberdayaan muslimah, hingga aksi sosial kemanusiaan dan kemandirian ekonomi kreatif di Fakultas Teknik UNNES." },
    
    // --- GALERI ---
    { page: "Galeri", key: "hero_title", value: "REKAM JEJAK & MEMORI GERAK." },
    { page: "Galeri", key: "hero_desc", value: "Setiap momen didokumentasikan utuh tanpa terpotong. Jelajahi pameran foto kegiatan kami serta akses pusat arsip Google Drive lintas kepengurusan." },
    
    // --- KONTAK & DONASI ---
    { page: "Kontak", key: "hero_title", value: "MARI BERKOLABORASI & BERSINERGI." },
    { page: "Kontak", key: "hero_desc", value: "Kami selalu terbuka untuk inisiatif baru, kerja sama media partner, hingga penyewaan alat kreatif. Temukan saluran komunikasi yang tepat atau kunjungi pusat kegiatan kami." },
    { page: "Donasi", key: "infaq_title", value: "Infaq Operasional Dakwah." },
    { page: "Donasi", key: "infaq_desc", value: "Dukung kelancaran program kerja rutin, kajian, dan pemeliharaan fasilitas pergerakan melalui rekening resmi atau pindai QRIS di bawah ini." },
    { page: "Donasi", key: "campaign_title", value: "Penggalangan Dana." },
    { page: "Donasi", key: "campaign_desc", value: "Salurkan bantuan terbaik Anda untuk program-program sosial, kemanusiaan, dan syiar insidental berikut ini." }
  ];

  console.log("Mulai migrasi 31 data konten utama ke TiDB...");
  let successCount = 0;

  for (const item of dataMigrasi) {
    const id = `${item.page}-${item.key}`.toLowerCase().replace(/[^a-z0-9]/g, "-");
    
    try {
      await prisma.pageContent.upsert({
        where: { id: id },
        update: { value: item.value },
        create: { 
          id: id, 
          page: item.page, 
          key: item.key, 
          value: item.value 
        }
      });
      console.log(`✅ [${item.page}] ${item.key}`);
      successCount++;
    } catch (err) {
      console.error(`❌ Gagal: [${item.page}] ${item.key} -`, err.message);
    }
  }

  console.log(`\n🎉 Selesai! Berhasil memigrasi ${successCount}/${dataMigrasi.length} data konten teks.`);
}

main()
  .catch((e) => {
    console.error("Fatal Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });