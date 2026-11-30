"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Tag,
  Layers,
  ImageIcon,
  X,
  Loader2,
} from "lucide-react";
import { uploadImage } from "@/lib/upload-image";
import { apiFetch } from "@/lib/client-csrf";
import { confirmDelete, showError, showSuccess } from "@/lib/sweet-alert";

type ProgramItem = {
  id: string;
  number: string;
  title: string;
  fullName?: string | null;
  department: string;
  summary: string;
  details: string;
  highlightTag: string;
  image?: string | null;
};

type FormState = {
  number: string;
  title: string;
  fullName: string;
  department: string;
  summary: string;
  details: string;
  highlightTag: string;
  image: string;
};

type Department = { id: string; name: string };

const INITIAL_FORM: FormState = {
  number: "01",
  title: "",
  fullName: "",
  department: "",
  summary: "",
  details: "",
  highlightTag: "",
  image: "",
};

export default function AdminProgramPage() {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [formError, setFormError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("SEMUA");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const fetchPrograms = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const res = await apiFetch("/api/programs");
      if (!res.ok) throw new Error("Gagal memuat program");
      const data = await res.json();
      setPrograms(Array.isArray(data) ? data : []);
    } catch {
      setFetchError("Gagal mengambil data program dari server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadInitialPrograms() {
      setLoading(true);
      setFetchError("");
      try {
        const [programResponse, departmentResponse] = await Promise.all([
          apiFetch("/api/programs"),
          apiFetch("/api/department"),
        ]);
        if (!programResponse.ok || !departmentResponse.ok) {
          throw new Error("Gagal memuat program atau departemen");
        }
        const [programData, departmentData] = await Promise.all([
          programResponse.json(),
          departmentResponse.json(),
        ]);
        setPrograms(Array.isArray(programData) ? programData : []);
        setDepartments(
          Array.isArray(departmentData)
            ? departmentData.map(({ id, name }: Department) => ({ id, name }))
            : []
        );
      } catch {
        setFetchError("Gagal mengambil data program atau departemen dari server.");
      } finally {
        setLoading(false);
      }
    }
    void loadInitialPrograms();
  }, []);

  const openCreateModal = () => {
    const nextNumber = String(programs.length + 1).padStart(2, "0");
    setEditingId(null);
    setForm({
      ...INITIAL_FORM,
      number: nextNumber,
      department: departments[0]?.name ?? "",
    });
    setSelectedFile(null);
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (item: ProgramItem) => {
    setEditingId(item.id);
    setForm({
      number: item.number,
      title: item.title,
      fullName: item.fullName ?? "",
      department: item.department,
      summary: item.summary,
      details: item.details,
      highlightTag: item.highlightTag,
      image: item.image ?? "",
    });
    setSelectedFile(null);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");

    try {
      let image = form.image;
      if (selectedFile) {
        setUploadingImage(true);
        image = await uploadImage(selectedFile);
        setForm((current) => ({ ...current, image }));
        setSelectedFile(null);
        setUploadingImage(false);
      }

      const url = editingId ? `/api/programs/${editingId}` : "/api/programs";
      const method = editingId ? "PUT" : "POST";

      const res = await apiFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, image }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Terjadi kesalahan");

      setIsModalOpen(false);
      await fetchPrograms();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Gagal menyimpan data");
    } finally {
      setSubmitting(false);
      setUploadingImage(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    const isConfirmed = await confirmDelete(
      `Hapus program "${title}"?`
    );
    if (!isConfirmed) return;

    try {
      const res = await apiFetch(`/api/programs/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus");
      setPrograms((prev) => prev.filter((item) => item.id !== id));
      await showSuccess("Program berhasil dihapus");
    } catch {
      await showError(
        "Gagal menghapus program",
        "Silakan coba lagi."
      );
    }
  };

  const filteredPrograms = programs.filter((item) => {
    const matchDept =
      selectedDept === "SEMUA" ||
      item.department.trim().toLowerCase() === selectedDept.toLowerCase();
    const q = search.toLowerCase();
    const matchSearch =
      item.title.toLowerCase().includes(q) ||
      (item.fullName ?? "").toLowerCase().includes(q) ||
      item.department.toLowerCase().includes(q) ||
      item.highlightTag.toLowerCase().includes(q);
    return matchDept && matchSearch;
  });

  const hasActiveFilter = selectedDept !== "SEMUA" || search.trim() !== "";
  const filterOptions = [
    "SEMUA",
    ...new Set(departments.map((department) => department.name)),
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Program Kerja</h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola daftar program kerja Ristek FT UNNES.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Tambah Program
        </button>
      </div>

      {/* Pesan Error Fetch */}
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
          {filterOptions.map((dept) => {
            const isActive = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0c3b38] text-[#f4b41a] shadow-sm"
                    : "bg-[#e7ecea] text-[#334644] hover:bg-[#dbe3e0]"
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabel */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            <span className="text-sm">Memuat program kerja...</span>
          </div>
        ) : filteredPrograms.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium text-slate-700">
              {hasActiveFilter
                ? "Program tidak ditemukan."
                : "Belum ada program kerja yang ditemukan."}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {hasActiveFilter
                ? "Tidak ada program kerja yang cocok dengan filter atau kata kunci."
                : 'Klik tombol "Tambah Program" untuk menambahkan data baru.'}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDept("SEMUA");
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
                  <th className="px-5 py-3.5">Program Kerja</th>
                  <th className="px-5 py-3.5">Departemen &amp; Tag</th>
                  <th className="px-5 py-3.5">Ringkasan</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredPrograms.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="flex items-start gap-3">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-12 w-12 rounded-lg object-cover border border-slate-200 flex-shrink-0"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0 text-slate-400">
                            <ImageIcon className="h-5 w-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">
                            {item.title}
                          </p>
                          {item.fullName && (
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.fullName}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                          {item.department}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 border border-amber-100">
                          <Tag className="h-3 w-3" />
                          {item.highlightTag}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 align-top max-w-sm">
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {item.summary}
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
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? "Edit Program Kerja" : "Tambah Program Kerja"}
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
                    Judul Program *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Contoh: PECIS & DIRTEK"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap Program{" "}
                  <span className="font-normal text-slate-400">(Opsional)</span>
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Contoh: Pembuka Cakrawala Islam & Diskusi Ristek"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Departemen *
                  </label>
                  <select
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    {!departments.some(
                      (department) => department.name === form.department
                    ) && form.department && (
                      <option value={form.department}>{form.department}</option>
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
                    Highlight Tag *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.highlightTag}
                    onChange={(e) =>
                      setForm({ ...form, highlightTag: e.target.value })
                    }
                    placeholder="Contoh: Masjid Baitul Al-Fikri FT"
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ringkasan *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  placeholder="Ringkasan singkat yang tampil di kartu program..."
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detail &amp; Tujuan Kegiatan *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="Penjelasan lengkap saat modal detail program dibuka..."
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Unggah Gambar{" "}
                  <span className="font-normal text-slate-400">(Opsional)</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  disabled={submitting}
                  onChange={(e) => {
                    setSelectedFile(e.target.files?.[0] ?? null);
                    e.target.value = "";
                  }}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                {selectedFile && (
                  <p className="mt-1 text-xs text-slate-500">
                    File dipilih: {selectedFile.name}
                  </p>
                )}
                {!selectedFile && form.image && (
                  <p className="mt-1 text-xs text-slate-500">
                    Gambar saat ini akan dipertahankan jika tidak memilih file baru.
                  </p>
                )}
                {form.image && (
                  <img
                    src={form.image}
                    alt="Preview"
                    className="mt-2 h-28 w-auto rounded-lg object-cover border border-slate-200"
                  />
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {uploadingImage
                    ? "Mengunggah foto..."
                    : submitting
                      ? "Menyimpan..."
                      : editingId
                        ? "Simpan Perubahan"
                        : "Simpan Program"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}