"use client";

import { Users, CalendarDays, ImageIcon, Megaphone } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { name: "Total Program", stat: "0", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { name: "Agenda Aktif", stat: "0", icon: CalendarDays, color: "text-emerald-600", bg: "bg-emerald-100" },
    { name: "Foto Galeri", stat: "0", icon: ImageIcon, color: "text-purple-600", bg: "bg-purple-100" },
    { name: "Kampanye", stat: "0", icon: Megaphone, color: "text-orange-600", bg: "bg-orange-100" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">
          Selamat datang di panel kendali Ristek FT UNNES.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className="bg-white overflow-hidden shadow-sm rounded-xl border border-slate-200"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`rounded-lg p-3 ${item.bg}`}>
                    <item.icon className={`h-6 w-6 ${item.color}`} aria-hidden="true" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-slate-500 truncate">
                      {item.name}
                    </dt>
                    <dd className="text-2xl font-semibold text-slate-900 mt-1">
                      {item.stat}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}