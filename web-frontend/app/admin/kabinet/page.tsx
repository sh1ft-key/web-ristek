"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Loader2,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Users,
  Landmark,
} from "lucide-react";
import { uploadImage } from "@/lib/upload-image";

type Mission = { id: string; content: string; sortOrder: number };
type Cabinet = { name: string; year: string; vision: string; missions: Mission[] };
type Management = {
  id: string;
  role: string;
  name: string;
  major: string;
  quote: string;
  image: string | null;
  groupName: string;
  sortOrder: number;
};
type Department = {
  id: string;
  name: string;
  alias: string;
  focus: string;
  headName: string;
  description: string;
  code: string | null;
  sortOrder: number;
  staffMembers: DepartmentStaff[];
};
type DepartmentStaff = {
  id: string;
  role: string;
  name: string;
  image: string | null;
  sortOrder: number;
};
type DepartmentStaffForm = {
  id: string;
  role: string;
  name: string;
  image: string;
  selectedFile: File | null;
};

type ManagementForm = {
  role: string;
  name: string;
  major: string;
  quote: string;
  image: string;
  groupName: string;
  sortOrder: string;
};
type DepartmentForm = {
  name: string;
  alias: string;
  focus: string;
  headName: string;
  description: string;
  code: string;
  sortOrder: string;
  staffMembers: DepartmentStaffForm[];
};

const EMPTY_MANAGEMENT: ManagementForm = {
  role: "",
  name: "",
  major: "",
  quote: "",
  image: "",
  groupName: "core",
  sortOrder: "0",
};
const EMPTY_DEPARTMENT: DepartmentForm = {
  name: "",
  alias: "",
  focus: "",
  headName: "-",
  description: "",
  code: "",
  sortOrder: "0",
  staffMembers: [],
};

