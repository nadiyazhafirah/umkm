import { supabase } from "./client";
import { toFriendlyDbError } from "../utils/dbErrorMessage";

/**
 * Layanan Query Supabase untuk Manajemen Kategori Kriya Shafina Craft
 * Membaca data dinamis murni dari tabel `categories`.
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

    // Mapping data murni dari Supabase
    if (Array.isArray(data)) {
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

    return [];
  } catch (error) {
    console.error("[getCategories] Kendala saat mengambil data kategori:", {
      errorCode: error?.code,
      errorMessage: error?.message,
    });
    return [];
  }
}

// Langkah 2: Menambahkan kategori baru (Khusus Admin)
export async function addCategory(categoryPayload) {
  try {
    const payload = {
      id: categoryPayload.id.trim().toLowerCase().replace(/\s+/g, "-"),
      name: categoryPayload.name.trim(),
      description:
        typeof categoryPayload.description === "string" && categoryPayload.description.trim()
          ? categoryPayload.description.trim()
          : null,
      default_po_days: Number(categoryPayload.defaultPoDays) || 14,
      default_po_text:
        typeof categoryPayload.defaultPoText === "string" && categoryPayload.defaultPoText.trim()
          ? categoryPayload.defaultPoText.trim()
          : `${categoryPayload.defaultPoDays || 14} Hari`,
      cover_image_url:
        typeof categoryPayload.coverImageUrl === "string" && categoryPayload.coverImageUrl.trim()
          ? categoryPayload.coverImageUrl.trim()
          : null,
      display_order: Number(categoryPayload.displayOrder) || 0,
      is_active: categoryPayload.isActive !== false,
    };

    const { data, error } = await supabase.from("categories").insert([payload]).select().single();
    if (error) throw error;
    return data;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "addCategory",
      payload: categoryPayload,
      fallbackMessage: "Kategori baru belum berhasil disimpan. Silakan coba lagi.",
      duplicateMessage: "Kategori dengan nama ini sudah ada. Gunakan nama lain.",
    });
  }
}

// Langkah 3: Memperbarui data kategori (Khusus Admin)
export async function updateCategory(categoryId, updatedFields) {
  try {
    const payload = {
      updated_at: new Date().toISOString(),
    };

    if (updatedFields.name !== undefined) {
      payload.name = typeof updatedFields.name === "string" ? updatedFields.name.trim() : "";
    }
    if (updatedFields.description !== undefined) {
      payload.description =
        typeof updatedFields.description === "string" && updatedFields.description.trim()
          ? updatedFields.description.trim()
          : null;
    }
    if (updatedFields.defaultPoDays !== undefined) {
      payload.default_po_days = Number(updatedFields.defaultPoDays) || 14;
    }
    if (updatedFields.defaultPoText !== undefined) {
      payload.default_po_text =
        typeof updatedFields.defaultPoText === "string" && updatedFields.defaultPoText.trim()
          ? updatedFields.defaultPoText.trim()
          : null;
    }
    if (updatedFields.coverImageUrl !== undefined) {
      payload.cover_image_url =
        typeof updatedFields.coverImageUrl === "string" && updatedFields.coverImageUrl.trim()
          ? updatedFields.coverImageUrl.trim()
          : null;
    }
    if (updatedFields.displayOrder !== undefined) {
      payload.display_order = Number(updatedFields.displayOrder) || 0;
    }
    if (updatedFields.isActive !== undefined) {
      payload.is_active = Boolean(updatedFields.isActive);
    }

    const { data, error } = await supabase
      .from("categories")
      .update(payload)
      .eq("id", categoryId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "updateCategory",
      payload: { categoryId, updatedFields },
      fallbackMessage: "Perubahan kategori belum berhasil disimpan. Silakan coba lagi.",
    });
  }
}

// Langkah 4: Menghapus kategori (Khusus Admin)
export async function deleteCategory(categoryId) {
  try {
    const { error } = await supabase.from("categories").delete().eq("id", categoryId);
    if (error) throw error;
    return true;
  } catch (error) {
    throw toFriendlyDbError(error, {
      sourceTag: "deleteCategory",
      payload: { categoryId },
      fallbackMessage: "Kategori belum berhasil dihapus. Silakan coba lagi.",
      inUseMessage: "Kategori ini masih dipakai oleh produk atau subkategori. Pindahkan produknya dulu, lalu hapus lagi.",
    });
  }
}
