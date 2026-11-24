import { supabase } from "./client";

const LOCAL_LANDING_KEY = "shafina_craft_landing_settings";

/**
 * Helper untuk membaca pengaturan lokal
 */
function getLocalLandingSettings() {
  try {
    const raw = localStorage.getItem(LOCAL_LANDING_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error("[settings] Gagal membaca pengaturan lokal:", err);
  }
  return {};
}

/**
 * Helper untuk menyimpan pengaturan lokal
 */
function saveLocalLandingSettings(settings) {
  try {
    const prev = getLocalLandingSettings();
    localStorage.setItem(LOCAL_LANDING_KEY, JSON.stringify({ ...prev, ...settings }));
  } catch (err) {
    console.error("[settings] Gagal menyimpan pengaturan lokal:", err);
  }
}

// Langkah 1: Mengambil data konfigurasi profil usaha dan operasional Shafina Craft
export async function getBusinessSettings() {
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (error) throw error;

    const localData = getLocalLandingSettings();
    return data ? { ...localData, ...data, ...localData } : localData;
  } catch (error) {
    console.warn("[getBusinessSettings] Menggunakan data lokal pengaturan usaha:", error?.message);
    return getLocalLandingSettings();
  }
}

// Langkah 2: Memperbarui informasi operasional, kontak, rekening DP, atau durasi default PO toko (Khusus Admin)
export async function updateBusinessSettings(updatedFields) {
  // Simpan data lengkap ke LocalStorage terlebih dahulu
  saveLocalLandingSettings(updatedFields);

  const payload = {
    id: "default",
    ...updatedFields,
    updated_at: new Date().toISOString(),
  };

  try {
    const { data, error } = await supabase
      .from("business_settings")
      .upsert(payload, { onConflict: "id" })
      .select()
      .single();

    if (error) {
      // Jika terjadi kendala kolom baru belum termigrasi di DB, simpan kolom inti
      console.warn("[updateBusinessSettings] Menyesuaikan kolom dengan skema database:", error?.message);
      const safePayload = {
        id: "default",
        brand_name: updatedFields.brand_name,
        navbar_subtitle: updatedFields.navbar_subtitle,
        description: updatedFields.description,
        whatsapp_number: updatedFields.whatsapp_number,
        full_address: updatedFields.full_address,
        city: updatedFields.city,
        google_maps_url: updatedFields.google_maps_url,
        google_maps_embed_url: updatedFields.google_maps_embed_url,
        workshop_hours: updatedFields.workshop_hours,
        default_dp_percent: updatedFields.default_dp_percent,
        free_shipping_coverage: updatedFields.free_shipping_coverage,
        catalog_mode: updatedFields.catalog_mode,
        bank_accounts: updatedFields.bank_accounts,
        hero_slides: updatedFields.hero_slides,
        instagram_url: updatedFields.instagram_url,
        tiktok_url: updatedFields.tiktok_url,
        updated_at: new Date().toISOString(),
      };

      const { data: retryData, error: retryError } = await supabase
        .from("business_settings")
        .upsert(safePayload, { onConflict: "id" })
        .select()
        .single();

      if (retryError) throw retryError;
      return { ...updatedFields, ...retryData };
    }

    return { ...updatedFields, ...data };
  } catch (error) {
    console.warn("[updateBusinessSettings] Disimpan ke lokal:", error?.message);
    return updatedFields;
  }
}
