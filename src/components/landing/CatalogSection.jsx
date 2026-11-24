import { useState, useMemo } from "react";
import { Search, X, Package, Sparkles, RefreshCw } from "lucide-react";
import ProductCard from "./ProductCard";
import { PRODUCT_CATEGORIES, STATUS_FILTERS } from "../../constants/categories";

/**
 * Seksi Katalog Produk Interaktif Shafina Craft
 * Mendukung Penyaringan Real-Time & Model Hybrid Adaptif (Harga vs Galeri Konsultasi)
 */
export default function CatalogSection({
  products = [],
  isLoading = false,
  catalogMode = "hybrid",
  onOrderProduct,
  onAddToCart,
  onInquiryProduct,
  onOpenCustomModal,
}) {
  // State Filter & Pencarian
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Penyaringan Produk di sisi klien secara real-time
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, searchQuery, selectedCategory, selectedStatus]);

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedStatus("all");
  }

  return (
    <section id="catalog" className="py-12 sm:py-16 bg-white border-y border-[#EFE6E9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* =====================================================================
            HEADER SEKSI BERSIH TANPA BADGE DEKORATIF REDUNDAN (AGENTS.md Aturan 11)
            ===================================================================== */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427]">
            Katalog Produk &amp; Kreasi Kriya
          </h2>
          <p className="text-xs sm:text-sm text-[#75676B] mt-2 sm:mt-2.5 leading-relaxed">
            Temukan koleksi rajutan handmade teliti, aksesoris, dan souvenir khas Padang. Tersedia
            pilihan produk siap kirim (ready stock) maupun kustomisasi pre-order (PO).
          </p>

          {/* Banner Informasi Mode Galeri jika diaktifkan secara global */}
          {catalogMode === "gallery" && (
            <div className="mt-4 p-3 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] text-xs text-[#8C8084] flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B84A5E] shrink-0" />
              <span>
                Mode Portofolio Aktif: Seluruh produk dipamerkan sebagai etalase karya. Hubungi pengrajin
                via WhatsApp untuk estimasi harga &amp; waktu pengerjaan.
              </span>
            </div>
          )}
        </div>

        {/* =====================================================================
            BILAH KONTROL PENCARIAN & PENYARINGAN KATEGORI
            ===================================================================== */}
        <div className="space-y-4 mb-8">
          {/* Baris 1: Kolom Pencarian Cepat */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-[#B3A4A9] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari tas rajut, amigurumi, bros, gantungan kunci..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FAF6F7] border border-[#EFE6E9] text-xs sm:text-sm text-[#2E2427] placeholder-[#B3A4A9] focus:outline-none focus:border-[#B84A5E] focus:bg-white transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-1 rounded-full text-[#8C8084] hover:text-[#2E2427] absolute right-2.5 top-1/2 -translate-y-1/2"
                aria-label="Bersihkan pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Baris 2: Tombol Pil Filter Kategori (Horizontal Scrollable pada Mobile) */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer min-h-[36px] ${
                    isSelected
                      ? "bg-[#B84A5E] text-white shadow-2xs"
                      : "bg-[#FAF6F7] text-[#6E6266] hover:bg-[#F5EDF0] border border-[#EFE6E9]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Baris 3: Tombol Filter Status Stok (Ready vs PO) */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {STATUS_FILTERS.map((status) => {
              const isSelected = selectedStatus === status.id;
              return (
                <button
                  key={status.id}
                  type="button"
                  onClick={() => setSelectedStatus(status.id)}
                  className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all cursor-pointer min-h-[32px] ${
                    isSelected
                      ? "bg-[#2E2427] text-white"
                      : "bg-white text-[#8C8084] hover:text-[#2E2427] border border-[#EFE6E9]"
                  }`}
                >
                  {status.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            GRID PRODUK KRIYA (MOBILE-FIRST 2 KOLOM KE 3/4 KOLOM)
            ===================================================================== */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl border border-[#EFE6E9] p-3 space-y-3 animate-pulse"
              >
                <div className="aspect-square w-full bg-[#FAF6F7] rounded-xl" />
                <div className="h-3 w-1/3 bg-[#FAF6F7] rounded-full" />
                <div className="h-4 w-3/4 bg-[#FAF6F7] rounded-full" />
                <div className="h-4 w-1/2 bg-[#FAF6F7] rounded-full" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-10 sm:p-14 text-center bg-[#FFF9F5] rounded-3xl border border-[#EFE6E9] max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center mx-auto">
              <Package className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-semibold text-[#2E2427]">
                Karya Belum Ditemukan
              </h3>
              <p className="text-xs text-[#75676B] mt-1 max-w-xs mx-auto leading-relaxed">
                Tidak ada produk kriya yang cocok dengan kata kunci atau filter saat ini.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#2E2427] bg-white border border-[#EFE6E9] hover:bg-[#FAF6F7] transition-all cursor-pointer min-h-[38px]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Atur Ulang Filter</span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] transition-all cursor-pointer min-h-[38px]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pesan Custom Bebas</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                catalogMode={catalogMode}
                onOrder={onOrderProduct}
                onAddToCart={onAddToCart}
                onInquiry={onInquiryProduct}
              />
            ))}
          </div>
        )}

        {/* =====================================================================
            BANNER BAWAH: KONSULTASI DESAIN CUSTOM BEBAS
            ===================================================================== */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-[#FFF9F5] border border-[#EFE6E9] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="max-w-xl">
            <h3 className="text-sm sm:text-base font-bold text-[#2E2427] flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-[#B84A5E]" />
              <span>Punya Ide Model Kriya atau Rajutan Sendiri?</span>
            </h3>
            <p className="text-xs text-[#75676B] mt-1 leading-relaxed">
              Bawa foto model impian dari Pinterest, Instagram, atau sketsa Anda. Pengrajin Shafina
              Craft siap mewujudkannya dengan kualitas jahitan tangan yang rapi.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCustomModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all shadow-xs cursor-pointer min-h-[42px] shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Konsultasi Desain Custom</span>
          </button>
        </div>
      </div>
    </section>
  );
}
