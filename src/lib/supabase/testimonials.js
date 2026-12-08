import { supabase } from "./client";

// Langkah 1: Mengambil daftar ulasan kepuasan pelanggan untuk carousel landing page atau dashboard admin
export async function getTestimonials(onlyActive = true) {
  try {
    let query = supabase.from("testimonials").select("*").order("created_at", { ascending: false });

    // Langkah 1.1: Pada landing page publik, hanya tampilkan ulasan yang berstatus aktif
    if (onlyActive) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;
    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error("[getTestimonials] Terjadi kendala saat mengambil testimoni:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      onlyActive,
    });
    throw new Error("Maaf, terjadi kendala saat memuat ulasan pelanggan.", { cause: error });
  }
}

// Langkah 2: Menambahkan testimoni baru (Khusus Admin)
export async function addTestimonial(testimonialPayload) {
  try {
    const { data, error } = await supabase.from("testimonials").insert([testimonialPayload]).select().single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[addTestimonial] Gagal menambahkan testimoni:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      payload: testimonialPayload,
    });
    throw new Error("Gagal menambahkan ulasan pelanggan.", { cause: error });
  }
}

// Langkah 3: Memperbarui ulasan pelanggan atau moderasi status aktif/featured (Khusus Admin)
export async function updateTestimonial(testimonialId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("testimonials")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", testimonialId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateTestimonial] Gagal memperbarui ulasan pelanggan:", {
      testimonialId,
      errorCode: error?.code,
      errorMessage: error?.message,
      updatedFields,
    });
    throw new Error("Gagal memperbarui ulasan pelanggan.", { cause: error });
  }
}

// Langkah 4: Menghapus testimoni dari database (Khusus Admin)
export async function deleteTestimonial(testimonialId) {
  try {
    const { error } = await supabase.from("testimonials").delete().eq("id", testimonialId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteTestimonial] Gagal menghapus testimoni:", {
      testimonialId,
      errorCode: error?.code,
      errorMessage: error?.message,
    });
    throw new Error("Gagal menghapus ulasan pelanggan.", { cause: error });
  }
}

// Langkah 5: Mengirimkan ulasan mandiri oleh customer dari landing page publik (Status otomatis: is_active = false / Menunggu Moderasi)
export async function submitCustomerReview(payload) {
  try {
    const sanitizedPayload = {
      customer_name: payload.customer_name?.trim(),
      customer_city: payload.customer_city?.trim() || "Kota Padang",
      rating: Math.min(5, Math.max(1, Number(payload.rating) || 5)),
      review_text: payload.review_text?.trim(),
      product_name: payload.product_name?.trim() || null,
      avatar_url: payload.avatar_url || null,
      avatar_storage_path: payload.avatar_storage_path || null,
      is_active: false, // Wajib false: Menunggu moderasi pengelola/admin di dashboard
      is_featured: false,
    };

    // Langkah 5.1: Simpan tanpa .select(). Pembeli (anon) hanya boleh membaca ulasan yang sudah aktif,
    // sehingga meminta baris yang baru dibuat (masih nonaktif) akan ditolak oleh RLS.
    const { error } = await supabase.from("testimonials").insert([sanitizedPayload]);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[submitCustomerReview] Gagal mengirimkan ulasan customer:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      payload,
    });
    throw new Error("Maaf, terjadi kendala saat mengirimkan ulasan. Silakan coba beberapa saat lagi.", { cause: error });
  }
}

// Langkah 6: Menghitung jumlah ulasan pembeli yang menunggu moderasi (untuk badge navigasi admin)
export async function countPendingTestimonials() {
  try {
    const { count, error } = await supabase
      .from("testimonials")
      .select("id", { count: "exact", head: true })
      .eq("is_active", false);
    if (error) throw error;
    return count || 0;
  } catch (error) {
    console.error("[countPendingTestimonials] Gagal menghitung ulasan menunggu moderasi:", {
      errorCode: error?.code,
      errorMessage: error?.message,
    });
    return 0;
  }
}