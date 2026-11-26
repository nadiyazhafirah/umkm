import { useEffect, useRef } from "react";
import { deleteImageByPublicUrl } from "../supabase/storage";

/**
 * Hook pembersih foto di Supabase Storage agar file tidak menumpuk.
 *
 * Aturan yang dijaga:
 * 1. Foto yang SUDAH tersimpan di database baru dihapus SETELAH formulir berhasil disimpan
 *    (bila admin membatalkan formulir, item lama tetap memakai fotonya dan tidak rusak).
 * 2. Foto yang baru diunggah di formulir ini lalu diganti/dihapus/dibatalkan ikut dihapus,
 *    karena belum pernah dipakai oleh item mana pun.
 *
 * Cara pakai:
 *   const { trackUpload, commitImages } = useImageCleanup();
 *   // setiap unggahan berhasil -> trackUpload(publicUrl)
 *   // setelah simpan berhasil -> await commitImages({ previousUrls: [fotoLama], finalUrls: [fotoBaru] })
 *
 * @returns {{ trackUpload: (url: string) => void, commitImages: (args: {previousUrls?: string[], finalUrls?: string[]}) => Promise<void> }}
 */
export function useImageCleanup() {
  // Langkah 1: Simpan daftar URL yang diunggah di sesi formulir ini dan belum disimpan
  const pendingUploadsRef = useRef(new Set());

  function trackUpload(publicUrl) {
    if (publicUrl) pendingUploadsRef.current.add(publicUrl);
  }

  // Langkah 2: Setelah simpan berhasil, hapus semua foto yang tidak lagi dipakai
  async function commitImages({ previousUrls = [], finalUrls = [] } = {}) {
    const keptUrls = new Set(finalUrls.filter(Boolean));
    const candidateUrls = new Set([...previousUrls.filter(Boolean), ...pendingUploadsRef.current]);
    pendingUploadsRef.current.clear();

    const unusedUrls = [...candidateUrls].filter((url) => !keptUrls.has(url));
    // Kegagalan hapus file tidak membatalkan simpan; detail dicatat oleh deleteImageFromStorage
    await Promise.all(unusedUrls.map((url) => deleteImageByPublicUrl(url)));
  }

  // Langkah 3: Formulir ditutup tanpa disimpan -> hapus unggahan yang belum dipakai
  useEffect(() => {
    const pendingUploads = pendingUploadsRef.current;
    return () => {
      pendingUploads.forEach((url) => deleteImageByPublicUrl(url));
      pendingUploads.clear();
    };
  }, []);

  return { trackUpload, commitImages };
}
