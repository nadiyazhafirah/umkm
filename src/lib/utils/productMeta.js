/**
 * Utilitas Metadata Produk Shafina Craft
 *
 * Menyatukan cara membaca durasi PO dan nama kategori di seluruh halaman publik,
 * agar kartu produk, modal pesanan, dan pesan WhatsApp selalu menampilkan angka yang sama.
 *
 * Hierarki Durasi PO (AGENTS.md Aturan Bisnis 1):
 * 1. Subkategori produk (`subcategory.poDurationDays`)
 * 2. Salinan durasi yang tersimpan di produk saat admin memilih subkategori (`product.po_duration_days`)
 * 3. Kategori induk (`category.defaultPoDays`)
 * 4. Pengaturan global usaha (`business_settings.default_po_duration_<kategori>_days`)
 */

/**
 * @typedef {Object} ProductTaxonomy
 * @property {Array<{id: string, name: string, defaultPoDays?: number}>} [categories] - Daftar kategori aktif
 * @property {Array<{id: string, name: string, poDurationDays?: number}>} [subcategories] - Daftar subkategori aktif
 * @property {Object|null} [settings] - Data pengaturan usaha (business_settings)
 */

// Langkah 1: Mengubah nilai apa pun menjadi jumlah hari positif, atau null jika tidak valid
function toPositiveDays(value) {
  const days = Number(value);
  return Number.isFinite(days) && days > 0 ? Math.round(days) : null;
}

// Langkah 2: Menentukan durasi PO produk mengikuti hierarki subkategori -> kategori -> global
export function resolvePoDurationDays(product, taxonomy = {}) {
  if (!product) return null;
  const { categories = [], subcategories = [], settings = null } = taxonomy;

  // Langkah 2.1: Prioritas 1 - durasi dari subkategori produk
  if (product.subcategory) {
    const matchedSubcategory = subcategories.find((item) => item.id === product.subcategory);
    const subcategoryDays = toPositiveDays(matchedSubcategory?.poDurationDays);
    if (subcategoryDays) return subcategoryDays;
  }

  // Langkah 2.2: Prioritas 2 - durasi yang sudah disalin ke produk oleh admin
  const storedDays = toPositiveDays(product.po_duration_days);
  if (storedDays) return storedDays;

  // Langkah 2.3: Prioritas 3 - durasi standar kategori induk
  const matchedCategory = categories.find((item) => item.id === product.category);
  const categoryDays = toPositiveDays(matchedCategory?.defaultPoDays);
  if (categoryDays) return categoryDays;

  // Langkah 2.4: Prioritas 4 - pengaturan global usaha per kategori
  const globalDays = toPositiveDays(settings?.[`default_po_duration_${product.category}_days`]);
  if (globalDays) return globalDays;

  // Langkah 2.5: Tidak ada data yang bisa dipercaya, biarkan kosong agar UI tidak mengarang angka
  return null;
}

// Langkah 3: Mengambil nama kategori asli dari database (bukan label buatan)
export function resolveCategoryName(product, categories = []) {
  if (!product?.category) return "";
  const matchedCategory = categories.find((item) => item.id === product.category);
  return matchedCategory?.name || matchedCategory?.label || "";
}

// Langkah 4: Memperkaya daftar produk dengan durasi PO dan nama kategori yang sudah diselesaikan
export function enrichProductsWithMeta(products = [], taxonomy = {}) {
  return products.map((product) => ({
    ...product,
    po_duration_days: resolvePoDurationDays(product, taxonomy),
    category_name: resolveCategoryName(product, taxonomy.categories),
  }));
}

// Langkah 5: Rentang durasi PO dari seluruh subkategori/kategori aktif, untuk teks ringkas seperti "3-30 hari"
export function getPoDurationRange(taxonomy = {}) {
  const { categories = [], subcategories = [] } = taxonomy;
  const allDays = [
    ...subcategories.map((item) => toPositiveDays(item.poDurationDays)),
    ...categories.map((item) => toPositiveDays(item.defaultPoDays)),
  ].filter(Boolean);

  if (allDays.length === 0) return null;
  return { minDays: Math.min(...allDays), maxDays: Math.max(...allDays) };
}

// Langkah 6: Teks rentang durasi PO yang jujur, dengan cadangan umum bila data belum termuat
export function formatPoDurationRange(range) {
  if (!range) return "sesuai jenis karya";
  if (range.minDays === range.maxDays) return `~${range.minDays} hari`;
  return `${range.minDays}-${range.maxDays} hari tergantung jenis karya`;
}
