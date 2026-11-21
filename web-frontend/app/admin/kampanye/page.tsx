"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search, X, Loader2, Megaphone } from "lucide-react";
import { uploadImage } from "@/lib/upload-image";

type Campaign = { id: string; title: string; category: string; target: number; collected: number; progress: number; deadline: string; image?: string | null; description: string; isActive: boolean };
const INITIAL = { title: "", category: "Kemanusiaan", target: "10000000", collected: "0", deadline: "", image: "", description: "", isActive: true };

export default function AdminCampaignPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(INITIAL);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/campaigns");
    setCampaigns(await res.json());
    setLoading(false);
  };
  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      const res = await fetch("/api/campaigns");
      setCampaigns(await res.json());
      setLoading(false);
    }
    void loadInitialData();
  }, []);

  const open = (item?: Campaign) => {
    setEditingId(item?.id ?? null);
    setForm(item ? { title: item.title, category: item.category, target: String(item.target), collected: String(item.collected), deadline: item.deadline, image: item.image ?? "", description: item.description, isActive: item.isActive } : INITIAL);
    setSelectedFile(null);
    setError("");
    setModal(true);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      let image = form.image;
      if (selectedFile) {
        setUploadingImage(true);
        image = await uploadImage(selectedFile);
        setForm((current) => ({ ...current, image }));
        setSelectedFile(null);
        setUploadingImage(false);
      }

      const res = await fetch(editingId ? `/api/campaigns/${editingId}` : "/api/campaigns", { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, image, target: Number(form.target), collected: Number(form.collected) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan kampanye");
      setModal(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan kampanye");
    } finally {
      setSubmitting(false);
      setUploadingImage(false);
    }
  };

  const remove = async (item: Campaign) => {
    if (!confirm(`Yakin ingin menghapus kampanye "${item.title}"?`)) return;
    await fetch(`/api/campaigns/${item.id}`, { method: "DELETE" });
    await load();
  };

  const rupiah = (value: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
  const filtered = campaigns.filter((item) => `${item.title} ${item.category} ${item.deadline}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-bold text-slate-900">Kampanye Donasi</h1><p className="mt-1 text-sm text-slate-500">Kelola kampanye dan perkembangan donasi.</p></div>
        <button onClick={() => open()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"><Plus className="h-4 w-4" />Tambah Kampanye</button>
      </div>
      <div className="rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><span className="text-xs font-mono font-bold tracking-[0.14em] text-[#0c3b38]">FILTER</span><div className="relative w-full sm:w-64"><Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari" className="w-full rounded-xl border border-slate-200 bg-[#edf2f0] py-2 pl-10 pr-8 text-sm focus:outline-none" />{search && <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"><X className="h-3.5 w-3.5" /></button>}</div></div>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><Loader2 className="h-5 w-5 animate-spin text-emerald-600" />Memuat kampanye...</div> : (
          <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500"><th className="px-5 py-3.5">Kampanye</th><th className="px-5 py-3.5">Kategori & Status</th><th className="px-5 py-3.5">Perkembangan</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead><tbody className="divide-y text-sm">
            {filtered.map((item) => <tr key={item.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50"><Megaphone className="h-5 w-5 text-amber-700" /></div><div><p className="font-semibold text-slate-900">{item.title}</p><p className="mt-0.5 text-xs text-slate-500">{item.deadline}</p></div></div></td><td className="px-5 py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">{item.category}</span><p className="mt-1 text-xs text-slate-500">{item.isActive ? "Aktif" : "Nonaktif"}</p></td><td className="px-5 py-4"><p className="text-xs text-slate-600">{rupiah(item.collected)} dari {rupiah(item.target)}</p><div className="mt-2 h-2 w-48 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${item.progress}%` }} /></div></td><td className="px-5 py-4 text-right"><button onClick={() => open(item)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600" title="Edit"><Pencil className="h-4 w-4" /></button><button onClick={() => remove(item)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" title="Hapus"><Trash2 className="h-4 w-4" /></button></td></tr>)}
          </tbody></table></div>
        )}
      </div>
      {modal && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"><div className="w-full max-w-2xl overflow-hidden rounded-2xl border bg-white shadow-xl"><div className="flex items-center justify-between border-b px-6 py-4"><h2 className="text-lg font-bold">{editingId ? "Edit Kampanye" : "Tambah Kampanye"}</h2><button type="button" disabled={submitting} onClick={() => setModal(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-50"><X className="h-5 w-5" /></button></div><form onSubmit={submit} className="max-h-[82vh] space-y-4 overflow-y-auto p-6">
        {error && <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">{error}</div>}
        <div><label className="mb-1 block text-xs font-semibold">Judul Kampanye *</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
        <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Kategori *</label><input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Deadline *</label><input required value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div></div>
        <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Target (Rp) *</label><input required type="number" min="0" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Terkumpul (Rp)</label><input type="number" min="0" value={form.collected} onChange={(e) => setForm({ ...form, collected: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div></div>
        <div><label className="mb-1 block text-xs font-semibold">Unggah Gambar (Opsional)</label><input type="file" accept="image/*" disabled={submitting} onChange={(e) => { setSelectedFile(e.target.files?.[0] ?? null); e.target.value = ""; }} className="w-full rounded-lg border px-3.5 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-700" />{selectedFile && <p className="mt-1 text-xs text-slate-500">File dipilih: {selectedFile.name}</p>}{!selectedFile && form.image && <p className="mt-1 text-xs text-slate-500">Gambar saat ini akan dipertahankan jika tidak memilih file baru.</p>}</div>
        <div><label className="mb-1 block text-xs font-semibold">Deskripsi *</label><textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
        <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Kampanye aktif</label>
        <div className="flex justify-end gap-3 border-t pt-4"><button type="button" disabled={submitting} onClick={() => setModal(false)} className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50">Batal</button><button type="submit" disabled={submitting} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{submitting && <Loader2 className="h-4 w-4 animate-spin" />}{uploadingImage ? "Mengunggah foto..." : submitting ? "Menyimpan..." : "Simpan"}</button></div>
      </form></div></div>}
    </div>
  );
}
