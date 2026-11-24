/**
 * Konstanta Kategori & Parameter Bisnis Shafina Craft
 * 
 * Nilai konstanta ini 100% selaras dengan skema database PostgreSQL Supabase:
 * 1. Kategori Database Constraint: 'crochet', 'accessories', 'souvenir'.
 * 2. Estimasi PO: Rajutan ~30 hari (1 bulan), Aksesoris & Souvenir ~14 hari (1-2 minggu).
 * 3. Skema Pembayaran: Ready Stock lunas 100% tanpa DP, PO DP minimal 20%.
 * 4. Wilayah Pengiriman: Kota Padang gratis ongkir.
 */

// Langkah 1: Daftar kategori kriya selaras dengan CHECK constraint Supabase
export const PRODUCT_CATEGORIES = [
  { id: "all", label: "Semua Kategori", defaultPoDays: 0, defaultPoText: "-" },
  { id: "crochet", label: "Rajutan", defaultPoDays: 30, defaultPoText: "1 Bulan (~30 Hari)" },
  { id: "bros", label: "Bros", defaultPoDays: 14, defaultPoText: "1-2 Minggu (~14 Hari)" },
  { id: "accessories", label: "Aksesoris", defaultPoDays: 14, defaultPoText: "1-2 Minggu (~14 Hari)" },
  { id: "souvenir", label: "Souvenir", defaultPoDays: 14, defaultPoText: "1-2 Minggu (~14 Hari)" },
];

// Alias CATEGORIES untuk kemudahan impor
export const CATEGORIES = PRODUCT_CATEGORIES;

// Langkah 1.1: Daftar subkategori bawaan dengan relasi multi-induk (Cross-Category)
export const DEFAULT_SUBCATEGORIES = [
  {
    id: "bros-akrilik",
    name: "Bros Akrilik",
    categoryIds: ["bros", "accessories"],
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "bros-rajutan",
    name: "Bros Rajutan",
    categoryIds: ["bros", "crochet"],
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "tas-rajut",
    name: "Tas Rajut",
    categoryIds: ["crochet"],
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "boneka-amigurumi",
    name: "Boneka Amigurumi",
    categoryIds: ["crochet", "souvenir"],
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "gantungan-kunci",
    name: "Gantungan Kunci",
    categoryIds: ["accessories", "crochet", "souvenir"],
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "konektor-masker",
    name: "Konektor Masker",
    categoryIds: ["accessories", "crochet"],
    displayOrder: 6,
    isActive: true,
  },
  {
    id: "souvenir-pernikahan",
    name: "Souvenir Pernikahan",
    categoryIds: ["souvenir"],
    displayOrder: 7,
    isActive: true,
  },
];

// Langkah 2: Opsi filter status stok etalase
export const STATUS_FILTERS = [
  { id: "all", label: "Semua Tipe" },
  { id: "ready", label: "Ready Stock" },
  { id: "po", label: "Pre-Order (PO)" },
];

export const PRODUCT_TYPES = STATUS_FILTERS;

// Langkah 3: Parameter aturan bisnis inti Shafina Craft
export const BUSINESS_RULES = {
  defaultDpPercent: 20,
  freeShippingCity: "Kota Padang",
  workshopAddress: "Jl. Alai Parak Kopi No. 14, Alai Parak Kopi, Kec. Padang Utara, Kota Padang, Sumatera Barat",
  defaultPoDurationCrochetDays: 30,
  defaultPoDurationAccessoriesDays: 14,
  defaultPoDurationSouvenirDays: 14,
  supportedCouriers: ["JNE", "J&T", "SiCepat"],
};

// Langkah 4: Helper untuk mendapatkan label dan durasi default kategori
export function getCategoryDetails(categoryId) {
  const found = PRODUCT_CATEGORIES.find((cat) => cat.id === categoryId);
  return found || { id: categoryId, label: categoryId, defaultPoDays: 14, defaultPoText: "1-2 Minggu" };
}

// Langkah 5: Helper untuk menyaring subkategori yang terhubung ke suatu kategori utama
export function getSubcategoriesForCategory(subcategories, categoryId) {
  if (!Array.isArray(subcategories)) return [];
  if (!categoryId || categoryId === "all") return subcategories;
  return subcategories.filter(
    (sub) => Array.isArray(sub.categoryIds) && sub.categoryIds.includes(categoryId)
  );
}

// Langkah 6: Helper untuk mendapatkan nama-nama kategori induk dari sebuah subkategori
export function getParentCategoryNames(categoryIds, availableCategories) {
  if (!Array.isArray(categoryIds) || !Array.isArray(availableCategories)) return [];
  return categoryIds
    .map((cid) => {
      const match = availableCategories.find((c) => c.id === cid);
      return match ? match.name || match.label : cid;
    })
    .filter(Boolean);
}
