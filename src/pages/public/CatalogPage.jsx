import { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Package, ArrowRight, RefreshCw, Sparkles } from "lucide-react";
import Navbar from "../../components/landing/Navbar";
import ProductCard from "../../components/landing/ProductCard";
import OrderModal from "../../components/landing/OrderModal";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import CartDrawer from "../../components/landing/CartDrawer";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";
import { getProducts } from "../../lib/supabase/products";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";
import {
  generatePriceInquiryWhatsappUrl,
  normalizeWhatsappNumber,
  openWhatsappUrl,
  WHATSAPP_UNAVAILABLE_MESSAGE,
} from "../../lib/utils/whatsapp";
import { enrichProductsWithMeta } from "../../lib/utils/productMeta";

const STATUS_FILTERS = [
  { id: "all", label: "Semua" },
  { id: "ready", label: "Ready Stock" },
  { id: "po", label: "Pre-Order" },
];

const SORT_OPTIONS = [
  { id: "newest", label: "Terbaru" },
  { id: "featured", label: "Paling favorit" },
  { id: "price_asc", label: "Harga termurah" },
  { id: "price_desc", label: "Harga termahal" },
];

// Langkah 0: Cek apakah produk termasuk kategori tertentu, termasuk lewat subkategori multi-induk
function productMatchesCategory(product, categoryId, subcategories) {
  if (categoryId === "all") return true;
  if (product.category === categoryId) return true;
  if (!product.subcategory) return false;
  const sub = subcategories.find((item) => item.id === product.subcategory);
  return Boolean(sub && Array.isArray(sub.categoryIds) && sub.categoryIds.includes(categoryId));
}

/**
 * Halaman Katalog Belanja (/katalog)
 * Etalase produk langsung dengan filter kategori, subkategori, status, pencarian, dan urutan.
 * Mobile-first: grid 2 kolom di ponsel agar pembeli bisa membandingkan karya sekaligus.
 */
