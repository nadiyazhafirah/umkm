/**
 * Konstanta Kategori & Parameter Bisnis Shafina Craft
 * 
 * Nilai konstanta ini mencerminkan aturan bisnis inti proyek:
 * 1. Estimasi PO: Rajutan ~30 hari (1 bulan), Aksesoris & Souvenir ~14 hari (1-2 minggu).
 * 2. Skema Pembayaran: Ready Stock lunas 100% tanpa DP, PO DP minimal 20%.
 * 3. Wilayah Pengiriman: Kota Padang gratis ongkir.
 */

export const PRODUCT_CATEGORIES = [
  { id: "all", label: "Semua Produk" },
  { id: "souvenir", label: "Souvenir", defaultPoDays: 14, defaultPoText: "1-2 Minggu" },
  { id: "aksesoris", label: "Aksesoris", defaultPoDays: 14, defaultPoText: "1-2 Minggu" },
  { id: "rajutan", label: "Rajutan", defaultPoDays: 30, defaultPoText: "1 Bulan" }
];

export const PRODUCT_TYPES = [
  { id: "all", label: "Semua Status" },
  { id: "ready", label: "Ready Stock" },
  { id: "po", label: "Pre-Order (PO)" }
];

export const BUSINESS_RULES = {
  defaultDpPercent: 20,
  freeShippingCity: "Kota Padang",
  supportedCouriers: ["JNE", "J&T", "SiCepat"]
};
