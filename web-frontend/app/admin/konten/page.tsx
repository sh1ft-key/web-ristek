"use client";

import { useState, useEffect, useMemo } from "react";
import { Loader2, Save, Edit2, X, MonitorPlay, PanelLeftClose, PanelRightClose } from "lucide-react";

type PageContent = {
  id: string;
  page: string;
  key: string;
  value: string;
};

export default function KelolaKontenPage() {
  const [contents, setContents] = useState<PageContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State untuk Tab & Mode
  const [activeTab, setActiveTab] = useState<string>("Beranda");
  const [showPreview, setShowPreview] = useState(false);
  const [refreshKey, setRefreshKey] = useState(Date.now()); // Triggers iframe reload

  // State untuk Edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const fetchContents = async () => {
    setIsLoading(true);
    const res = await fetch("/api/content");
    const data = await res.json();
    setContents(data);
    
    // Set tab default ke halaman pertama yang ada datanya
    if (data.length > 0 && !activeTab) {
      setActiveTab(data[0].page);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchContents();
  }, []);

  const handleSaveEdit = async (id: string) => {
    await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, value: editValue }),
    });
    setEditingId(null);
    await fetchContents();
    
    // Refresh iframe preview setelah simpan
    setRefreshKey(Date.now());
  };

  // Mengelompokkan data berdasarkan 'page' (Beranda, Tentang, dll)
  const groupedContents = useMemo(() => {
    return contents.filter((item) => item.page !== "Global").reduce((acc, item) => {
      if (!acc[item.page]) acc[item.page] = [];
      acc[item.page].push(item);
      return acc;
    }, {} as Record<string, PageContent[]>);
  }, [contents]);

  const availableTabs = Object.keys(groupedContents);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-[calc(100vh-6rem)] ${showPreview ? "overflow-hidden" : ""}`}>
      {/* Header & Controls */}
      <div className="flex justify-between items-end mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Teks Website</h1>
          <p className="text-sm text-slate-500 mt-1">Pilih halaman untuk mengedit konten teks. Pengaturan global tersedia di menu Pengaturan.</p>
        </div>
        
        <button
          onClick={() => setShowPreview(!showPreview)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            showPreview 
              ? "bg-slate-800 text-white hover:bg-slate-900" 
              : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
          }`}
        >
          {showPreview ? <PanelRightClose className="w-4 h-4" /> : <MonitorPlay className="w-4 h-4" />}
          {showPreview ? "Tutup Mode Live Edit" : "Buka Mode Live Edit"}
        </button>
      </div>

      <div className={`flex flex-1 gap-6 ${showPreview ? "h-full overflow-hidden" : ""}`}>
        
        {/* Kolom Kiri: Editor Form */}
        <div className={`flex flex-col ${showPreview ? "w-1/2 h-full overflow-hidden" : "w-full"}`}>
          
          {/* Navigasi Tab */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2 shrink-0">
            {availableTabs.filter((tab) => tab !== "Global").map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                Halaman {tab}
              </button>
            ))}
          </div>

          {/* Area Konten Tab Aktif */}
          <div className={`bg-white rounded-xl shadow-sm border border-slate-200 ${showPreview ? "overflow-y-auto h-full" : ""}`}>
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h2 className="font-semibold text-slate-800">Bagian: {activeTab}</h2>
            </div>
            
            <div className="divide-y divide-slate-100">
              {groupedContents[activeTab]?.map((item) => (
                <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        {item.key.replace(/_/g, " ")}
                      </label>

                      {editingId === item.id ? (
                        <div className="space-y-3">
                          <textarea
                            rows={3}
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-full p-3 border border-emerald-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 rounded-lg text-sm bg-white"
                            autoFocus
                          />
                          <div className="flex gap-2">
                            <button onClick={() => handleSaveEdit(item.id)} className="flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700">
                              <Save className="w-4 h-4" /> Simpan
                            </button>
                            <button onClick={() => setEditingId(null)} className="flex items-center gap-1.5 bg-white border border-slate-300 text-slate-700 px-3 py-1.5 rounded-lg text-sm hover:bg-slate-50">
                              Batal
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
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
              {availableTabs.filter((tab) => tab !== "Global").length === 0 && (
                <p className="p-6 text-sm text-slate-500">
                  Belum ada konten halaman yang dapat dikelola.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Live Preview (Hanya muncul jika showPreview true) */}
        {showPreview && (
          <div className="w-1/2 h-full bg-slate-200 rounded-xl overflow-hidden border border-slate-300 relative shadow-inner">
            <div className="absolute top-0 left-0 right-0 h-10 bg-slate-800 flex items-center px-4 justify-between z-10">
              <span className="text-xs font-medium text-slate-300 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="ml-2">Live Preview (Localhost)</span>
              </span>
              <button onClick={() => setRefreshKey(Date.now())} className="text-xs text-slate-400 hover:text-white">Refresh Manual</button>
            </div>
            {/* Iframe mengarah ke halaman frontend publik yang sedang aktif (misal /tentang jika tab Tentang aktif) */}
            <iframe 
              key={refreshKey}
              src={`/${activeTab.toLowerCase() === 'beranda' || activeTab.toLowerCase() === 'global' ? '' : activeTab.toLowerCase()}`} 
              className="w-full h-full pt-10"
              title="Live Preview"
            />
          </div>
        )}

      </div>
    </div>
  );
}