const TABS = [
  { id: "identity", label: "Identitas & Visi Misi", icon: Building2 },
  { id: "management", label: "Struktur Pengurus (BPH)", icon: Users },
  { id: "departments", label: "Departemen", icon: Landmark },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function AdminCabinetPage() {
  const [activeTab, setActiveTab] = useState<TabId>("identity");
  const [cabinet, setCabinet] = useState<Cabinet>({
    name: "",
    year: "",
    vision: "",
    missions: [],
  });
  const [management, setManagement] = useState<Management[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingCabinet, setSavingCabinet] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState<"management" | "department" | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [managementForm, setManagementForm] =
    useState<ManagementForm>(EMPTY_MANAGEMENT);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [departmentForm, setDepartmentForm] =
    useState<DepartmentForm>(EMPTY_DEPARTMENT);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [cabinetResponse, managementResponse, departmentResponse] =
        await Promise.all([
          fetch("/api/cabinet"),
          fetch("/api/management"),
          fetch("/api/department"),
        ]);
      const [cabinetData, managementData, departmentData] = await Promise.all([
        cabinetResponse.json(),
        managementResponse.json(),
        departmentResponse.json(),
      ]);
      if (!cabinetResponse.ok) {
        throw new Error(cabinetData.error || "Gagal memuat identitas kabinet.");
      }
      if (!managementResponse.ok) {
        throw new Error(managementData.error || "Gagal memuat pengurus.");
      }
      if (!departmentResponse.ok) {
        throw new Error(departmentData.error || "Gagal memuat departemen.");
      }

      if (cabinetData) {
        setCabinet({
          name: cabinetData.name,
          year: cabinetData.year,
          vision: cabinetData.vision,
          missions: cabinetData.missions.map(
            (mission: Mission) => mission
          ),
        });
      } else {
        setCabinet({ name: "", year: "", vision: "", missions: [] });
      }
      setManagement(managementData);
      setDepartments(departmentData);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Gagal mengambil data kabinet."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [cabinetResponse, managementResponse, departmentResponse] =
          await Promise.all([
            fetch("/api/cabinet"),
            fetch("/api/management"),
            fetch("/api/department"),
          ]);
        const [cabinetData, managementData, departmentData] = await Promise.all([
          cabinetResponse.json(),
          managementResponse.json(),
          departmentResponse.json(),
        ]);
        if (!cabinetResponse.ok || !managementResponse.ok || !departmentResponse.ok) {
          throw new Error(
            cabinetData.error ||
              managementData.error ||
              departmentData.error ||
              "Gagal memuat data kabinet."
          );
        }
        if (cabinetData) {
          setCabinet({
            name: cabinetData.name,
            year: cabinetData.year,
            vision: cabinetData.vision,
            missions: cabinetData.missions.map((mission: Mission) => mission),
          });
        }
        setManagement(managementData);
        setDepartments(departmentData);
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Gagal mengambil data kabinet."
        );
      } finally {
        setLoading(false);
      }
    }
    void loadInitialData();
  }, []);

  const saveCabinet = async (event: React.FormEvent) => {
    event.preventDefault();
    setSavingCabinet(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/cabinet", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cabinet.name,
          year: cabinet.year,
          vision: cabinet.vision,
          missions: cabinet.missions.map((mission) => mission.content),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menyimpan identitas kabinet.");
      }
      setCabinet({
        name: data.name,
        year: data.year,
        vision: data.vision,
        missions: data.missions,
      });
      setNotice("Identitas kabinet dan misi berhasil disimpan.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menyimpan identitas kabinet."
      );
    } finally {
      setSavingCabinet(false);
    }
  };

  const openManagement = (item?: Management) => {
    setEditingId(item?.id ?? null);
    setSelectedFile(null);
    setManagementForm(
      item
        ? {
            role: item.role,
            name: item.name,
            major: item.major,
            quote: item.quote,
            image: item.image ?? "",
            groupName: item.groupName,
            sortOrder: String(item.sortOrder),
          }
        : { ...EMPTY_MANAGEMENT, sortOrder: String(management.length) }
    );
    setError("");
    setNotice("");
    setModal("management");
  };

  const openDepartment = (item?: Department) => {
    setEditingId(item?.id ?? null);
    setSelectedFile(null);
    setDepartmentForm(
      item
        ? {
            name: item.name,
            alias: item.alias,
            focus: item.focus,
            headName: item.headName,
            description: item.description,
            code: item.code ?? "",
            sortOrder: String(item.sortOrder),
            staffMembers: item.staffMembers.map((member) => ({
              id: member.id,
              role: member.role,
              name: member.name,
              image: member.image ?? "",
              selectedFile: null,
            })),
          }
        : { ...EMPTY_DEPARTMENT, sortOrder: String(departments.length) }
    );
    setError("");
    setNotice("");
    setModal("department");
  };

  const saveRecord = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!modal) return;
    setSubmitting(true);
    setError("");
    setNotice("");
    const isManagement = modal === "management";
    const endpoint = isManagement ? "/api/management" : "/api/department";
    try {
      let image = managementForm.image;
      if (isManagement && selectedFile) {
        setUploadingImage(true);
        image = await uploadImage(selectedFile);
        setManagementForm((current) => ({ ...current, image }));
        setSelectedFile(null);
        setUploadingImage(false);
      }

      const hasStaffUploads =
        !isManagement &&
        departmentForm.staffMembers.some((member) => member.selectedFile);
      if (hasStaffUploads) setUploadingImage(true);

      const staffMembers = isManagement
        ? undefined
        : await Promise.all(
            departmentForm.staffMembers.map(async (member) => ({
              role: member.role,
              name: member.name,
              image: member.selectedFile
                ? await uploadImage(member.selectedFile)
                : member.image || null,
            }))
          );

      const payload = isManagement
        ? {
            ...managementForm,
            image,
            sortOrder: Number(managementForm.sortOrder),
          }
        : {
            ...departmentForm,
            sortOrder: Number(departmentForm.sortOrder),
            staffMembers,
          };
      const response = await fetch(
        editingId ? `${endpoint}/${editingId}` : endpoint,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menyimpan data.");
      }
      setModal(null);
      setNotice(isManagement ? "Data pengurus berhasil disimpan." : "Data departemen berhasil disimpan.");
      await loadData();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menyimpan data."
      );
    } finally {
      setSubmitting(false);
      setUploadingImage(false);
    }
  };

  const removeRecord = async (
    type: "management" | "department",
    item: Management | Department
  ) => {
    const label = item.name;
    if (!window.confirm(`Yakin ingin menghapus "${label}"?`)) return;
    setError("");
    setNotice("");
    try {
      const endpoint = type === "management" ? "management" : "department";
      const response = await fetch(`/api/${endpoint}/${item.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menghapus data.");
      }
      setNotice("Data berhasil dihapus.");
      await loadData();
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Gagal menghapus data."
      );
    }
  };

  const updateMission = (index: number, content: string) => {
    setCabinet((current) => ({
      ...current,
      missions: current.missions.map((mission, missionIndex) =>
        missionIndex === index ? { ...mission, content } : mission
      ),
    }));
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center gap-2 text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
        Memuat data kabinet...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Kabinet & Struktur
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Kelola identitas kabinet, pengurus inti, dan departemen.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {notice}
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-3">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setError("");
                setNotice("");
              }}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                active
                  ? "bg-[#0c3b38] text-[#f4b41a]"
                  : "bg-[#e7ecea] text-slate-600 hover:bg-[#dbe3e0]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "identity" && (
        <form onSubmit={saveCabinet} className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
              <h2 className="font-semibold text-slate-800">
                Identitas Kabinet
              </h2>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Nama Kabinet *
                </label>
                <input
                  required
                  value={cabinet.name}
                  onChange={(event) =>
                    setCabinet({ ...cabinet, name: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="Contoh: Lentera Ukhuwah"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Tahun *
                </label>
                <input
                  required
                  value={cabinet.year}
                  onChange={(event) =>
                    setCabinet({ ...cabinet, year: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="2026"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Visi *
                </label>
                <textarea
                  required
                  rows={4}
                  value={cabinet.vision}
                  onChange={(event) =>
                    setCabinet({ ...cabinet, vision: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="Tuliskan visi kabinet..."
                />
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-slate-800">Misi Kabinet</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Tambahkan dan susun daftar misi yang tampil di halaman Tentang.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCabinet((current) => ({
                    ...current,
                    missions: [
                      ...current.missions,
                      { id: `new-${Date.now()}`, content: "", sortOrder: current.missions.length },
                    ],
                  }))
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                <Plus className="h-4 w-4" />
                Tambah Misi
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {cabinet.missions.length === 0 ? (
                <p className="p-6 text-center text-sm text-slate-500">
                  Belum ada misi. Tambahkan misi pertama.
                </p>
              ) : (
                cabinet.missions.map((mission, index) => (
                  <div
                    key={mission.id}
                    className="flex items-start gap-3 p-5"
                  >
                    <span className="mt-2 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <textarea
                      required
                      rows={2}
                      value={mission.content}
                      onChange={(event) =>
                        updateMission(index, event.target.value)
                      }
                      className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="Tuliskan misi kabinet..."
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setCabinet((current) => ({
                          ...current,
                          missions: current.missions.filter(
                            (_item, missionIndex) => missionIndex !== index
                          ),
                        }))
                      }
                      aria-label={`Hapus misi ${index + 1}`}
                      className="mt-1 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="flex justify-end border-t border-slate-100 p-5">
              <button
                type="submit"
                disabled={savingCabinet}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {savingCabinet ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Simpan Identitas & Misi
              </button>
            </div>
          </section>
        </form>
      )}

      {activeTab === "management" && (
        <section className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => openManagement()}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              Tambah Pengurus
            </button>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">Pengurus</th>
                    <th className="px-5 py-3.5">Jabatan</th>
                    <th className="px-5 py-3.5">Kelompok</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-sm">
                  {management.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                              {item.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-slate-900">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {item.major}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-700">{item.role}</td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          {item.groupName}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => openManagement(item)}
                          aria-label={`Edit ${item.name}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void removeRecord("management", item)
                          }
                          aria-label={`Hapus ${item.name}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {management.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-5 py-12 text-center text-sm text-slate-500"
                      >
                        Belum ada data pengurus.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {activeTab === "departments" && (
        <section className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => openDepartment()}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4" />
              Tambah Departemen
            </button>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">Departemen</th>
                    <th className="px-5 py-3.5">Alias & Fokus</th>
                    <th className="px-5 py-3.5">Kepala</th>
                    <th className="px-5 py-3.5">Staf</th>
                    <th className="px-5 py-3.5">Deskripsi</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-sm">
                  {departments.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {item.name}
                        </p>
                        {item.code && (
                          <p className="mt-1 text-xs text-slate-500">
                            {item.code}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                          {item.alias}
                        </span>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.focus}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {item.headName}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {item.staffMembers.length}
                      </td>
                      <td className="max-w-sm px-5 py-4 text-xs text-slate-600">
                        <p className="line-clamp-2">{item.description}</p>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => openDepartment(item)}
                          aria-label={`Edit ${item.name}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void removeRecord("department", item)
                          }
                          aria-label={`Hapus ${item.name}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {departments.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center text-sm text-slate-500"
                      >
                        Belum ada data departemen.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? "Edit" : "Tambah"}{" "}
                {modal === "management" ? "Pengurus" : "Departemen"}
              </h2>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setModal(null)}
                aria-label="Tutup form"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form
              onSubmit={saveRecord}
              className="max-h-[82vh] space-y-4 overflow-y-auto p-6"
            >
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {error}
                </div>
              )}
              {modal === "management" ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Jabatan *
                      </label>
                      <input
                        required
                        value={managementForm.role}
                        onChange={(event) =>
                          setManagementForm({
                            ...managementForm,
                            role: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Nama *
                      </label>
                      <input
                        required
                        value={managementForm.name}
                        onChange={(event) =>
                          setManagementForm({
                            ...managementForm,
                            name: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Fakultas / Jurusan
                      </label>
                      <input
                        value={managementForm.major}
                        onChange={(event) =>
                          setManagementForm({
                            ...managementForm,
                            major: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Kelompok Struktur
                      </label>
                      <select
                        value={managementForm.groupName}
                        onChange={(event) =>
                          setManagementForm({
                            ...managementForm,
                            groupName: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border bg-white px-3.5 py-2 text-sm"
                      >
                        <option value="top">Baris Utama</option>
                        <option value="core">Pengurus Inti</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Unggah Foto
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={submitting}
                      onChange={(event) => {
                        setSelectedFile(event.target.files?.[0] ?? null);
                        event.target.value = "";
                      }}
                      className="w-full rounded-lg border px-3.5 py-2 text-sm"
                    />
                    {selectedFile && (
                      <p className="mt-1 text-xs text-slate-500">
                        File dipilih: {selectedFile.name}
                      </p>
                    )}
                    {!selectedFile && managementForm.image && (
                      <p className="mt-1 text-xs text-slate-500">
                        Foto saat ini akan dipertahankan jika tidak memilih file baru.
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Kutipan
                    </label>
                    <textarea
                      rows={3}
                      value={managementForm.quote}
                      onChange={(event) =>
                        setManagementForm({
                          ...managementForm,
                          quote: event.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Urutan
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={managementForm.sortOrder}
                      onChange={(event) =>
                        setManagementForm({
                          ...managementForm,
                          sortOrder: event.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-3.5 py-2 text-sm"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Nama Departemen *
                      </label>
                      <input
                        required
                        value={departmentForm.name}
                        onChange={(event) =>
                          setDepartmentForm({
                            ...departmentForm,
                            name: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Alias *
                      </label>
                      <input
                        required
                        value={departmentForm.alias}
                        onChange={(event) =>
                          setDepartmentForm({
                            ...departmentForm,
                            alias: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Fokus
                      </label>
                      <input
                        value={departmentForm.focus}
                        onChange={(event) =>
                          setDepartmentForm({
                            ...departmentForm,
                            focus: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Kepala Departemen
                      </label>
                      <input
                        value={departmentForm.headName}
                        onChange={(event) =>
                          setDepartmentForm({
                            ...departmentForm,
                            headName: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Kode (Opsional)
                      </label>
                      <input
                        value={departmentForm.code}
                        onChange={(event) =>
                          setDepartmentForm({
                            ...departmentForm,
                            code: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                        placeholder="01 / DEPT"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Urutan
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={departmentForm.sortOrder}
                        onChange={(event) =>
                          setDepartmentForm({
                            ...departmentForm,
                            sortOrder: event.target.value,
                          })
                        }
                        className="w-full rounded-lg border px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">
                      Deskripsi / Tugas
                    </label>
                    <textarea
                      rows={4}
                      value={departmentForm.description}
                      onChange={(event) =>
                        setDepartmentForm({
                          ...departmentForm,
                          description: event.target.value,
                        })
                      }
                      className="w-full rounded-lg border px-3.5 py-2 text-sm"
                    />
                  </div>
                  <section className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-800">
                          Anggota Staf
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          Tambahkan jabatan dan nama anggota yang ditampilkan di halaman Tentang.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDepartmentForm((current) => ({
                            ...current,
                            staffMembers: [
                              ...current.staffMembers,
                              {
                                id: crypto.randomUUID(),
                                role: "",
                                name: "",
                                image: "",
                                selectedFile: null,
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                      >
                        <Plus className="h-4 w-4" />
                        Tambah Anggota
                      </button>
                    </div>
                    {departmentForm.staffMembers.length === 0 ? (
                      <p className="rounded-lg bg-white px-4 py-5 text-center text-xs text-slate-500">
                        Belum ada anggota staf untuk departemen ini.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {departmentForm.staffMembers.map((member, index) => (
                          <div
                            key={member.id}
                            className="grid items-start gap-3 rounded-lg bg-white p-3 sm:grid-cols-[1fr_1.5fr_1.2fr_auto]"
                          >
                            <div>
                              <input
                                required
                                value={member.role}
                                onChange={(event) =>
                                  setDepartmentForm((current) => ({
                                    ...current,
                                    staffMembers: current.staffMembers.map(
                                      (currentMember) =>
                                        currentMember.id === member.id
                                          ? {
                                              ...currentMember,
                                              role: event.target.value,
                                            }
                                          : currentMember
                                    ),
                                  }))
                                }
                                placeholder="Jabatan, mis. Kepala Departemen"
                                aria-label={`Jabatan anggota ${index + 1}`}
                                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                              />
                            </div>
                            <div>
                              <input
                                required
                                value={member.name}
                                onChange={(event) =>
                                  setDepartmentForm((current) => ({
                                    ...current,
                                    staffMembers: current.staffMembers.map(
                                      (currentMember) =>
                                        currentMember.id === member.id
                                          ? {
                                              ...currentMember,
                                              name: event.target.value,
                                            }
                                          : currentMember
                                    ),
                                  }))
                                }
                                placeholder="Nama anggota"
                                aria-label={`Nama anggota ${index + 1}`}
                                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
                              />
                            </div>
                            <div className="space-y-2">
                              {member.image && (
                                <img
                                  src={member.image}
                                  alt={`Foto ${member.name || `anggota ${index + 1}`}`}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-16 w-16 rounded-lg border border-slate-200 object-cover"
                                />
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                disabled={submitting}
                                onChange={(event) => {
                                  const file = event.target.files?.[0] ?? null;
                                  event.target.value = "";
                                  setDepartmentForm((current) => ({
                                    ...current,
                                    staffMembers: current.staffMembers.map(
                                      (currentMember) =>
                                        currentMember.id === member.id
                                          ? {
                                              ...currentMember,
                                              selectedFile: file,
                                            }
                                          : currentMember
                                    ),
                                  }));
                                }}
                                aria-label={`Unggah foto anggota ${index + 1}`}
                                className="w-full text-xs"
                              />
                              {member.selectedFile && (
                                <p className="text-xs text-slate-500">
                                  {member.selectedFile.name}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setDepartmentForm((current) => ({
                                  ...current,
                                  staffMembers: current.staffMembers.filter(
                                    (currentMember) =>
                                      currentMember.id !== member.id
                                  ),
                                }))
                              }
                              aria-label={`Hapus anggota ${index + 1}`}
                              className="justify-self-end rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </>
              )}
              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setModal(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  {submitting && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  {uploadingImage
                    ? "Mengunggah foto..."
                    : submitting
                      ? "Menyimpan..."
                      : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
