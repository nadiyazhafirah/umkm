import { supabase } from "./client";
import { compressImageToWebp } from "../utils/imageCompressor";

// Langkah 1: Fungsi unggah gambar yang otomatis mengompresi ke WebP sebelum dikirim ke Supabase Storage
export async function uploadImageToStorage(file, bucketName = "products", folder = "items") {
  try {
    // Langkah 1.1: Kompresi gambar ke format WebP terlebih dahulu di browser
    const { file: webpFile } = await compressImageToWebp(file);

    // Langkah 1.2: Buat nama file unik berbasis timestamp dan karakter acak untuk menghindari tabrakan nama file
    const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.webp`;
    const storagePath = `${folder}/${uniqueFileName}`;

    // Langkah 1.3: Unggah file hasil kompresi ke bucket Supabase Storage
    const { error: uploadError } = await supabase.storage.from(bucketName).upload(storagePath, webpFile, {
      contentType: "image/webp",
      upsert: false,
    });

    if (uploadError) throw uploadError;

    // Langkah 1.4: Dapatkan URL publik file gambar dari Supabase CDN
    const { data: publicUrlData } = supabase.storage.from(bucketName).getPublicUrl(storagePath);

    return {
      publicUrl: publicUrlData.publicUrl,
      storagePath,
    };
  } catch (error) {
    console.error(`[uploadImageToStorage] Gagal mengunggah gambar ke bucket ${bucketName}:`, {
      errorMessage: error?.message,
      bucketName,
      folder,
      fileName: file?.name,
    });
    throw new Error("Gagal mengunggah foto. Pastikan format file sesuai dan coba beberapa saat lagi.", { cause: error });
  }
}

// Langkah 3: Ubah URL publik Supabase menjadi { bucketName, storagePath }.
// Contoh: https://xyz.supabase.co/storage/v1/object/public/products/items/123.webp
//   -> { bucketName: "products", storagePath: "items/123.webp" }
// URL dari luar Supabase proyek ini (misal tautan gambar eksternal) menghasilkan null dan tidak pernah dihapus.
export function parseStoragePublicUrl(publicUrl) {
  try {
    if (!publicUrl || typeof publicUrl !== "string") return null;
    const projectUrl = (import.meta.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
    if (!projectUrl || !publicUrl.startsWith(projectUrl)) return null;

    const marker = "/storage/v1/object/public/";
    const markerIndex = publicUrl.indexOf(marker);
    if (markerIndex === -1) return null;

    // Buang query string (?t=...) lalu pisahkan nama bucket dari path file
    const objectPart = decodeURIComponent(publicUrl.slice(markerIndex + marker.length).split("?")[0]);
    const slashIndex = objectPart.indexOf("/");
    if (slashIndex <= 0) return null;

    return { bucketName: objectPart.slice(0, slashIndex), storagePath: objectPart.slice(slashIndex + 1) };
  } catch (error) {
    console.error("[parseStoragePublicUrl] URL foto tidak bisa dibaca:", { errorMessage: error?.message, publicUrl });
    return null;
  }
}

// Langkah 4: Hapus file foto berdasarkan URL publiknya (dipakai saat foto diganti/dihapus/item dihapus)
export async function deleteImageByPublicUrl(publicUrl) {
  const parsed = parseStoragePublicUrl(publicUrl);
  if (!parsed) return false;
  return deleteImageFromStorage(parsed.bucketName, parsed.storagePath);
}

// Langkah 5: Salin foto yang sudah ada di Storage ke folder lain (misal foto katalog -> hero-slides/).
// Salinan membuat slide punya file sendiri, sehingga menghapus produk tidak merusak slide,
// dan menghapus slide tidak menghapus foto produk.
export async function copyImageToFolder(publicUrl, targetFolder = "hero-slides") {
  const parsed = parseStoragePublicUrl(publicUrl);
  try {
    if (!parsed) throw new Error("Source photo is not stored in this Supabase project.");

    // Langkah 5.1: Nama file unik di folder tujuan, ekstensi mengikuti file asli
    const extension = parsed.storagePath.includes(".") ? parsed.storagePath.split(".").pop() : "webp";
    const targetPath = `${targetFolder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${extension}`;

    // Langkah 5.2: Salin di sisi server (tidak mengunduh ulang ke perangkat admin)
    const { error: copyError } = await supabase.storage.from(parsed.bucketName).copy(parsed.storagePath, targetPath);
    if (copyError) throw copyError;

    const { data: publicUrlData } = supabase.storage.from(parsed.bucketName).getPublicUrl(targetPath);
    return { publicUrl: publicUrlData.publicUrl, storagePath: targetPath };
  } catch (error) {
    console.error("[copyImageToFolder] Gagal menyalin foto:", {
      errorMessage: error?.message,
      errorStack: error?.stack,
      sourceUrl: publicUrl,
      parsedSource: parsed,
      targetFolder,
    });
    throw new Error("Foto belum berhasil disiapkan. Periksa koneksi, lalu coba lagi.", { cause: error });
  }
}

// Langkah 2: Fungsi hapus gambar dari Supabase Storage berdasarkan path penyimpanan
export async function deleteImageFromStorage(bucketName, storagePath) {
  try {
    if (!storagePath) return;

    const { error: deleteError } = await supabase.storage.from(bucketName).remove([storagePath]);
    if (deleteError) throw deleteError;

    return true;
  } catch (error) {
    console.error(`[deleteImageFromStorage] Gagal menghapus file ${storagePath} dari bucket ${bucketName}:`, {
      errorMessage: error?.message,
      storagePath,
    });
    // Hapus storage tidak melempar error kritis agar alur penghapusan data utama database tetap berjalan lancar
    return false;
  }
}
