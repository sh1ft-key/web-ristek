"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Layers,
  MapPin,
  Bookmark,
  X,
  Loader2,
} from "lucide-react";
import { apiFetch } from "@/lib/client-csrf";
import { confirmDelete, showError, showSuccess } from "@/lib/sweet-alert";

type AgendaItem = {
  id: string;
  dateNumber: string;
  monthLabel: string;
  title: string;
  category: string;
  locationNote: string;
  edition?: string | null;
};

type FormState = {
  dateNumber: string;
  monthLabel: string;
  title: string;
  category: string;
  locationNote: string;
  edition: string;
};

type Department = { id: string; name: string };

const INITIAL_FORM: FormState = {
  dateNumber: "",
  monthLabel: "OKT 2026",
  title: "",
  category: "",
  locationNote: "",
  edition: "Ristek Reminder — October Edition",
};

export default function AdminAgendaPage() {
  const [agendas, setAgendas] = useState<AgendaItem[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [formError, setFormError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("SEMUA");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);

  const fetchAgendas = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const [agendaResponse, departmentResponse] = await Promise.all([
        apiFetch("/api/agendas"),
        apiFetch("/api/department"),
      ]);
      if (!agendaResponse.ok || !departmentResponse.ok) {
        throw new Error("Gagal memuat agenda atau departemen");
      }
      const [agendaData, departmentData] = await Promise.all([
        agendaResponse.json(),
        departmentResponse.json(),
      ]);
      setAgendas(Array.isArray(agendaData) ? agendaData : []);
      setDepartments(
        Array.isArray(departmentData)
          ? departmentData.map(({ id, name }: Department) => ({ id, name }))
          : []
      );
    } catch {
      setFetchError("Gagal mengambil data agenda dari server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [agendaResponse, departmentResponse] = await Promise.all([
          apiFetch("/api/agendas"),
          apiFetch("/api/department"),
        ]);
        if (!agendaResponse.ok || !departmentResponse.ok) {
          throw new Error("Gagal memuat agenda atau departemen");
        }
        const [agendaData, departmentData] = await Promise.all([
          agendaResponse.json(),
          departmentResponse.json(),
        ]);
        setAgendas(Array.isArray(agendaData) ? agendaData : []);
        setDepartments(
          Array.isArray(departmentData)
            ? departmentData.map(({ id, name }: Department) => ({ id, name }))
            : []
        );
      } catch {
        setFetchError("Gagal mengambil data agenda dari server.");
      } finally {
        setLoading(false);
      }
    }

    void loadInitialData();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...INITIAL_FORM, category: departments[0]?.name ?? "" });
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (item: AgendaItem) => {
    setEditingId(item.id);
    setForm({
      dateNumber: item.dateNumber,
      monthLabel: item.monthLabel,
      title: item.title,
      category: item.category,
      locationNote: item.locationNote,
      edition: item.edition ?? "",
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");

    try {
      const url = editingId ? `/api/agendas/${editingId}` : "/api/agendas";
      const method = editingId ? "PUT" : "POST";

      const res = await apiFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Terjadi kesalahan");

      setIsModalOpen(false);
      await fetchAgendas();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Gagal menyimpan data");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    const isConfirmed = await confirmDelete(`Hapus agenda "${title}"?`);
    if (!isConfirmed) return;

    try {
      const res = await apiFetch(`/api/agendas/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus");
      setAgendas((prev) => prev.filter((item) => item.id !== id));
      await showSuccess("Agenda berhasil dihapus");
    } catch {
      await showError("Gagal menghapus agenda", "Silakan coba lagi.");
    }
  };

  const filteredAgendas = agendas.filter((item) => {
    const matchCategory =
      selectedCategory === "SEMUA" ||
      item.category.trim().toLowerCase() === selectedCategory.toLowerCase();
    const q = search.toLowerCase();
    const matchSearch =
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.locationNote.toLowerCase().includes(q) ||
      item.monthLabel.toLowerCase().includes(q) ||
      (item.edition ?? "").toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const hasActiveFilter = selectedCategory !== "SEMUA" || search.trim() !== "";
  const filterOptions = [
    "SEMUA",
    ...new Set(departments.map((department) => department.name)),
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Agenda</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola jadwal kegiatan &amp; Ristek Reminder yang tampil di Kalender Agenda.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Tambah Agenda
        </button>
      </div>

      {/* Error Fetch */}
      {fetchError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {fetchError}
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-200/80">
          <div className="inline-flex items-center gap-2 text-[#0c3b38]">
            <Layers className="h-4 w-4" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em]">
              FILTER
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari"
              className="w-full rounded-xl border border-slate-200 bg-[#edf2f0] pl-10 pr-8 py-2 text-sm text-slate-800 placeholder:text-slate-500 focus:border-[#0c3b38] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0c3b38]/15 transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="pt-4 flex flex-wrap gap-2.5">
          {filterOptions.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0c3b38] text-[#f4b41a] shadow-sm"
                    : "bg-[#e7ecea] text-[#334644] hover:bg-[#dbe3e0]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabel Agenda */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            <span className="text-sm">Memuat daftar agenda...</span>
          </div>
        ) : filteredAgendas.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium text-slate-700">
              {hasActiveFilter
                ? "Agenda tidak ditemukan."
                : "Belum ada agenda yang ditemukan."}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {hasActiveFilter
                ? "Tidak ada agenda yang cocok dengan filter atau kata kunci."
                : 'Klik tombol "Tambah Agenda" untuk menambahkan jadwal baru.'}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("SEMUA");
                  setSearch("");
                }}
                className="mt-4 rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5 w-28">Tanggal</th>
                  <th className="px-5 py-3.5">Agenda &amp; Edisi</th>
                  <th className="px-5 py-3.5">Departemen</th>
                  <th className="px-5 py-3.5">Waktu &amp; Lokasi</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredAgendas.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="inline-flex flex-col items-center justify-center rounded-lg bg-[#0c3b38] px-3 py-1.5 min-w-[72px] text-center">
                        <span className="font-mono text-sm font-extrabold text-[#f4b41a] leading-tight">
                          {item.dateNumber}
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-100 mt-0.5">
                          {item.monthLabel}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top max-w-md">
                      <p className="font-semibold text-slate-900">
                        {item.title}
                      </p>
                      {item.edition && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500">
                          <Bookmark className="h-3 w-3 text-emerald-600" />
                          {item.edition}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 align-top">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-100">
                        {item.category}
                      </span>
                    </td>

                    <td className="px-5 py-4 align-top max-w-xs">
                      <p className="flex items-start gap-1.5 text-xs text-slate-600 leading-relaxed">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                        <span>{item.locationNote}</span>
                      </p>
                    </td>

                    <td className="px-5 py-4 align-top text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id, item.title)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Tambah / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? "Edit Agenda" : "Tambah Agenda Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4 max-h-[82vh] overflow-y-auto"
            >
              {formError && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Agenda *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Contoh: PECIS (Pembuka Cakrawala Islam): 'Sentuh Iman'"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal (Angka / Rentang) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.dateNumber}
                    onChange={(e) =>
                      setForm({ ...form, dateNumber: e.target.value })
                    }
                    placeholder="Contoh: 22 atau 23–25"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Bulan &amp; Tahun *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.monthLabel}
                    onChange={(e) =>
                      setForm({ ...form, monthLabel: e.target.value })
                    }
                    placeholder="Contoh: OKT 2026"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Departemen *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    {!departments.some(
                      (department) => department.name === form.category
                    ) && form.category && (
                      <option value={form.category}>{form.category}</option>
                    )}
                    <option value="" disabled>
                      Pilih departemen
                    </option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.name}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                  {departments.length === 0 && (
                    <p className="mt-1 text-xs text-red-600">
                      Tambahkan departemen terlebih dahulu di menu Kabinet &amp; Struktur.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Edisi{" "}
                    <span className="font-normal text-slate-400">(Opsional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.edition}
                    onChange={(e) =>
                      setForm({ ...form, edition: e.target.value })
                    }
                    placeholder="Ristek Reminder — October Edition"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Catatan Waktu, Lokasi &amp; Pemateri *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.locationNote}
                  onChange={(e) =>
                    setForm({ ...form, locationNote: e.target.value })
                  }
                  placeholder="Contoh: 15.45 WIB–Maghrib • Masjid Baitul Al-Fikri FT UNNES (Ustadz Zaidan Al-Hafidz)"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingId ? "Simpan Perubahan" : "Simpan Agenda"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}