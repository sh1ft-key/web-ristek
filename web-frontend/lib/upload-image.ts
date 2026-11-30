import { apiFetch } from "@/lib/client-csrf";

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiFetch("/api/upload", {
    method: "POST",
    body: formData,
  });
  const payload: unknown = await response.json();
  const result =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : {};

  if (!response.ok) {
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : "Gagal mengunggah foto."
    );
  }
  if (typeof result.url !== "string" || !result.url) {
    throw new Error("Respons unggah foto tidak berisi URL yang valid.");
  }

  return result.url;
}
