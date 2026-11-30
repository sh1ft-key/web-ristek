"use client";

import { useState, useEffect, useMemo } from "react";
import { Loader2, Save, Edit2, MonitorPlay, PanelRightClose } from "lucide-react";
import { apiFetch } from "@/lib/client-csrf";

type PageContent = {
  id: string;
  page: string;
  key: string;
  value: string;
  isNew?: boolean;
};

const JOIN_CTA_DEFAULTS = [
  {
    key: "join_cta_description",
    value:
      "Mari bergabung bersama keluarga besar Mahasiswa Muslim Fakultas Teknik UNNES",
  },
  { key: "join_cta_button_text", value: "Daftar" },
  {
    key: "recruitment_form_url",
    value:
      "https://docs.google.com/forms/u/0/?placeholder=open-recruitment-ristek-2026",
  },
];

const HOME_VIDEO_DEFAULT = {
  key: "video_embed_url",
  value: "https://www.youtube.com/embed/orjlcto_I98",
};

function toYouTubeEmbedUrl(value: string) {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    throw new Error("URL video YouTube tidak valid.");
  }

  const host = url.hostname.toLowerCase();
  let videoId: string | null = null;
  if (host === "youtu.be") {
    videoId = url.pathname.split("/").filter(Boolean)[0] ?? null;
  } else if (
    ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(host)
  ) {
    if (url.pathname === "/watch") {
      videoId = url.searchParams.get("v");
    } else {
      videoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ?? null;
    }
  }

  if (!videoId || !/^[\w-]{11}$/.test(videoId)) {
    throw new Error(
      "Masukkan URL video YouTube yang valid (watch, youtu.be, shorts, atau embed)."
    );
  }

  return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
}

async function loadPageContents(): Promise<PageContent[]> {
  const response = await apiFetch("/api/content");
  const data = await response.json();
  if (!response.ok || !Array.isArray(data)) {
    throw new Error(data.error || "Gagal memuat konten halaman.");
  }

  const homeDefaults = [...JOIN_CTA_DEFAULTS, HOME_VIDEO_DEFAULT];
  const missingJoinFields = homeDefaults.filter(
    (field) =>
      !data.some(
        (item: PageContent) =>
          item.page === "Beranda" && item.key === field.key
      )
  ).map((field) => ({
    ...field,
    id: `new-beranda-${field.key}`,
    page: "Beranda",
    isNew: true,
  }));
  return [...data, ...missingJoinFields];
}

export default function KelolaKontenPage() {
  const [contents, setContents] = useState<PageContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  
  // State untuk Tab & Mode
  const [activeTab, setActiveTab] = useState<string>("Beranda");
  const [showPreview, setShowPreview] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // State untuk Edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const fetchContents = async () => {
    try {
      setContents(await loadPageContents());
      setError("");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Gagal memuat konten halaman."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    loadPageContents()
      .then((data) => {
        if (!active) return;
        setContents(data);
        setError("");
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Gagal memuat konten halaman."
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSaveEdit = async (item: PageContent) => {
    setIsSaving(true);
    setError("");
    try {
      const value =
        item.key === HOME_VIDEO_DEFAULT.key
          ? toYouTubeEmbedUrl(editValue)
          : editValue;
      const response = await apiFetch("/api/content", {
        method: item.isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          item.isNew
            ? { page: item.page, key: item.key, value }
            : { id: item.id, value }
        ),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menyimpan konten.");
      }

      setEditingId(null);
      await fetchContents();
      setRefreshKey((key) => key + 1);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menyimpan konten."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Mengelompokkan data berdasarkan 'page' (Beranda, Tentang, dll)
  const groupedContents = useMemo(() => {
    return contents
      .filter((item) => item.page !== "Global") // Sembunyikan tab Global
      .filter((item) => {
        // Sembunyikan item yang mengandung kata "visi" atau "misi" khusus di halaman Tentang
        if (item.page === "Tentang") {
          const keyString = item.key.toLowerCase();
          if (keyString.includes("vision") || keyString.includes("mission")) {
            return false; // Abaikan / jangan tampilkan
          }
        }
        return true;
      })
      .reduce((acc, item) => {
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
        
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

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
                        {item.key === HOME_VIDEO_DEFAULT.key
                          ? "URL Video Profil YouTube"
                          : item.key.replace(/_/g, " ")}
                      </label>

                      {editingId === item.id ? (
                        <div className="space-y-3">
                          {item.key === HOME_VIDEO_DEFAULT.key ? (
                            <div className="space-y-2">
                              <input
                                type="url"
                                required
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                placeholder="https://www.youtube.com/watch?v=..."
                                className="w-full p-3 border border-emerald-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 rounded-lg text-sm bg-white"
                                autoFocus
                              />
                              <p className="text-xs text-slate-500">
                                Bisa menggunakan link YouTube biasa, youtu.be, Shorts, atau embed.
                              </p>
                            </div>
                          ) : (
                            <textarea
                              rows={3}
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="w-full p-3 border border-emerald-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 rounded-lg text-sm bg-white"
                              autoFocus
                            />
                          )}
                          <div className="flex gap-2">
                            <button onClick={() => void handleSaveEdit(item)} disabled={isSaving} className="flex items-center gap-1.5 bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50">
                              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Simpan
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