import { NextResponse } from "next/server";
import ImageKit from "imagekit";

// Inisialisasi ImageKit menggunakan data dari .env
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

export async function POST(req: Request) {
  try {
    // Tangkap file yang dikirim dari form frontend
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "File tidak ditemukan" }, { status: 400 });
    }

    // Ubah file menjadi format Buffer yang bisa dibaca server
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Proses upload ke ImageKit
    const response = await imagekit.upload({
      file: buffer,
      fileName: file.name.replace(/[^a-zA-Z0-9.]/g, "-"), // Bersihkan nama file
      folder: "/ristek_assets", // Otomatis membuat folder ini di ImageKit kamu
    });

    // Kembalikan URL gambar yang berhasil diupload
    return NextResponse.json({ url: response.url, fileId: response.fileId });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Gagal mengunggah gambar" }, { status: 500 });
  }
}