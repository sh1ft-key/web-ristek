"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search, X, Loader2, ExternalLink, Globe } from "lucide-react";
import { apiFetch } from "@/lib/client-csrf";
import { confirmDelete, showError, showSuccess } from "@/lib/sweet-alert";

type Service = { id: string; title: string; department: string; description: string; icon: string; url: string };
type Social = { id: string; label: string; footerLabel?: string | null; url: string; icon: string; variant?: string | null; description?: string | null };
type Department = { id: string; name: string };
const SERVICE_INITIAL = { title: "", department: "", description: "", icon: "briefcase", url: "" };
const SOCIAL_INITIAL = { label: "", footerLabel: "", url: "https://", icon: "link", variant: "", description: "" };

export default function AdminKontakPage() {
  const [tab, setTab] = useState<"layanan" | "sosial">("layanan");
  const [services, setServices] = useState<Service[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [socials, setSocials] = useState<Social[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState(SERVICE_INITIAL);
  const [socialForm, setSocialForm] = useState(SOCIAL_INITIAL);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const [serviceResponse, socialResponse, departmentResponse] = await Promise.all([
        apiFetch("/api/contact-services"),
        apiFetch("/api/social-links"),
        apiFetch("/api/department"),
      ]);
      if (!serviceResponse.ok || !socialResponse.ok || !departmentResponse.ok) {
        throw new Error("Gagal memuat data kontak atau departemen.");
      }
      const [serviceData, socialData, departmentData] = await Promise.all([
        serviceResponse.json(),
        socialResponse.json(),
        departmentResponse.json(),
      ]);
      setServices(serviceData);
      setSocials(socialData);
      setDepartments(departmentData.map(({ id, name }: Department) => ({ id, name })));
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Gagal memuat data.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      try {
        const [serviceResponse, socialResponse, departmentResponse] = await Promise.all([
          apiFetch("/api/contact-services"),
          apiFetch("/api/social-links"),
          apiFetch("/api/department"),
        ]);
        if (!serviceResponse.ok || !socialResponse.ok || !departmentResponse.ok) {
          throw new Error("Gagal memuat data kontak atau departemen.");
        }
        const [serviceData, socialData, departmentData] = await Promise.all([
          serviceResponse.json(),
          socialResponse.json(),
          departmentResponse.json(),
        ]);
        setServices(serviceData);
        setSocials(socialData);
        setDepartments(departmentData.map(({ id, name }: Department) => ({ id, name })));
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Gagal memuat data.");
      } finally {
        setLoading(false);
      }
    }
    void loadInitialData();
  }, []);

  const openService = (item?: Service) => {
    setEditingId(item?.id ?? null);
    setServiceForm(item ? { title: item.title, department: item.department, description: item.description, icon: item.icon, url: item.url } : SERVICE_INITIAL);
    setError(""); setModal(true);
  };
  const openSocial = (item?: Social) => {
    setEditingId(item?.id ?? null);
    setSocialForm(item ? { label: item.label, footerLabel: item.footerLabel ?? "", url: item.url, icon: item.icon, variant: item.variant ?? "", description: item.description ?? "" } : SOCIAL_INITIAL);
    setError(""); setModal(true);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true); setError("");
    const isService = tab === "layanan";
    const url = isService ? (editingId ? `/api/contact-services/${editingId}` : "/api/contact-services") : (editingId ? `/api/social-links/${editingId}` : "/api/social-links");
    try {
      const res = await apiFetch(url, { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(isService ? serviceForm : socialForm) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan data");
      setModal(false); await load();
    } catch (err) { setError(err instanceof Error ? err.message : "Gagal menyimpan data"); }
    finally { setSubmitting(false); }
  };

  const remove = async (id: string, title: string) => {
    const isConfirmed = await confirmDelete(`Hapus "${title}"?`);
    if (!isConfirmed) return;

    try {
      const response = await apiFetch(
        tab === "layanan"
          ? `/api/contact-services/${id}`
          : `/api/social-links/${id}`,
        { method: "DELETE" }
      );
      if (!response.ok) throw new Error("Gagal menghapus");
      await load();
      await showSuccess("Data berhasil dihapus");
    } catch {
      await showError("Gagal menghapus data", "Silakan coba lagi.");
    }
  };

  const filteredServices = services.filter((item) => `${item.title} ${item.department} ${item.url}`.toLowerCase().includes(search.toLowerCase()));
  const filteredSocials = socials.filter((item) => `${item.label} ${item.url} ${item.description ?? ""}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-bold text-slate-900">Kontak & Sosial Media</h1><p className="mt-1 text-sm text-slate-500">Kelola layanan dengan tautan universal dan media sosial.</p></div>
        <button onClick={() => tab === "layanan" ? openService() : openSocial()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"><Plus className="h-4 w-4" />{tab === "layanan" ? "Tambah Layanan" : "Tambah Sosial"}</button>
      </div>
      {error && !modal && <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">{error}</div>}
      <div className="flex gap-2 rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-3">
        <button onClick={() => { setTab("layanan"); setSearch(""); }} className={`rounded-full px-4 py-2 text-xs font-bold ${tab === "layanan" ? "bg-[#0c3b38] text-[#f4b41a]" : "bg-[#e7ecea] text-slate-600"}`}>LAYANAN</button>
        <button onClick={() => { setTab("sosial"); setSearch(""); }} className={`rounded-full px-4 py-2 text-xs font-bold ${tab === "sosial" ? "bg-[#0c3b38] text-[#f4b41a]" : "bg-[#e7ecea] text-slate-600"}`}>SOSIAL MEDIA</button>
      </div>
      <div className="rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><span className="text-xs font-mono font-bold tracking-[0.14em] text-[#0c3b38]">FILTER</span><div className="relative w-full sm:w-64"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari" className="w-full rounded-xl border border-slate-200 bg-[#edf2f0] py-2 pl-10 pr-8 text-sm focus:outline-none" />{search && <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"><X className="h-3.5 w-3.5" /></button>}</div></div></div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><Loader2 className="h-5 w-5 animate-spin text-emerald-600" />Memuat data...</div> : tab === "layanan" ? (
          <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500"><th className="px-5 py-3.5">Layanan</th><th className="px-5 py-3.5">Departemen & Tautan</th><th className="px-5 py-3.5">Deskripsi</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead><tbody className="divide-y text-sm">{filteredServices.map((item) => <tr key={item.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50"><ExternalLink className="h-5 w-5 text-emerald-700" /></div><p className="font-semibold">{item.title}</p></div></td><td className="px-5 py-4"><p className="text-xs font-semibold text-emerald-700">{item.department}</p><a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-1 block max-w-xs truncate text-xs text-blue-600">{item.url}</a></td><td className="max-w-md px-5 py-4 text-xs text-slate-600"><p className="line-clamp-2">{item.description}</p></td><td className="px-5 py-4 text-right"><button onClick={() => openService(item)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button><button onClick={() => remove(item.id, item.title)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td></tr>)}</tbody></table></div>
        ) : (
          <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500"><th className="px-5 py-3.5">Platform</th><th className="px-5 py-3.5">URL</th><th className="px-5 py-3.5">Keterangan</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead><tbody className="divide-y text-sm">{filteredSocials.map((item) => <tr key={item.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50"><Globe className="h-5 w-5 text-blue-700" /></div><p className="font-semibold">{item.label}</p></div></td><td className="max-w-xs px-5 py-4"><a href={item.url} target="_blank" rel="noreferrer" className="block truncate text-xs text-blue-600">{item.url}</a></td><td className="px-5 py-4 text-xs text-slate-600">{item.description}</td><td className="px-5 py-4 text-right"><button onClick={() => openSocial(item)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button><button onClick={() => remove(item.id, item.label)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td></tr>)}</tbody></table></div>
        )}
      </div>
      {modal && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"><div className="w-full max-w-2xl overflow-hidden rounded-2xl border bg-white shadow-xl"><div className="flex items-center justify-between border-b px-6 py-4"><h2 className="text-lg font-bold">{editingId ? "Edit" : "Tambah"} {tab === "layanan" ? "Layanan" : "Sosial Media"}</h2><button onClick={() => setModal(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button></div><form onSubmit={submit} className="max-h-[82vh] space-y-4 overflow-y-auto p-6">
        {error && <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">{error}</div>}
        {tab === "layanan" ? <>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Nama Layanan *</label><input required value={serviceForm.title} onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Departemen *</label><select required value={serviceForm.department} onChange={(e) => setServiceForm({ ...serviceForm, department: e.target.value })} className="w-full rounded-lg border bg-white px-3.5 py-2 text-sm"><option value="" disabled>Pilih departemen</option>{!departments.some((department) => department.name === serviceForm.department) && serviceForm.department && <option value={serviceForm.department}>{serviceForm.department}</option>}{departments.map((department) => <option key={department.id} value={department.name}>{department.name}</option>)}</select>{departments.length === 0 && <p className="mt-1 text-xs text-red-600">Tambahkan departemen terlebih dahulu di menu Kabinet &amp; Struktur.</p>}</div></div>
          <div><label className="mb-1 block text-xs font-semibold">Deskripsi *</label><textarea required rows={3} value={serviceForm.description} onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Tautan Layanan *</label><input type="url" required value={serviceForm.url} onChange={(e) => setServiceForm({ ...serviceForm, url: e.target.value })} placeholder="https://" className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Icon</label><select value={serviceForm.icon} onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm"><option value="briefcase">Briefcase</option><option value="users">Users</option><option value="camera">Camera</option></select></div></div>
        </> : <>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Nama Platform *</label><input required value={socialForm.label} onChange={(e) => setSocialForm({ ...socialForm, label: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Icon</label><select value={socialForm.icon} onChange={(e) => setSocialForm({ ...socialForm, icon: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm"><option value="link">Link</option><option value="instagram">Instagram</option><option value="youtube">YouTube</option><option value="tiktok">TikTok</option></select></div></div>
          <div><label className="mb-1 block text-xs font-semibold">URL *</label><input type="url" required value={socialForm.url} onChange={(e) => setSocialForm({ ...socialForm, url: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
          <div><label className="mb-1 block text-xs font-semibold">Keterangan</label><input value={socialForm.description} onChange={(e) => setSocialForm({ ...socialForm, description: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
        </>}
        <div className="flex justify-end gap-3 border-t pt-4"><button type="button" onClick={() => setModal(false)} className="rounded-lg border px-4 py-2 text-sm">Batal</button><button type="submit" disabled={submitting} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">{submitting && <Loader2 className="h-4 w-4 animate-spin" />}Simpan</button></div>
      </form></div></div>}
    </div>
  );
}
