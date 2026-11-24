import { supabase } from "./client";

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
      // Jika kolom subcategory belum ada di Supabase, coba simpan tanpa kolom subcategory
      if (error?.message?.includes("subcategory") || error?.code === "PGRST204") {
        console.warn("[addProduct] Kolom subcategory belum ada di DB, menyimpan tanpa kolom tersebut:", error?.message);
        const fallbackPayload = { ...productPayload };
        delete fallbackPayload.subcategory;
        const { data: retryData, error: retryError } = await supabase
          .from("products")
          .insert([fallbackPayload])
          .select()
          .single();
        if (retryError) throw retryError;
        return { ...retryData, subcategory: productPayload.subcategory };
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
      // Jika kolom subcategory belum ada di Supabase, coba update tanpa kolom subcategory
      if (error?.message?.includes("subcategory") || error?.code === "PGRST204") {
        console.warn("[updateProduct] Kolom subcategory belum ada di DB, memperbarui tanpa kolom tersebut:", error?.message);
        const fallbackFields = { ...updatedFields };
        delete fallbackFields.subcategory;
        const { data: retryData, error: retryError } = await supabase
          .from("products")
          .update({ ...fallbackFields, updated_at: new Date().toISOString() })
          .eq("id", productId)
          .select()
          .single();
        if (retryError) throw retryError;
        return { ...retryData, subcategory: updatedFields.subcategory };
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