export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("kategori") || "all";
  const selectedSubcategory = searchParams.get("subkategori") || "all";

  const [settings, setSettings] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedProductForOrder, setSelectedProductForOrder] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  const { isCartOpen, setIsCartOpen, addToCart } = useCart();

  // Langkah 1: Ambil pengaturan toko, kategori, subkategori, dan produk dari Supabase
  useEffect(() => {
    let ignore = false;

    async function loadCatalogData() {
      try {
        const [settingsData, categoriesData, productsData, subcategoriesData] = await Promise.all([
          getBusinessSettings(),
          getCategories({ activeOnly: true }),
          getProducts(),
          getSubcategories({ activeOnly: true }),
        ]);

        if (!ignore) {
          setSettings(settingsData || {});
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
          setProducts(Array.isArray(productsData) ? productsData : []);
          setSubcategories(Array.isArray(subcategoriesData) ? subcategoriesData : []);
          setHasError(false);
        }
      } catch (error) {
        console.error("[CatalogPage] Kendala saat memuat data katalog:", {
          errorMessage: error?.message,
          errorCause: error?.cause?.message,
          errorStack: error?.stack,
        });
        if (!ignore) setHasError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadCatalogData();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const whatsappNumber = normalizeWhatsappNumber(settings?.whatsapp_number);
  const catalogMode = settings?.catalog_mode || "hybrid";

  // Langkah 2: Kategori aktif & subkategori yang relevan
  const currentCategory = useMemo(
    () => (selectedCategory === "all" ? null : categories.find((item) => item.id === selectedCategory) || null),
    [categories, selectedCategory]
  );

  const availableSubcategories = useMemo(() => {
    if (selectedCategory === "all") return subcategories;
    return subcategories.filter((item) => Array.isArray(item.categoryIds) && item.categoryIds.includes(selectedCategory));
  }, [subcategories, selectedCategory]);

  // Langkah 2.1: Jumlah per kategori memakai aturan pencocokan yang sama dengan filter (konsisten)
  const categoryCounts = useMemo(() => {
    const counts = {};
    categories.forEach((category) => {
      counts[category.id] = products.filter((product) => productMatchesCategory(product, category.id, subcategories)).length;
    });
    return counts;
  }, [categories, products, subcategories]);

  // Langkah 3: Filter + urutkan produk, lalu perkaya dengan durasi PO & nama kategori
  const displayedProducts = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    const filtered = products.filter((item) => {
      const matchesCategory = productMatchesCategory(item, selectedCategory, subcategories);
      const matchesSubcategory = selectedSubcategory === "all" || item.subcategory === selectedSubcategory;
      const matchesSearch =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        (item.description && item.description.toLowerCase().includes(keyword));
      const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
      return matchesCategory && matchesSubcategory && matchesSearch && matchesStatus;
    });

    const enriched = enrichProductsWithMeta(filtered, { categories, subcategories, settings });

    return [...enriched].sort((a, b) => {
      if (sortBy === "featured") {
        if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      }
      if (sortBy === "price_asc" || sortBy === "price_desc") {
        if (Boolean(a.hide_price) !== Boolean(b.hide_price)) return a.hide_price ? 1 : -1;
        const diff = (Number(a.price) || 0) - (Number(b.price) || 0);
        return sortBy === "price_asc" ? diff : -diff;
      }
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [products, categories, settings, selectedCategory, selectedSubcategory, subcategories, searchQuery, selectedStatus, sortBy]);

  function handleSelectCategory(categoryId) {
    setSearchParams(categoryId === "all" ? {} : { kategori: categoryId });
  }

  function handleSelectSubcategory(subcategoryId) {
    const params = {};
    if (selectedCategory !== "all") params.kategori = selectedCategory;
    if (subcategoryId !== "all") params.subkategori = subcategoryId;
    setSearchParams(params);
  }

  function handleResetFilters() {
    setSelectedStatus("all");
    setSearchQuery("");
    setSortBy("newest");
    setSearchParams({});
  }

  function handleReload() {
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  }

  function handleInquiryProduct(product) {
    const url = generatePriceInquiryWhatsappUrl(whatsappNumber, product);
    if (!openWhatsappUrl(url, "CatalogPage.handleInquiryProduct")) {
      window.alert(WHATSAPP_UNAVAILABLE_MESSAGE);
    }
  }

  const pillClass = (isActive) =>
    `inline-flex items-center gap-1.5 min-h-11 px-4 rounded-full text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
      isActive ? "bg-[#2E2427] text-white" : "bg-white text-[#4F4347] border border-[#E3D5DA] hover:bg-[#FBF0F2]"
    }`;
  const countClass = (isActive) =>
    `px-1.5 rounded-full text-[11px] md:text-xs font-bold tabular-nums ${isActive ? "bg-white/20 text-white" : "bg-[#F5EDF0] text-[#5E5256]"}`;

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col">
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <main className="flex-1 pt-28 md:pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header halaman */}
          <header className="max-w-2xl">
            <h1 className="font-serif-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#2E2427] leading-tight text-balance">
              Katalog
            </h1>
            <p className="mt-2 text-[15px] md:text-base lg:text-lg text-[#5E5256] leading-relaxed text-pretty">
              Semua karya Shafina Craft. Ready Stock dibayar lunas, Pre-Order cukup DP 20%.
            </p>
          </header>

          {/* Filter */}
          <div className="mt-6 space-y-3">
            {/* Kategori (geser horizontal di ponsel) */}
            <nav aria-label="Kategori" className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => handleSelectCategory("all")}
                className={pillClass(selectedCategory === "all")}
              >
                <span>Semua</span>
                {!isLoading && <span className={countClass(selectedCategory === "all")}>{products.length}</span>}
              </button>
              {categories.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={pillClass(isActive)}
                  >
                    <span>{category.name}</span>
                    <span className={countClass(isActive)}>{categoryCounts[category.id] ?? 0}</span>
                  </button>
                );
              })}
            </nav>

            {/* Subkategori */}
            {availableSubcategories.length > 0 && (
              <nav aria-label="Subkategori" className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  aria-pressed={selectedSubcategory === "all"}
                  onClick={() => handleSelectSubcategory("all")}
                  className={pillClass(selectedSubcategory === "all")}
                >
                  Semua {currentCategory ? currentCategory.name : "jenis"}
                </button>
                {availableSubcategories.map((sub) => {
                  const isActive = selectedSubcategory === sub.id;
                  const count = products.filter(
                    (product) =>
                      product.subcategory === sub.id && productMatchesCategory(product, selectedCategory, subcategories)
                  ).length;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectSubcategory(sub.id)}
                      className={pillClass(isActive)}
                    >
                      <span>{sub.name}</span>
                      <span className={countClass(isActive)}>{count}</span>
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Cari + status + urutan */}
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative md:flex-1 md:max-w-sm">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5E5256]" aria-hidden="true" />
                <label htmlFor="catalog-search" className="sr-only">
                  Cari produk
                </label>
                <input
                  id="catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari nama karya"
                  className="w-full min-h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#E3D5DA] text-base md:text-[15px] text-[#2E2427] placeholder:text-[#6E6266] focus:outline-none focus:border-[#B84A5E]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div role="group" aria-label="Status stok" className="flex sm:flex-none p-1 rounded-xl bg-white border border-[#E3D5DA]">
                  {STATUS_FILTERS.map((filter) => {
                    const isActive = selectedStatus === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedStatus(filter.id)}
                        className={`flex-1 md:flex-none min-h-9 px-3 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          isActive ? "bg-[#2E2427] text-white" : "text-[#4F4347] hover:bg-[#FBF0F2]"
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                <label htmlFor="catalog-sort" className="sr-only">
                  Urutkan
                </label>
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="w-full sm:w-auto min-h-11 pl-3 pr-8 rounded-xl bg-white border border-[#E3D5DA] text-sm font-semibold text-[#2E2427] focus:outline-none focus:border-[#B84A5E] cursor-pointer"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Daftar produk */}
          <section aria-labelledby="catalog-results" className="mt-6">
            <h2 id="catalog-results" className="text-sm md:text-[15px] text-[#5E5256]" aria-live="polite">
              {isLoading ? (
                "Memuat karya..."
              ) : hasError ? (
                "Katalog belum berhasil dimuat"
              ) : (
                <>
                  Menampilkan <strong className="text-[#2E2427] tabular-nums">{displayedProducts.length}</strong> dari{" "}
                  <strong className="text-[#2E2427] tabular-nums">{products.length}</strong> karya
                  {searchQuery.trim() && <span> untuk &ldquo;{searchQuery.trim()}&rdquo;</span>}
                </>
              )}
            </h2>

            <div className="mt-4">
              {isLoading ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5" aria-hidden="true">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div key={n} className="rounded-2xl bg-white border border-[#EFE6E9] p-3 animate-pulse">
                      <div className="aspect-square rounded-xl bg-[#F5EDF0] mb-3" />
                      <div className="h-4 rounded bg-[#F5EDF0] w-3/4 mb-2" />
                      <div className="h-3 rounded bg-[#F5EDF0] w-1/2" />
                    </div>
                  ))}
                </div>
              ) : hasError ? (
                <div role="alert" className="rounded-3xl bg-white border border-[#F3D9DE] p-8 text-center">
                  <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">Maaf, katalog belum berhasil dimuat.</p>
                  <p className="mt-1 text-sm text-[#5E5256]">Periksa koneksi internet Anda, lalu coba lagi.</p>
                  <button
                    type="button"
                    onClick={handleReload}
                    className="mt-4 inline-flex items-center gap-2 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Coba Lagi</span>
                  </button>
                </div>
              ) : displayedProducts.length === 0 ? (
                <div className="rounded-3xl bg-white border border-[#EFE6E9] p-8 md:p-12 text-center">
                  <Package className="w-8 h-8 text-[#B84A5E] mx-auto" aria-hidden="true" />
                  <p className="mt-3 font-serif-heading text-lg md:text-xl font-semibold text-[#2E2427]">Belum ada yang cocok</p>
                  <p className="mt-1 text-sm text-[#5E5256] max-w-md mx-auto">
                    {searchQuery.trim()
                      ? "Coba kata kunci lain, atau tampilkan semua karya."
                      : "Belum ada karya untuk filter ini. Anda tetap bisa memesan model impian secara custom."}
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="min-h-11 px-5 rounded-xl text-sm font-semibold text-[#2E2427] bg-white border border-[#E3D5DA] hover:bg-[#FBF0F2] cursor-pointer"
                    >
                      Tampilkan semua karya
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsCustomModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Pesan Custom</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                  {displayedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      catalogMode={catalogMode}
                      onOrder={setSelectedProductForOrder}
                      onAddToCart={(item) => addToCart(item, 1)}
                      onInquiry={handleInquiryProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Penutup: satu ajakan tenang (custom, acara, galeri) */}
          <section aria-labelledby="catalog-help" className="mt-12 pt-8 border-t border-[#E3D5DA]">
            <h2 id="catalog-help" className="font-serif-heading text-xl md:text-[22px] lg:text-2xl font-semibold text-[#2E2427] text-balance">
              Tidak menemukan model yang dicari?
            </h2>
            <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-prose text-pretty">
              Kirim foto model dari Pinterest atau Instagram, dan kami buatkan khusus. Untuk souvenir acara dalam jumlah
              banyak, gunakan formulir pesanan acara.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm lg:text-base font-semibold cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Konsultasi Desain Custom</span>
              </button>
              <Link
                to="/#souvenir-acara"
                className="inline-flex items-center justify-center min-h-12 px-5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-sm lg:text-base font-semibold border border-[#E3D5DA]"
              >
                Pesanan souvenir acara
              </Link>
              <Link
                to="/galeri"
                className="inline-flex items-center justify-center gap-1.5 min-h-12 px-2 text-sm lg:text-base font-semibold text-[#B84A5E] hover:text-[#9A3849]"
              >
                <span>Lihat galeri karya</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer settings={settings} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <OrderModal
        isOpen={Boolean(selectedProductForOrder)}
        onClose={() => setSelectedProductForOrder(null)}
        product={selectedProductForOrder}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
