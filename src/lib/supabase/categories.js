import { supabase } from "./client";
import { PRODUCT_CATEGORIES } from "../../constants/categories";

/**
 * Layanan Query Supabase untuk Manajemen Kategori Kriya Shafina Craft
 * Mendukung data dinamis dari tabel `categories` dengan fallback ke konstanta default.
 */

// Langkah 1: Mengambil daftar seluruh kategori untuk navigasi publik dan dashboard admin
export async function getCategories(options = {}) {
  try {
    let query = supabase.from("categories").select("*").order("display_order", { ascending: true });

    // Filter status aktif jika diminta (misal khusus untuk tampilan publik)
    if (options.activeOnly) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;
    if (error) throw error;

    // Jika tabel ada data, mapping ke format standar antarmuka
    if (Array.isArray(data) && data.length > 0) {
      return data.map((cat) => ({
        id: cat.id,
        label: cat.name || cat.label,
        name: cat.name || cat.label,
        description: cat.description || "",
        defaultPoDays: Number(cat.default_po_days) || 14,
        defaultPoText: cat.default_po_text || `${cat.default_po_days || 14} Hari`,
        coverImageUrl: cat.cover_image_url || null,
        displayOrder: Number(cat.display_order) || 0,
        isActive: cat.is_active !== false,
      }));
    }

    // Fallback aman ke konstanta lokal jika tabel belum memiliki baris data
    return PRODUCT_CATEGORIES.filter((c) => c.id !== "all").map((c, idx) => ({
      id: c.id,
      label: c.label,
      name: c.label,
      description:
        c.id === "crochet"
          ? "Tas, dompet, boneka amigurumi, dan karya rajutan tangan teliti."
          : c.id === "accessories"
          ? "Gantungan kunci, strap, bros, dan pernak-pernik pemanis harian."
          : "Pouch, tas serut, dan bingkisan kriya untuk momen spesial.",
      defaultPoDays: c.defaultPoDays,
      defaultPoText: c.defaultPoText,
      coverImageUrl: null,
      displayOrder: idx + 1,
      isActive: true,
    }));
  } catch (error) {
    console.error("[getCategories] Kendala saat mengambil data kategori:", {
      errorCode: error?.code,
      errorMessage: error?.message,
    });

    // Fallback jika terjadi error jaringan agar UI publik tidak pernah blank
    return PRODUCT_CATEGORIES.filter((c) => c.id !== "all").map((c, idx) => ({
      id: c.id,
      label: c.label,
      name: c.label,
      description: "",
      defaultPoDays: c.defaultPoDays,
      defaultPoText: c.defaultPoText,
      coverImageUrl: null,
      displayOrder: idx + 1,
      isActive: true,
    }));
  }
}

// Langkah 2: Menambahkan kategori baru (Khusus Admin)
export async function addCategory(categoryPayload) {
  try {
    const payload = {
      id: categoryPayload.id.trim().toLowerCase().replace(/\s+/g, "-"),
      name: categoryPayload.name.trim(),
      description: categoryPayload.description?.trim() || null,
      default_po_days: Number(categoryPayload.defaultPoDays) || 14,
      default_po_text: categoryPayload.defaultPoText?.trim() || `${categoryPayload.defaultPoDays || 14} Hari`,
      cover_image_url: categoryPayload.coverImageUrl || null,
      display_order: Number(categoryPayload.displayOrder) || 0,
      is_active: categoryPayload.isActive !== false,
    };

    const { data, error } = await supabase.from("categories").insert([payload]).select().single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[addCategory] Gagal menambahkan kategori:", error);
    throw new Error(error?.message || "Gagal menyimpan kategori baru. Periksa isian data Anda.", { cause: error });
  }
}

// Langkah 3: Memperbarui data kategori (Khusus Admin)
export async function updateCategory(categoryId, updatedFields) {
  try {
    const payload = {
      updated_at: new Date().toISOString(),
    };

    if (updatedFields.name !== undefined) payload.name = updatedFields.name.trim();
    if (updatedFields.description !== undefined) payload.description = updatedFields.description.trim();
    if (updatedFields.defaultPoDays !== undefined) payload.default_po_days = Number(updatedFields.defaultPoDays);
    if (updatedFields.defaultPoText !== undefined) payload.default_po_text = updatedFields.defaultPoText.trim();
    if (updatedFields.coverImageUrl !== undefined) payload.cover_image_url = updatedFields.coverImageUrl;
    if (updatedFields.displayOrder !== undefined) payload.display_order = Number(updatedFields.displayOrder);
    if (updatedFields.isActive !== undefined) payload.is_active = Boolean(updatedFields.isActive);

    const { data, error } = await supabase
      .from("categories")
      .update(payload)
      .eq("id", categoryId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateCategory] Gagal memperbarui kategori:", error);
    throw new Error(error?.message || "Gagal memperbarui kategori.", { cause: error });
  }
}

// Langkah 4: Menghapus kategori (Khusus Admin)
export async function deleteCategory(categoryId) {
  try {
    const { error } = await supabase.from("categories").delete().eq("id", categoryId);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteCategory] Gagal menghapus kategori:", error);
    throw new Error(error?.message || "Gagal menghapus kategori.", { cause: error });
  }
}
