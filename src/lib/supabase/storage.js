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
