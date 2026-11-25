import { supabase } from "./client";

// Kolom opsional yang mungkin belum dibuat di database (migrasi bertahap).
// Bila Supabase menolak karena kolom belum ada, data tetap disimpan tanpa kolom tersebut.
const OPTIONAL_PRODUCT_COLUMNS = ["subcategory", "is_portfolio", "portfolio_caption"];

function isMissingOptionalColumnError(error) {
  return error?.code === "PGRST204" || OPTIONAL_PRODUCT_COLUMNS.some((column) => error?.message?.includes(column));
}

function stripOptionalColumns(fields) {
  const cleaned = { ...fields };
  OPTIONAL_PRODUCT_COLUMNS.forEach((column) => delete cleaned[column]);
  return cleaned;
}

// Langkah 1: Mengambil daftar produk kriya untuk katalog publik dan dashboard admin
export async function getProducts(options = {}) {
  try {
    let query = supabase.from("products").select("*").order("created_at", { ascending: false });

    // Langkah 1.1: Terapkan penyaringan kategori jika ditentukan dan bukan 'all'
    if (options.category && options.category !== "all") {
      query = query.eq("category", options.category);
    }

    // Langkah 1.2: Terapkan penyaringan ketersediaan stok (ready vs po) jika ditentukan
    if (options.status && options.status !== "all") {
      query = query.eq("status", options.status);
    }

    const { data, error } = await query;
    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error("[getProducts] Terjadi kendala saat memuat produk:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      queryOptions: options,
    });
    throw new Error("Maaf, terjadi kendala saat memuat katalog produk. Silakan coba beberapa saat lagi.", { cause: error });
  }
}

// Langkah 2: Menambahkan produk baru ke database (Khusus Admin)
export async function addProduct(productPayload) {
  try {
    const { data, error } = await supabase.from("products").insert([productPayload]).select().single();

    if (error) {
      // Jika kolom opsional (subcategory / is_portfolio / portfolio_caption) belum ada, simpan tanpa kolom tersebut
      if (isMissingOptionalColumnError(error)) {
        console.warn("[addProduct] Kolom opsional belum ada di DB, menyimpan tanpa kolom tersebut:", error?.message);
        const { data: retryData, error: retryError } = await supabase
          .from("products")
          .insert([stripOptionalColumns(productPayload)])
          .select()
          .single();
        if (retryError) throw retryError;
        return retryData;
      }
      throw error;
    }
    return data;
  } catch (error) {
    console.error("[addProduct] Gagal menambahkan produk baru:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      payload: productPayload,
    });
    throw new Error("Gagal menyimpan produk baru. Silakan periksa kembali isian formulir Anda.", { cause: error });
  }
}

// Langkah 3: Memperbarui informasi atau harga dinamis produk yang ada (Khusus Admin)
export async function updateProduct(productId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("products")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", productId)
      .select()
      .single();

    if (error) {
      // Jika kolom opsional belum ada di Supabase, perbarui tanpa kolom tersebut
      if (isMissingOptionalColumnError(error)) {
        console.warn("[updateProduct] Kolom opsional belum ada di DB, memperbarui tanpa kolom tersebut:", error?.message);
        const { data: retryData, error: retryError } = await supabase
          .from("products")
          .update({ ...stripOptionalColumns(updatedFields), updated_at: new Date().toISOString() })
          .eq("id", productId)
          .select()
          .single();
        if (retryError) throw retryError;
        return retryData;
      }
      throw error;
    }
    return data;
  } catch (error) {
    console.error("[updateProduct] Gagal memperbarui produk:", {
      productId,
      errorCode: error?.code,
      errorMessage: error?.message,
      updatedFields,
    });
    throw new Error("Gagal memperbarui data produk.", { cause: error });
  }
}

// Langkah 4: Menghapus produk dari database (Khusus Admin)
export async function deleteProduct(productId) {
  try {
    const { error } = await supabase.from("products").delete().eq("id", productId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteProduct] Gagal menghapus produk:", {
      productId,
      errorCode: error?.code,
      errorMessage: error?.message,
    });
    throw new Error("Gagal menghapus produk.", { cause: error });
  }
}
