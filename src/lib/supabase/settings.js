import { supabase } from "./client";

/**
 * Layanan Pengaturan Usaha Shafina Craft (tabel `business_settings`, baris id = "default")
 *
 * Aturan penting:
 * - Server Supabase adalah SATU-SATUNYA sumber data. Tidak ada salinan localStorage yang bisa
 *   menimpa data server, sehingga yang dilihat admin = yang dilihat pembeli.
 * - Penyimpanan yang gagal SELALU dilaporkan sebagai error (tidak pernah pura-pura berhasil).
 */

// Kunci localStorage versi lama. Dibersihkan agar salinan lama tidak lagi menimpa data server.
const LEGACY_LOCAL_KEY = "shafina_craft_landing_settings";
const MAX_MISSING_COLUMN_RETRIES = 8;

// Langkah 0: Hapus salinan lokal versi lama (sekali jalan, aman bila localStorage tidak tersedia)
function clearLegacyLocalSettings() {
  try {
    localStorage.removeItem(LEGACY_LOCAL_KEY);
  } catch {
    // localStorage bisa diblokir di mode privat; tidak perlu tindakan apa pun
  }
}

// Langkah 0.1: Baca nama kolom yang belum ada di database dari pesan error PostgREST (PGRST204)
function getMissingColumnName(error) {
  if (error?.code !== "PGRST204") return null;
  const match = String(error?.message || "").match(/'([^']+)' column/);
  return match ? match[1] : null;
}

// Langkah 1: Ambil pengaturan untuk halaman PUBLIK.
// Tidak melempar error agar etalase tetap tampil; bila gagal, kembalikan objek kosong
// (komponen publik sudah menyembunyikan elemen yang datanya kosong).
export async function getBusinessSettings() {
  clearLegacyLocalSettings();
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();
    if (error) throw error;
    return data || {};
  } catch (error) {
    console.error("[getBusinessSettings] Gagal memuat pengaturan usaha dari server:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      errorStack: error?.stack,
    });
    return {};
  }
}

// Langkah 2: Ambil pengaturan untuk halaman ADMIN.
// Melempar error bila gagal, agar admin tidak mengedit nilai kosong lalu tanpa sengaja menimpa data server.
export async function getBusinessSettingsForAdmin() {
  clearLegacyLocalSettings();
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();
    if (error) throw error;
    return data || {};
  } catch (error) {
    console.error("[getBusinessSettingsForAdmin] Gagal memuat pengaturan usaha:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      errorStack: error?.stack,
    });
    throw new Error("Maaf, pengaturan toko belum berhasil dimuat. Periksa koneksi internet, lalu coba lagi.", {
      cause: error,
    });
  }
}

/**
 * @typedef {Object} SaveSettingsResult
 * @property {Object} savedSettings - Data yang benar-benar tersimpan di server
 * @property {string[]} droppedFields - Kolom yang tidak tersimpan karena belum ada di database
 */

// Langkah 3: Simpan pengaturan ke server (khusus admin).
// Bila database belum punya kolom tertentu (migrasi belum dijalankan), kolom itu dilewati
// dan namanya DILAPORKAN lewat `droppedFields`, bukan disembunyikan.
/** @returns {Promise<SaveSettingsResult>} */
export async function updateBusinessSettings(updatedFields) {
  let payload = { id: "default", ...updatedFields, updated_at: new Date().toISOString() };
  const droppedFields = [];

  try {
    for (let attempt = 0; attempt <= MAX_MISSING_COLUMN_RETRIES; attempt += 1) {
      const { data, error } = await supabase
        .from("business_settings")
        .upsert(payload, { onConflict: "id" })
        .select()
        .single();

      if (!error) {
        return { savedSettings: data, droppedFields };
      }

      // Langkah 3.1: Kolom belum ada -> buang kolom itu, catat, lalu coba lagi
      const missingColumn = getMissingColumnName(error);
      if (missingColumn && missingColumn in payload && missingColumn !== "id") {
        droppedFields.push(missingColumn);
        payload = { ...payload };
        delete payload[missingColumn];
        continue;
      }
      throw error;
    }
    throw new Error("Terlalu banyak kolom pengaturan yang belum ada di database.");
  } catch (error) {
    // Langkah 3.2 (Untuk Developer): catat detail teknis lengkap
    console.error("[updateBusinessSettings] Gagal menyimpan pengaturan usaha:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      errorStack: error?.stack,
      droppedFields,
      payloadKeys: Object.keys(payload),
    });
    // Langkah 3.3 (Untuk Pengguna): pesan aman tanpa istilah teknis
    throw new Error(
      "Pengaturan belum tersimpan ke server. Periksa koneksi internet Anda, lalu tekan Simpan lagi.",
      { cause: error }
    );
  }
}
