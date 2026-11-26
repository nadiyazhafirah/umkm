import { supabase } from "./client";
import { toFriendlyDbError } from "../utils/dbErrorMessage";

/**
 * @typedef {Object} GalleryItem
 * @property {string} id - UUID foto galeri
 * @property {string} image_url - URL publik foto pesanan custom
 * @property {string} title - Judul pesanan, misal "Souvenir pernikahan Rina & Andi"
 * @property {string|null} caption - Keterangan opsional, misal "150 pcs gantungan kunci, Mei 2026"
 * @property {string|null} category_id - Kategori (opsional) untuk filter di halaman /galeri
 * @property {number} display_order - Urutan tampil (1 = paling awal)
 * @property {boolean} is_active - true = tampil di halaman publik
 */

// Langkah 1: Ambil foto galeri pesanan, urut sesuai display_order
// onlyActive = true untuk halaman publik, false untuk admin
export async function getGalleryItems(onlyActive = true) {
  try {
    let query = supabase
      .from("gallery_items")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (onlyActive) query = query.eq("is_active", true);

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("[getGalleryItems] Gagal memuat galeri pesanan:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      onlyActive,
    });
    // Langkah 1.1: Tabel belum dibuat (berkas supabase/gallery-items.sql belum dijalankan)
    const rawMessage = String(error?.message || "").toLowerCase();
    const isTableMissing =
      error?.code === "42P01" || error?.code === "PGRST205" || (rawMessage.includes("gallery_items") && rawMessage.includes("schema cache"));
    const friendlyError = new Error(
      isTableMissing
        ? "Fitur Galeri belum diaktifkan di database. Minta pengembang menjalankan berkas supabase/gallery-items.sql."
        : "Maaf, galeri pesanan belum berhasil dimuat.",
      { cause: error }
    );
    friendlyError.isTableMissing = isTableMissing;
    throw friendlyError;
  }
}

// Langkah 2: Tambah foto galeri baru (Khusus Admin)
export async function addGalleryItem(payload) {
  try {
    const { data, error } = await supabase.from("gallery_items").insert([payload]).select().single();
    if (error) throw error;
    return data;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "addGalleryItem",
      fallbackMessage: "Foto galeri belum berhasil ditambahkan. Silakan coba lagi.",
      payload,
    });
  }
}

// Langkah 3: Perbarui judul, keterangan, kategori, urutan, atau status tampil (Khusus Admin)
export async function updateGalleryItem(itemId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("gallery_items")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", itemId)
      .select()
      .single();
    if (error) throw error;
    return data;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "updateGalleryItem",
      fallbackMessage: "Perubahan galeri belum tersimpan. Silakan coba lagi.",
      payload: { itemId, updatedFields },
    });
  }
}

// Langkah 4: Hapus foto galeri dari database (file foto dihapus terpisah oleh halaman admin)
export async function deleteGalleryItem(itemId) {
  try {
    const { error } = await supabase.from("gallery_items").delete().eq("id", itemId);
    if (error) throw error;
    return true;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "deleteGalleryItem",
      fallbackMessage: "Foto galeri belum berhasil dihapus. Silakan coba lagi.",
      payload: { itemId },
    });
  }
}
