"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search, X, Loader2, ImageIcon, FolderOpen, ExternalLink } from "lucide-react";
import { uploadImage } from "@/lib/upload-image";
import { apiFetch } from "@/lib/client-csrf";
import { confirmDelete, showError, showSuccess } from "@/lib/sweet-alert";

type Photo = { id: string; code: string; title: string; category: string; date: string; caption: string; image?: string | null; previewAspect: string };
type Archive = { id: string; year: string; cabinetName: string; type: string; description: string; link: string };

const PHOTO_INITIAL = { code: "", title: "", category: "Syiar", date: "", caption: "", image: "", previewAspect: "aspect-[4/3]" };
const ARCHIVE_INITIAL = { year: "2026", cabinetName: "", type: "Arsip Demisioner", description: "", link: "https://drive.google.com" };

export default function AdminGaleriPage() {
  const [tab, setTab] = useState<"foto" | "arsip">("foto");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [archives, setArchives] = useState<Archive[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("SEMUA");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [photoForm, setPhotoForm] = useState(PHOTO_INITIAL);
  const [archiveForm, setArchiveForm] = useState(ARCHIVE_INITIAL);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    const [photoRes, archiveRes] = await Promise.all([apiFetch("/api/gallery"), apiFetch("/api/archives")]);
    setPhotos(await photoRes.json());
    setArchives(await archiveRes.json());
    setLoading(false);
  };

  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      const [photoRes, archiveRes] = await Promise.all([apiFetch("/api/gallery"), apiFetch("/api/archives")]);
      setPhotos(await photoRes.json());
      setArchives(await archiveRes.json());
      setLoading(false);
    }
    void loadInitialData();
  }, []);

  const openPhoto = (photo?: Photo) => {
    setEditingId(photo?.id ?? null);
    setPhotoForm(photo ? { code: photo.code, title: photo.title, category: photo.category, date: photo.date, caption: photo.caption, image: photo.image ?? "", previewAspect: photo.previewAspect } : { ...PHOTO_INITIAL, code: `DOC-${String(photos.length + 1).padStart(2, "0")}` });
    setSelectedFile(null);
    setError("");
    setModal(true);
  };

  const openArchive = (archive?: Archive) => {
    setEditingId(archive?.id ?? null);
    setArchiveForm(archive ? { year: archive.year, cabinetName: archive.cabinetName, type: archive.type, description: archive.description, link: archive.link } : ARCHIVE_INITIAL);
    setSelectedFile(null);
    setError("");
    setModal(true);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const isPhoto = tab === "foto";
    const url = isPhoto ? (editingId ? `/api/gallery/${editingId}` : "/api/gallery") : (editingId ? `/api/archives/${editingId}` : "/api/archives");
    try {
      let image = photoForm.image;
      if (isPhoto && selectedFile) {
        setUploadingImage(true);
        image = await uploadImage(selectedFile);
        setPhotoForm((current) => ({ ...current, image }));
        setSelectedFile(null);
        setUploadingImage(false);
      }

      const payload = isPhoto ? { ...photoForm, image } : archiveForm;
      const res = await apiFetch(url, { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan data");
      setModal(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan data");
    } finally {
      setSubmitting(false);
      setUploadingImage(false);
    }
  };

  const remove = async (id: string, title: string) => {
    const isConfirmed = await confirmDelete(`Hapus "${title}"?`);
    if (!isConfirmed) return;

    try {
      const response = await apiFetch(
        tab === "foto" ? `/api/gallery/${id}` : `/api/archives/${id}`,
        { method: "DELETE" }
      );
      if (!response.ok) throw new Error("Gagal menghapus");
      await load();
      await showSuccess("Data berhasil dihapus");
    } catch {
      await showError("Gagal menghapus data", "Silakan coba lagi.");
    }
  };

  const categories = ["SEMUA", ...Array.from(new Set(photos.map((item) => item.category)))];
  const filteredPhotos = photos.filter((item) => (category === "SEMUA" || item.category === category) && `${item.title} ${item.category} ${item.date} ${item.code}`.toLowerCase().includes(search.toLowerCase()));
  const filteredArchives = archives.filter((item) => `${item.year} ${item.cabinetName} ${item.type} ${item.description}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-bold text-slate-900">Galeri & Arsip</h1><p className="mt-1 text-sm text-slate-500">Kelola foto dokumentasi dan tautan arsip Google Drive.</p></div>
        <button onClick={() => tab === "foto" ? openPhoto() : openArchive()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"><Plus className="h-4 w-4" />{tab === "foto" ? "Tambah Foto" : "Tambah Arsip"}</button>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-3">
        <button onClick={() => { setTab("foto"); setSearch(""); setCategory("SEMUA"); }} className={`rounded-full px-4 py-2 text-xs font-bold ${tab === "foto" ? "bg-[#0c3b38] text-[#f4b41a]" : "bg-[#e7ecea] text-slate-600"}`}>FOTO DOKUMENTASI</button>
        <button onClick={() => { setTab("arsip"); setSearch(""); }} className={`rounded-full px-4 py-2 text-xs font-bold ${tab === "arsip" ? "bg-[#0c3b38] text-[#f4b41a]" : "bg-[#e7ecea] text-slate-600"}`}>ARSIP DRIVE</button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-[#f6f9f8] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-mono font-bold tracking-[0.14em] text-[#0c3b38]">FILTER</span>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari" className="w-full rounded-xl border border-slate-200 bg-[#edf2f0] py-2 pl-10 pr-8 text-sm focus:border-[#0c3b38] focus:outline-none" />
            {search && <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"><X className="h-3.5 w-3.5" /></button>}
          </div>
        </div>
        {tab === "foto" && <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-4">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-[11px] font-bold ${category === item ? "bg-[#0c3b38] text-[#f4b41a]" : "bg-[#e7ecea] text-slate-600"}`}>{item}</button>)}</div>}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? <div className="flex items-center justify-center gap-2 py-16 text-sm text-slate-500"><Loader2 className="h-5 w-5 animate-spin text-emerald-600" />Memuat data...</div> : tab === "foto" ? (
          <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500"><th className="px-5 py-3.5">Foto</th><th className="px-5 py-3.5">Kategori & Tanggal</th><th className="px-5 py-3.5">Caption</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead><tbody className="divide-y text-sm">
            {filteredPhotos.map((photo) => (
              <tr key={photo.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    {photo.image ? (
                      <img src={photo.image} alt={photo.title} className="h-12 w-12 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100"><ImageIcon className="h-5 w-5 text-slate-400" /></div>
                    )}
                    <p className="font-semibold">{photo.title}</p>
                  </div>
                </td>
                <td className="px-5 py-4"><span className="block font-semibold text-emerald-700">{photo.category}</span><span className="text-xs text-slate-500">{photo.date}</span></td>
                <td className="max-w-sm px-5 py-4 text-xs text-slate-600"><p className="line-clamp-2">{photo.caption}</p></td>
                <td className="px-5 py-4 text-right"><button onClick={() => openPhoto(photo)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button><button onClick={() => remove(photo.id, photo.title)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td>
              </tr>
            ))}
          </tbody></table></div>
        ) : (
          <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead><tr className="border-b bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500"><th className="px-5 py-3.5">Kabinet</th><th className="px-5 py-3.5">Tahun & Jenis</th><th className="px-5 py-3.5">Deskripsi</th><th className="px-5 py-3.5 text-right">Aksi</th></tr></thead><tbody className="divide-y text-sm">
            {filteredArchives.map((archive) => <tr key={archive.id} className="hover:bg-slate-50"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50"><FolderOpen className="h-5 w-5 text-emerald-700" /></div><div><p className="font-semibold">{archive.cabinetName}</p><a href={archive.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600">Buka Drive <ExternalLink className="h-3 w-3" /></a></div></div></td><td className="px-5 py-4"><p className="font-semibold">{archive.year}</p><p className="text-xs text-slate-500">{archive.type}</p></td><td className="max-w-md px-5 py-4 text-xs text-slate-600"><p className="line-clamp-2">{archive.description}</p></td><td className="px-5 py-4 text-right"><button onClick={() => openArchive(archive)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"><Pencil className="h-4 w-4" /></button><button onClick={() => remove(archive.id, archive.cabinetName)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button></td></tr>)}
          </tbody></table></div>
        )}
      </div>

      {modal && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"><div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"><div className="flex items-center justify-between border-b px-6 py-4"><h2 className="text-lg font-bold">{editingId ? "Edit" : "Tambah"} {tab === "foto" ? "Foto" : "Arsip"}</h2><button type="button" disabled={submitting} onClick={() => setModal(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 disabled:opacity-50"><X className="h-5 w-5" /></button></div><form onSubmit={submit} className="max-h-[82vh] space-y-4 overflow-y-auto p-6">
        {error && <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">{error}</div>}
        {tab === "foto" ? <>
          <div><label className="mb-1 block text-xs font-semibold">Judul *</label><input required value={photoForm.title} onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Kategori *</label><input required value={photoForm.category} onChange={(e) => setPhotoForm({ ...photoForm, category: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Tanggal *</label><input required value={photoForm.date} onChange={(e) => setPhotoForm({ ...photoForm, date: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div></div>
          <div><label className="mb-1 block text-xs font-semibold">Caption *</label><textarea required rows={3} value={photoForm.caption} onChange={(e) => setPhotoForm({ ...photoForm, caption: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
          <div><label className="mb-1 block text-xs font-semibold">Unggah Foto (Opsional)</label><input type="file" accept="image/*" disabled={submitting} onChange={(e) => { setSelectedFile(e.target.files?.[0] ?? null); e.target.value = ""; }} className="w-full rounded-lg border px-3.5 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-700" />{selectedFile && <p className="mt-1 text-xs text-slate-500">Foto dipilih: {selectedFile.name}</p>}{!selectedFile && photoForm.image && <p className="mt-1 text-xs text-slate-500">Foto saat ini akan dipertahankan jika tidak memilih file baru.</p>}</div>
        </> : <>
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="mb-1 block text-xs font-semibold">Tahun *</label><input required value={archiveForm.year} onChange={(e) => setArchiveForm({ ...archiveForm, year: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div><div><label className="mb-1 block text-xs font-semibold">Nama Kabinet *</label><input required value={archiveForm.cabinetName} onChange={(e) => setArchiveForm({ ...archiveForm, cabinetName: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div></div>
          <div><label className="mb-1 block text-xs font-semibold">Jenis Arsip *</label><input required value={archiveForm.type} onChange={(e) => setArchiveForm({ ...archiveForm, type: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
          <div><label className="mb-1 block text-xs font-semibold">Deskripsi *</label><textarea required rows={3} value={archiveForm.description} onChange={(e) => setArchiveForm({ ...archiveForm, description: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
          <div><label className="mb-1 block text-xs font-semibold">Link Google Drive *</label><input type="url" required value={archiveForm.link} onChange={(e) => setArchiveForm({ ...archiveForm, link: e.target.value })} className="w-full rounded-lg border px-3.5 py-2 text-sm" /></div>
        </>}
        <div className="flex justify-end gap-3 border-t pt-4"><button type="button" disabled={submitting} onClick={() => setModal(false)} className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50">Batal</button><button type="submit" disabled={submitting} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{submitting && <Loader2 className="h-4 w-4 animate-spin" />}{uploadingImage ? "Mengunggah foto..." : submitting ? "Menyimpan..." : "Simpan"}</button></div>
      </form></div></div>}
    </div>
  );
}
