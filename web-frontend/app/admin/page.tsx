import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import {
  Users,
  CalendarDays,
  ImageIcon,
  Megaphone,
  ArrowUpRight,
  Plus,
  MapPin,
  Tag,
  Settings,
  AlertTriangle,
} from "lucide-react";
import { prisma } from "@/lib/prisma";

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// 1. Komponen utama langsung merender Suspense boundary
export default function AdminDashboard() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}

// 2. Loading skeleton sementara data TiDB dimuat
function DashboardSkeleton() {
  return (
    <div className="space-y-6 pb-8 animate-pulse">
      <div className="h-10 w-56 rounded-lg bg-slate-200" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 rounded-xl bg-slate-200" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 h-72 rounded-xl bg-slate-200" />
        <div className="lg:col-span-5 h-72 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

// 3. Komponen async yang mengambil data real-time dari TiDB
async function DashboardContent() {
  // Pengganti force-dynamic di Next.js 16 (memastikan data selalu fresh)
  await connection();

  let programCount = 0;
  let agendaCount = 0;
  let galleryCount = 0;
  let campaignCount = 0;
  let archiveCount = 0;

  let latestPrograms: Awaited<ReturnType<typeof prisma.program.findMany>> = [];
  let latestAgendas: Awaited<ReturnType<typeof prisma.agenda.findMany>> = [];
  let activeCampaigns: Awaited<ReturnType<typeof prisma.campaign.findMany>> = [];
  let dbError = false;

  try {
    const [
      pCount,
      aCount,
      gCount,
      cCount,
      dCount,
      programs,
      agendas,
      campaigns,
    ] = await Promise.all([
      prisma.program.count(),
      prisma.agenda.count(),
      prisma.galleryPhoto.count(),
      prisma.campaign.count({ where: { isActive: true } }),
      prisma.driveArchive.count(),
      prisma.program.findMany({
        take: 5,
        orderBy: [{ number: "asc" }, { createdAt: "desc" }],
      }),
      prisma.agenda.findMany({
        take: 4,
        orderBy: { createdAt: "desc" },
      }),
      prisma.campaign.findMany({
        where: { isActive: true },
        take: 3,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    programCount = pCount;
    agendaCount = aCount;
    galleryCount = gCount;
    campaignCount = cCount;
    archiveCount = dCount;
    latestPrograms = programs;
    latestAgendas = agendas;
    activeCampaigns = campaigns;
  } catch (error) {
    console.error("AdminDashboard DB error:", error);
    dbError = true;
  }

  const stats = [
    {
      name: "Total Program",
      stat: programCount.toString(),
      subtext: "Program kerja terdaftar",
      href: "/admin/program",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      name: "Agenda Aktif",
      stat: agendaCount.toString(),
      subtext: "Jadwal Ristek Reminder",
      href: "/admin/agenda",
      icon: CalendarDays,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      name: "Foto Galeri",
      stat: galleryCount.toString(),
      subtext: `${archiveCount} arsip Google Drive`,
      href: "/admin/galeri",
      icon: ImageIcon,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
    {
      name: "Kampanye",
      stat: campaignCount.toString(),
      subtext: "Kampanye donasi aktif",
      href: "/admin/donasi",
      icon: Megaphone,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            Selamat datang di panel kendali Ristek FT UNNES.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/konten"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Settings className="h-4 w-4 text-slate-500" />
            Konten Halaman
          </Link>
          <Link
            href="/admin/program"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Kelola Program
          </Link>
        </div>
      </div>

      {dbError && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <AlertTriangle className="h-5 w-5 flex-shrink-0 text-amber-600 mt-0.5" />
          <div>
            <p className="font-semibold">Gagal terhubung ke database TiDB</p>
            <p className="text-xs text-amber-700 mt-0.5">
              Pastikan koneksi internet tidak memblokir port 4000 dan konfigurasi{" "}
              <code className="font-mono font-semibold">DATABASE_URL</code> di{" "}
              <code className="font-mono font-semibold">.env</code> sudah benar.
            </p>
          </div>
        </div>
      )}

      {/* 4 Kartu Statistik */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="group bg-white overflow-hidden shadow-sm rounded-xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all"
          >
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center min-w-0">
                  <div className="flex-shrink-0">
                    <div className={`rounded-lg p-3 ${item.bg}`}>
                      <item.icon
                        className={`h-6 w-6 ${item.color}`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div className="ml-4 min-w-0">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">
                        {item.name}
                      </dt>
                      <dd className="text-2xl font-semibold text-slate-900 mt-0.5">
                        {item.stat}
                      </dd>
                    </dl>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-emerald-600 transition-colors flex-shrink-0" />
              </div>
              <p className="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-400">
                {item.subtext}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Ringkasan Konten 2 Kolom */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Program Kerja Terbaru */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Program Kerja Terbaru
              </h2>
              <p className="text-xs text-slate-500">
                Daftar program yang tampil di website utama
              </p>
            </div>
            <Link
              href="/admin/program"
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1"
            >
              Lihat Semua <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {latestPrograms.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-600">
                Belum ada program kerja di database.
              </p>
              <Link
                href="/admin/program"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah Program Pertama
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {latestPrograms.map((program) => (
                <div
                  key={program.id}
                  className="flex items-start gap-4 px-5 py-3.5 hover:bg-slate-50/70 transition-colors"
                >
                  <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700 border border-blue-100">
                    {program.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {program.title}
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {program.summary}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                        {program.department}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                        <Tag className="h-3 w-3" />
                        {program.highlightTag}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Kolom Kanan: Agenda & Kampanye */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">
                Agenda Terdekat
              </h2>
              <Link
                href="/admin/agenda"
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1"
              >
                Kelola <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {latestAgendas.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500">
                Belum ada agenda yang ditambahkan.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {latestAgendas.map((agenda) => (
                  <div key={agenda.id} className="flex items-start gap-3 px-5 py-3">
                    <div className="rounded-lg bg-emerald-50 border border-emerald-100 px-2.5 py-1 text-center min-w-[60px]">
                      <p className="text-xs font-bold text-emerald-700">
                        {agenda.dateNumber}
                      </p>
                      <p className="text-[10px] font-semibold uppercase text-emerald-600">
                        {agenda.monthLabel}
                      </p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {agenda.title}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3 w-3 flex-shrink-0 text-slate-400" />
                        <span className="truncate">{agenda.locationNote}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">
                Kampanye Donasi Aktif
              </h2>
              <Link
                href="/admin/donasi"
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1"
              >
                Kelola <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {activeCampaigns.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500">
                Belum ada kampanye donasi aktif.
              </p>
            ) : (
              <div className="p-5 space-y-4">
                {activeCampaigns.map((campaign) => {
                  const pct =
                    campaign.progress > 0
                      ? Math.min(campaign.progress, 100)
                      : campaign.target > 0
                        ? Math.min(
                            Math.round((campaign.collected / campaign.target) * 100),
                            100
                          )
                        : 0;

                  return (
                    <div key={campaign.id} className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {campaign.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            {formatRupiah(campaign.collected)} dari{" "}
                            {formatRupiah(campaign.target)}
                          </p>
                        </div>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 flex-shrink-0">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-2 rounded-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {campaign.deadline}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}