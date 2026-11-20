import { supabase } from "./client";

// Langkah 1: Mengambil daftar pertanyaan FAQ yang telah diurutkan berdasarkan kolom display_order
export async function getFaqs(onlyActive = true) {
  try {
    let query = supabase.from("faqs").select("*").order("display_order", { ascending: true });

    // Langkah 1.1: Pada landing page publik, hanya ambil pertanyaan yang aktif
    if (onlyActive) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;
    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error("[getFaqs] Terjadi kendala saat memuat FAQ:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      onlyActive,
    });
    throw new Error("Maaf, terjadi kendala saat memuat daftar pertanyaan FAQ.", { cause: error });
  }
}

// Langkah 2: Menambahkan butir pertanyaan FAQ baru (Khusus Admin)
export async function addFaq(faqPayload) {
  try {
    const { data, error } = await supabase.from("faqs").insert([faqPayload]).select().single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[addFaq] Gagal menambahkan pertanyaan FAQ baru:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      payload: faqPayload,
    });
    throw new Error("Gagal menambahkan pertanyaan FAQ baru.", { cause: error });
  }
}

// Langkah 3: Memperbarui teks pertanyaan, jawaban, urutan tampilan, atau status aktif FAQ (Khusus Admin)
export async function updateFaq(faqId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("faqs")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", faqId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateFaq] Gagal memperbarui FAQ:", {
      faqId,
      errorCode: error?.code,
      errorMessage: error?.message,
      updatedFields,
    });
    throw new Error("Gagal memperbarui pertanyaan FAQ.", { cause: error });
  }
}

// Langkah 4: Menghapus butir pertanyaan FAQ dari database (Khusus Admin)
export async function deleteFaq(faqId) {
  try {
    const { error } = await supabase.from("faqs").delete().eq("id", faqId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteFaq] Gagal menghapus FAQ:", {
      faqId,
      errorCode: error?.code,
      errorMessage: error?.message,
    });
    throw new Error("Gagal menghapus pertanyaan FAQ.", { cause: error });
  }
}
