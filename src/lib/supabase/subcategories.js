import { supabase } from "./client";
import { DEFAULT_SUBCATEGORIES } from "../../constants/categories";

const LOCAL_STORAGE_KEY = "shafina_craft_subcategories";

/**
 * Helper untuk mengambil subkategori dari LocalStorage (fallback luring / offline)
 */
function getLocalSubcategories() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error("[subcategories] Gagal membaca LocalStorage:", err);
  }
  return DEFAULT_SUBCATEGORIES;
}

/**
 * Helper untuk menyimpan subkategori ke LocalStorage
 */
function saveLocalSubcategories(data) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("[subcategories] Gagal menyimpan ke LocalStorage:", err);
  }
}

/**
 * Langkah 1: Mengambil daftar seluruh subkategori
 * Mendukung filter status aktif dan penyaringan kategori induk
 */
export async function getSubcategories(options = {}) {
  try {
    let query = supabase.from("subcategories").select("*").order("display_order", { ascending: true });

    if (options.activeOnly) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;

    // Jika tabel ada di Supabase dan mengembalikan data
    if (!error && Array.isArray(data) && data.length > 0) {
      const mapped = data.map((item) => ({
        id: item.id,
        name: item.name,
        categoryIds: Array.isArray(item.category_ids) ? item.category_ids : [],
        displayOrder: Number(item.display_order) || 0,
        isActive: item.is_active !== false,
      }));
      saveLocalSubcategories(mapped);
      return mapped;
    }

    // Fallback ke LocalStorage atau daftar default
    return getLocalSubcategories();
  } catch (error) {
    console.warn("[getSubcategories] Menggunakan data lokal subkategori:", error?.message);
    return getLocalSubcategories();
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
    display_order: Number(subcategoryPayload.displayOrder) || 0,
    is_active: subcategoryPayload.isActive !== false,
  };

  try {
    const { data, error } = await supabase.from("subcategories").insert([newSubcategory]).select().single();
    if (error) throw error;

    // Sinkronisasi ke LocalStorage
    const currentLocal = getLocalSubcategories();
    const updatedLocal = [...currentLocal, {
      id: data.id,
      name: data.name,
      categoryIds: data.category_ids,
      displayOrder: data.display_order,
      isActive: data.is_active,
    }];
    saveLocalSubcategories(updatedLocal);

    return data;
  } catch (error) {
    console.warn("[addSubcategory] Supabase tidak tersedia, menyimpan ke lokal:", error?.message);
    // Simpan di LocalStorage
    const currentLocal = getLocalSubcategories();
    const formatted = {
      id: newSubcategory.id,
      name: newSubcategory.name,
      categoryIds: newSubcategory.category_ids,
      displayOrder: newSubcategory.display_order,
      isActive: newSubcategory.is_active,
    };
    const updatedLocal = [...currentLocal.filter((s) => s.id !== formatted.id), formatted];
    saveLocalSubcategories(updatedLocal);
    return formatted;
  }
}

/**
 * Langkah 3: Memperbarui subkategori yang ada (Khusus Admin)
 */
export async function updateSubcategory(subcategoryId, updatedFields) {
  const payload = {};
  if (updatedFields.name !== undefined) payload.name = updatedFields.name.trim();
  if (updatedFields.categoryIds !== undefined) payload.category_ids = updatedFields.categoryIds;
  if (updatedFields.displayOrder !== undefined) payload.display_order = Number(updatedFields.displayOrder) || 0;
  if (updatedFields.isActive !== undefined) payload.is_active = updatedFields.isActive;

  try {
    const { data, error } = await supabase
      .from("subcategories")
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", subcategoryId)
      .select()
      .single();

    if (error) throw error;

    // Sinkronisasi ke LocalStorage
    const currentLocal = getLocalSubcategories();
    const updatedLocal = currentLocal.map((item) =>
      item.id === subcategoryId
        ? {
            ...item,
            name: data.name,
            categoryIds: data.category_ids,
            displayOrder: data.display_order,
            isActive: data.is_active,
          }
        : item
    );
    saveLocalSubcategories(updatedLocal);

    return data;
  } catch (error) {
    console.warn("[updateSubcategory] Supabase tidak tersedia, memperbarui di lokal:", error?.message);
    const currentLocal = getLocalSubcategories();
    const updatedLocal = currentLocal.map((item) =>
      item.id === subcategoryId
        ? {
            ...item,
            name: updatedFields.name !== undefined ? updatedFields.name : item.name,
            categoryIds: updatedFields.categoryIds !== undefined ? updatedFields.categoryIds : item.categoryIds,
            displayOrder: updatedFields.displayOrder !== undefined ? updatedFields.displayOrder : item.displayOrder,
            isActive: updatedFields.isActive !== undefined ? updatedFields.isActive : item.isActive,
          }
        : item
    );
    saveLocalSubcategories(updatedLocal);
    return updatedLocal.find((s) => s.id === subcategoryId);
  }
}

/**
 * Langkah 4: Menghapus subkategori dari sistem (Khusus Admin)
 */
export async function deleteSubcategory(subcategoryId) {
  try {
    const { error } = await supabase.from("subcategories").delete().eq("id", subcategoryId);
    if (error) throw error;
  } catch (error) {
    console.warn("[deleteSubcategory] Supabase tidak tersedia, menghapus dari lokal:", error?.message);
  }

  // Hapus dari LocalStorage
  const currentLocal = getLocalSubcategories();
  const updatedLocal = currentLocal.filter((item) => item.id !== subcategoryId);
  saveLocalSubcategories(updatedLocal);
  return true;
}
