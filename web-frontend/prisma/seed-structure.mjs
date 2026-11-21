import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const cabinet = {
  id: "main",
  name: "Lentera Ukhuwah",
  year: "2026",
  vision:
    "Menjadi wadah pergerakan mahasiswa muslim Fakultas Teknik UNNES yang mengakar pada keilmuan, kokoh dalam keimanan, dan terdepan menebar kebermanfaatan.",
  missions: [
    "Menyelenggarakan kaderisasi berjenjang dan berkelanjutan yang mencetak pemimpin muslim berintegritas di Fakultas Teknik.",
    "Menghadirkan syiar Islam kampus yang inklusif, kreatif, dan relevan melalui kajian rutin serta media digital.",
    "Mengoptimalkan pembinaan ruhiyah dan pemberdayaan kemuslimahan yang suportif bagi mahasiswi teknik.",
    "Memperluas dampak sosial lewat aksi kemanusiaan responsif serta penguatan kemandirian finansial berbasis ekonomi kreatif.",
  ],
};

const management = [
  {
    role: "Mas'ul (Ketua Umum)",
    name: "Rasyad Fatih Rabbani",
    major: "Fakultas Teknik UNNES",
    quote: "Bergerak dengan ilmu, memimpin dengan keteladanan.",
    image: "/images/placeholder-masul.jpg",
    groupName: "top",
  },
  {
    role: "Wamas'ul (Wakil Ketua)",
    name: "Kemaludin Yoga Pratama",
    major: "Fakultas Teknik UNNES",
    quote: "Membersamai setiap langkah, memastikan arah tetap lurus.",
    image: "/images/placeholder-wamasul.jpg",
    groupName: "top",
  },
  {
    role: "Koordinator Akhwat (Korwat)",
    name: "Aisyah Nadhifah",
    major: "Fakultas Teknik UNNES",
    quote: "Menjaga kehormatan dakwah muslimah, menguatkan dari dalam.",
    image: "/images/placeholder-korwat.jpg",
    groupName: "top",
  },
  {
    role: "Sekretaris Umum 1 & 2",
    name: "Risna Melani & Diah Ayu Ningtyas",
    major: "Pengurus Inti",
    quote: "Merawat memori organisasi, menata roda administrasi.",
    image: "/images/placeholder-sekum.jpg",
    groupName: "core",
  },
  {
    role: "Bendahara Umum 1 & 2",
    name: "Lulu Fauziah & Asma Nur Azizah",
    major: "Pengurus Inti",
    quote: "Mengelola amanah umat dengan transparan dan berkah.",
    image: "/images/placeholder-bendum.jpg",
    groupName: "core",
  },
];

const departments = [
  {
    name: "Manajemen Internal Organisasi",
    alias: "MIO",
    focus: "Soliditas & Apresiasi",
    headName: "-",
    description:
      "Penjagaan soliditas internal, evaluasi LPJ Tengah Periode (LPJ TP), dan apresiasi Staff of Three Months (SOTM).",
  },
  {
    name: "Departemen Kaderisasi",
    alias: "Kader",
    focus: "Regenerasi Kader",
    headName: "-",
    description:
      "Penyelenggara PKMIT 1, 2, dan 3, Training for Trainer (TFT) 2.0, MECCA RISTEK, serta SIMABA FT.",
  },
  {
    name: "Departemen Syiar",
    alias: "Syiar",
    focus: "Kajian & Syiar Kreatif",
    headName: "-",
    description:
      "Penggerak kajian PECIS (Pembuka Cakrawala Islam), DIRTEK (Diskusi Ristek), dan syiar kreatif kampus.",
  },
  {
    name: "Departemen Kemuslimahan",
    alias: "Muslimah",
    focus: "Wadah Pemberdayaan",
    headName: "-",
    description:
      "Wadah Muslimah Academy, Series Bincang di Ruang Perempuan, dan Saluran Kemuslimahan FT UNNES.",
  },
  {
    name: "Departemen Pembinaan",
    alias: "Bina",
    focus: "Mentoring & Al-Qur'an",
    headName: "-",
    description:
      "Pengelolaan Grand Opening Mentoring, GERATIS (Gerakan Tilawah Al-Qur'an), Kabata, dan Tabata.",
  },
  {
    name: "Departemen Pelayanan Umat",
    alias: "Pelumat",
    focus: "Sosial Kemanusiaan",
    headName: "-",
    description:
      "Aksi Ristek Peduli (Karhutla Indonesia), RI-CYCLE (donasi barang layak pakai), Pekan Amal, dan Ristek Mengajar.",
  },
  {
    name: "Departemen Ekonomi Kreatif",
    alias: "Ekraf",
    focus: "Kemandirian Dana",
    headName: "-",
    description:
      "Layanan kemandirian organisasi melalui Ristek Open Rental (proyektor, sound system, kamera, HT, tripod).",
  },
  {
    name: "Departemen Komunikasi & Digital",
    alias: "Komdigi",
    focus: "Visual & Relasi",
    headName: "-",
    description:
      "Pengelolaan branding visual Lentera Ukhuwah, Video Profile, Ristek Reminder bulanan, dan relasi Media Partner.",
  },
];

async function main() {
  const existingCabinet = await prisma.cabinet.findUnique({
    where: { id: cabinet.id },
  });
  if (!existingCabinet) {
    await prisma.cabinet.create({
      data: {
        id: cabinet.id,
        name: cabinet.name,
        year: cabinet.year,
        vision: cabinet.vision,
        missions: {
          create: cabinet.missions.map((content, sortOrder) => ({
            content,
            sortOrder,
          })),
        },
      },
    });
  }

  for (const [sortOrder, person] of management.entries()) {
    const existing = await prisma.management.findFirst({
      where: { role: person.role, name: person.name },
    });
    if (!existing) {
      await prisma.management.create({ data: { ...person, sortOrder } });
    }
  }

  for (const [sortOrder, department] of departments.entries()) {
    const existing = await prisma.department.findFirst({
      where: { name: department.name },
    });
    if (!existing) {
      await prisma.department.create({ data: { ...department, sortOrder } });
    }
  }

  const [cabinetCount, managementCount, departmentCount] = await Promise.all([
    prisma.cabinet.count(),
    prisma.management.count(),
    prisma.department.count(),
  ]);
  console.log(
    `Seed struktur selesai: ${cabinetCount} kabinet, ${managementCount} pengurus, ${departmentCount} departemen.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
