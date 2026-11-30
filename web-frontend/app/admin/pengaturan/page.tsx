"use client";

import { useEffect, useState } from "react";
import { Edit2, ImageIcon, Loader2, Save, Upload, X } from "lucide-react";
import { uploadImage } from "@/lib/upload-image";
import { apiFetch } from "@/lib/client-csrf";

const LOGO_KEY = "site_logo_url";
const ICON_KEY = "site_icon_url";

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
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [savingAsset, setSavingAsset] = useState<string | null>(null);
  const [uploadingAsset, setUploadingAsset] = useState(false);
  const [brandingError, setBrandingError] = useState("");
  const [brandingNotice, setBrandingNotice] = useState("");

  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      setLoadError("");
      try {
        const response = await apiFetch("/api/content");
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
      const response = await apiFetch("/api/content", {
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

  const saveBrandingAsset = async (
    key: typeof LOGO_KEY | typeof ICON_KEY,
    file: File | null
  ) => {
    if (!file) return;

    setSavingAsset(key);
    setUploadingAsset(true);
    setBrandingError("");
    setBrandingNotice("");
    try {
      const value = await uploadImage(file);
      setUploadingAsset(false);
      const current = settings.find((setting) => setting.key === key);
      const response = await apiFetch("/api/content", {
        method: current ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          current
            ? { id: current.id, value }
            : { page: "Global", key, value }
        ),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Gagal menyimpan logo atau ikon.");
      }

      setSettings((currentSettings) =>
        currentSettings.some((setting) => setting.key === key)
          ? currentSettings.map((setting) =>
              setting.key === key ? data : setting
            )
          : [...currentSettings, data]
      );
      if (key === LOGO_KEY) setLogoFile(null);
      else setIconFile(null);
      setBrandingNotice(
        key === LOGO_KEY
          ? "Logo website berhasil diperbarui."
          : "Ikon browser berhasil diperbarui."
      );
    } catch (error) {
      setBrandingError(
        error instanceof Error
          ? error.message
          : "Gagal menyimpan logo atau ikon."
      );
    } finally {
      setSavingAsset(null);
      setUploadingAsset(false);
    }
  };

  const textSettings = settings.filter(
    (setting) => setting.key !== LOGO_KEY && setting.key !== ICON_KEY
  );
  const logoUrl = settings.find((setting) => setting.key === LOGO_KEY)?.value;
  const iconUrl = settings.find((setting) => setting.key === ICON_KEY)?.value;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Pengaturan Global
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Kelola identitas visual dan nilai konfigurasi umum website.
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

      {brandingError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {brandingError}
        </div>
      )}
      {brandingNotice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {brandingNotice}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-16 text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
          <span className="text-sm">Memuat pengaturan...</span>
        </div>
      ) : (
        <>
          <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Identitas Visual
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Unggah logo navbar dan ikon yang tampil di tab browser.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-4 rounded-xl border border-slate-200 p-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Logo Website
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Digunakan di navbar. Logo lengkap berlatar transparan paling sesuai.
                  </p>
                </div>
                <div className="flex min-h-20 items-center justify-center rounded-lg bg-slate-50 p-3">
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt="Logo website saat ini"
                      className="max-h-16 max-w-full object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-400">
                      <ImageIcon className="h-5 w-5" />
                      Logo bawaan RISTEK FT
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  disabled={savingAsset !== null || Boolean(loadError)}
                  onChange={(event) => {
                    setLogoFile(event.target.files?.[0] ?? null);
                    event.target.value = "";
                    setBrandingError("");
                    setBrandingNotice("");
                  }}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-700"
                />
                {logoFile && (
                  <p className="text-xs text-slate-500">
                    File dipilih: {logoFile.name}
                  </p>
                )}
                <button
                  type="button"
                  disabled={!logoFile || savingAsset !== null || Boolean(loadError)}
                  onClick={() => void saveBrandingAsset(LOGO_KEY, logoFile)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {savingAsset === LOGO_KEY ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  {savingAsset === LOGO_KEY
                    ? uploadingAsset
                      ? "Mengunggah logo..."
                      : "Menyimpan..."
                    : "Simpan Logo"}
                </button>
              </div>

              <div className="space-y-4 rounded-xl border border-slate-200 p-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Ikon Browser (Favicon)
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Gunakan gambar persegi agar jelas saat tampil kecil di tab browser.
                  </p>
                </div>
                <div className="flex min-h-20 items-center justify-center rounded-lg bg-slate-50 p-3">
                  {iconUrl ? (
                    <img
                      src={iconUrl}
                      alt="Ikon browser saat ini"
                      className="h-12 w-12 object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <ImageIcon className="h-5 w-5" />
                      Belum ada ikon khusus
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  disabled={savingAsset !== null || Boolean(loadError)}
                  onChange={(event) => {
                    setIconFile(event.target.files?.[0] ?? null);
                    event.target.value = "";
                    setBrandingError("");
                    setBrandingNotice("");
                  }}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-700"
                />
                {iconFile && (
                  <p className="text-xs text-slate-500">
                    File dipilih: {iconFile.name}
                  </p>
                )}
                <button
                  type="button"
                  disabled={!iconFile || savingAsset !== null || Boolean(loadError)}
                  onClick={() => void saveBrandingAsset(ICON_KEY, iconFile)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {savingAsset === ICON_KEY ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  {savingAsset === ICON_KEY
                    ? uploadingAsset
                      ? "Mengunggah ikon..."
                      : "Menyimpan..."
                    : "Simpan Ikon"}
                </button>
              </div>
            </div>
          </section>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Pengaturan Lainnya
              </h2>
            </div>
            {textSettings.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Belum ada pengaturan global lainnya.
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Data dengan page bernilai Global akan tampil di sini.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {textSettings.map((setting) => (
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
        </>
      )}
    </div>
  );
}
