"use client";

import { useEffect, useState } from "react";
import { Edit2, Loader2, Save, X } from "lucide-react";

type GlobalSetting = {
  id: string;
  page: string;
  key: string;
  value: string;
};

export default function GlobalSettingsPage() {
  const [settings, setSettings] = useState<GlobalSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      setLoadError("");
      try {
        const response = await fetch("/api/content");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Gagal memuat pengaturan global.");
        }
        setSettings(
          (Array.isArray(data) ? data : []).filter(
            (item: GlobalSetting) => item.page === "Global"
          )
        );
      } catch (error) {
        setLoadError(
          error instanceof Error
            ? error.message
            : "Gagal mengambil pengaturan dari server."
        );
      } finally {
        setLoading(false);
      }
    }

    void loadSettings();
  }, []);

  const saveSetting = async (id: string) => {
    setSaving(true);
    setSaveError("");
    try {
      const response = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, value: editValue }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menyimpan pengaturan.");
      }

      setSettings((current) =>
        current.map((setting) => (setting.id === id ? data : setting))
      );
      setEditingId(null);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Gagal menyimpan pengaturan."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Pengaturan Global
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Kelola nilai konfigurasi umum website.
        </p>
      </div>

      {loadError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {loadError}
        </div>
      )}
      {saveError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {saveError}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
            <span className="text-sm">Memuat pengaturan...</span>
          </div>
        ) : settings.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm font-medium text-slate-700">
              Belum ada pengaturan global.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Data dengan page bernilai Global akan tampil di sini.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {settings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-start justify-between gap-4 p-5 hover:bg-slate-50/70"
              >
                <div className="min-w-0 flex-1">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                    {setting.key.replace(/_/g, " ")}
                  </label>
                  {editingId === setting.id ? (
                    <div className="space-y-3">
                      <textarea
                        rows={3}
                        value={editValue}
                        onChange={(event) => setEditValue(event.target.value)}
                        className="w-full rounded-lg border border-emerald-300 bg-white p-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => void saveSetting(setting.id)}
                          disabled={saving}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {saving ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Save className="h-4 w-4" />
                          )}
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <X className="h-4 w-4" />
                          Batal
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                      {setting.value}
                    </p>
                  )}
                </div>
                {editingId !== setting.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setSaveError("");
                      setEditingId(setting.id);
                      setEditValue(setting.value);
                    }}
                    aria-label={`Edit ${setting.key}`}
                    className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
