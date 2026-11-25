import { supabase } from "./client";
import { toFriendlyDbError } from "../utils/dbErrorMessage";

/**
 * Langkah 1: Mengambil daftar seluruh subkategori murni dari Supabase
 * Mendukung filter status aktif dan penyaringan kategori induk
 */
export async function getSubcategories(options = {}) {
  try {
    let query = supabase.from("subcategories").select("*").order("display_order", { ascending: true });

    if (options.activeOnly) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;
    if (error) throw error;

    // Mapping murni dari tabel Supabase tanpa fallback hardcode
    if (Array.isArray(data)) {
      return data.map((item) => ({
        id: item.id,
        name: item.name,
        categoryIds: Array.isArray(item.category_ids) ? item.category_ids : [],
        poDurationDays: Number(item.po_duration_days) > 0 ? Number(item.po_duration_days) : 14,
        poDurationText: item.po_duration_text || "",
        displayOrder: Number(item.display_order) || 0,
        isActive: item.is_active !== false,
      }));
    }

    return [];
  } catch (error) {
    console.warn("[getSubcategories] Kendala saat mengambil data subkategori:", error?.message);
    return [];
  }
}

/**
 * Langkah 2: Menambahkan subkategori baru (Khusus Admin)
 */
export async function addSubcategory(subcategoryPayload) {
  const newSubcategory = {
    id: subcategoryPayload.id.trim().toLowerCase().replace(/\s+/g, "-"),
    name: subcategoryPayload.name.trim(),
    category_ids: Array.isArray(subcategoryPayload.categoryIds) ? subcategoryPayload.categoryIds : [],
    po_duration_days: Number(subcategoryPayload.poDurationDays) > 0 ? Number(subcategoryPayload.poDurationDays) : 14,
    po_duration_text: subcategoryPayload.poDurationText || "",
    display_order: Number(subcategoryPayload.displayOrder) || 0,
    is_active: subcategoryPayload.isActive !== false,
  };

  try {
    const { data, error } = await supabase.from("subcategories").insert([newSubcategory]).select().single();
    if (error) {
      // Jika kolom po_duration_days belum dibuat di Supabase (PGRST204), fallback tanpa kolom tersebut
      if (error.code === "PGRST204" || error.message?.includes("po_duration_days")) {
        console.warn("[addSubcategory] Kolom po_duration_days belum ada di tabel Supabase, mencoba simpan dasar...");
        const fallbackPayload = {
          id: newSubcategory.id,
          name: newSubcategory.name,
          category_ids: newSubcategory.category_ids,
          display_order: newSubcategory.display_order,
          is_active: newSubcategory.is_active,
        };
        const { data: fbData, error: fbError } = await supabase
          .from("subcategories")
          .insert([fallbackPayload])
          .select()
          .single();
        if (fbError) throw fbError;
        return fbData;
      }
      throw error;
    }
    return data;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "addSubcategory",
      payload: subcategoryPayload,
      fallbackMessage: "Subkategori baru belum berhasil disimpan. Silakan coba lagi.",
      duplicateMessage: "Subkategori dengan nama ini sudah ada. Gunakan nama lain.",
    });
  }
}

/**
 * Langkah 3: Memperbarui subkategori yang ada (Khusus Admin)
 */
export async function updateSubcategory(subcategoryId, updatedFields) {
  const payload = {};
  if (updatedFields.name !== undefined) payload.name = updatedFields.name.trim();
  if (updatedFields.categoryIds !== undefined) payload.category_ids = updatedFields.categoryIds;
  if (updatedFields.poDurationDays !== undefined) payload.po_duration_days = Number(updatedFields.poDurationDays) > 0 ? Number(updatedFields.poDurationDays) : 14;
  if (updatedFields.poDurationText !== undefined) payload.po_duration_text = updatedFields.poDurationText;
  if (updatedFields.displayOrder !== undefined) payload.display_order = Number(updatedFields.displayOrder) || 0;
  if (updatedFields.isActive !== undefined) payload.is_active = updatedFields.isActive;

  try {
    const { data, error } = await supabase
      .from("subcategories")
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", subcategoryId)
      .select()
      .single();

    if (error) {
      // Jika kolom po_duration_days belum dibuat di Supabase (PGRST204), fallback update tanpa kolom tersebut
      if (error.code === "PGRST204" || error.message?.includes("po_duration_days")) {
        console.warn("[updateSubcategory] Kolom po_duration_days belum ada di tabel Supabase, mencoba update dasar...");
        const fallbackPayload = { ...payload };
        delete fallbackPayload.po_duration_days;
        delete fallbackPayload.po_duration_text;
        const { data: fbData, error: fbError } = await supabase
          .from("subcategories")
          .update({ ...fallbackPayload, updated_at: new Date().toISOString() })
          .eq("id", subcategoryId)
          .select()
          .single();
        if (fbError) throw fbError;
        return fbData;
      }
      throw error;
    }
    return data;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "updateSubcategory",
      payload: { subcategoryId, updatedFields },
      fallbackMessage: "Perubahan subkategori belum berhasil disimpan. Silakan coba lagi.",
    });
  }
}

/**
 * Langkah 4: Menghapus subkategori dari sistem (Khusus Admin)
 */
export async function deleteSubcategory(subcategoryId) {
  try {
    const { error } = await supabase.from("subcategories").delete().eq("id", subcategoryId);
    if (error) throw error;
    return true;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "deleteSubcategory",
      payload: { subcategoryId },
      fallbackMessage: "Subkategori belum berhasil dihapus. Silakan coba lagi.",
      inUseMessage: "Subkategori ini masih dipakai oleh produk. Pindahkan produknya dulu, lalu hapus lagi.",
    });
  }
}
