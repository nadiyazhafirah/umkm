import { supabase } from "./client";

// Langkah 1: Mengambil data konfigurasi profil usaha dan operasional Shafina Craft
export async function getBusinessSettings() {
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[getBusinessSettings] Terjadi kendala saat mengambil pengaturan usaha:", {
      errorCode: error?.code,
      errorMessage: error?.message,
    });
    throw new Error("Maaf, terjadi kendala saat memuat pengaturan usaha.", { cause: error });
  }
}

// Langkah 2: Memperbarui informasi operasional, kontak, rekening DP, atau durasi default PO toko (Khusus Admin)
export async function updateBusinessSettings(updatedFields) {
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .upsert(
        { id: "default", ...updatedFields, updated_at: new Date().toISOString() },
        { onConflict: "id" }
      )
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateBusinessSettings] Gagal memperbarui pengaturan usaha:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      updatedFields,
    });
    throw new Error("Gagal memperbarui pengaturan usaha.", { cause: error });
  }
}
