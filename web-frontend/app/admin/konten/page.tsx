"use client";

import { useState, useEffect } from "react";
import { Loader2, Plus, Edit2, Save, X, FileText } from "lucide-react";

type PageContent = {
  id: string;
  page: string;
  key: string;
  value: string;
};

export default function KelolaKontenPage() {
  const [contents, setContents] = useState<PageContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State untuk Form Tambah Baru
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPage, setNewPage] = useState("");
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");

  // State untuk Mode Edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  // Ambil data dari API saat halaman dimuat
  const fetchContents = async () => {
    setIsLoading(true);
    const res = await fetch("/api/content");
    const data = await res.json();
    setContents(data);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchContents();
  }, []);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page: newPage, key: newKey, value: newValue }),
    });
    setNewPage("");
    setNewKey("");
    setNewValue("");
    setShowAddForm(false);
    fetchContents();
  };

  const handleSaveEdit = async (id: string) => {
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, value: editValue }),
    });
    setEditingId(null);
    fetchContents();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Konten Teks</h1>
          <p className="text-sm text-slate-500 mt-1">Ubah teks dinamis pada halaman website.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
        >
          {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showAddForm ? "Batal" : "Tambah Konten"}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nama Halaman (misal: Beranda)</label>
              <input type="text" required value={newPage} onChange={(e) => setNewPage(e.target.value)} className="w-full p-2 border rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Kunci / Key (misal: hero_title)</label>
              <input type="text" required value={newKey} onChange={(e) => setNewKey(e.target.value)} className="w-full p-2 border rounded-lg text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Isi Teks</label>
            <textarea required rows={3} value={newValue} onChange={(e) => setNewValue(e.target.value)} className="w-full p-2 border rounded-lg text-sm" />
          </div>
          <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800">Simpan Data Baru</button>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {contents.length === 0 ? (
          <div className="p-8 text-center text-slate-500">Belum ada konten tersimpan. Silakan tambah baru.</div>
        ) : (
          <div className="divide-y divide-slate-200">
            {contents.map((item) => (
              <div key={item.id} className="p-5 hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <FileText className="w-3.5 h-3.5" />
                        {item.page}
                      </span>
                      <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        {item.key}
                      </span>
                    </div>

                    {editingId === item.id ? (
                      <div className="mt-3 space-y-3">
                        <textarea
                          rows={4}
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-full p-3 border border-emerald-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 rounded-lg text-sm"
                        />
                        <div className="flex gap-2">
                          <button onClick={() => handleSaveEdit(item.id)} className="flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-emerald-700">
                            <Save className="w-4 h-4" /> Simpan
                          </button>
                          <button onClick={() => setEditingId(null)} className="flex items-center gap-1.5 bg-white border border-slate-300 text-slate-700 px-3 py-1.5 rounded-lg text-sm hover:bg-slate-50">
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-700 whitespace-pre-wrap mt-2 leading-relaxed">
                        {item.value}
                      </p>
                    )}
                  </div>
                  
                  {editingId !== item.id && (
                    <button
                      onClick={() => {
                        setEditingId(item.id);
                        setEditValue(item.value);
                      }}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors shrink-0"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}