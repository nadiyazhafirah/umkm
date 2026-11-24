import { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Search,
  Clock,
  Sparkles,
  Loader2,
  Package,
  ArrowRight,
  ArrowUpDown,
} from "lucide-react";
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
import { generatePriceInquiryWhatsappUrl } from "../../lib/utils/whatsapp";

/**
 * Halaman Katalog Langsung Interaktif Shafina Craft
 * Menampilkan seluruh etalase produk kriya secara langsung (Direct Product Grid)
 * dengan Filter Pills Horizontal kategori yang ramah jempol di HP, pencarian instan,
 * filter status stok, serta banner jembatan silang ke Galeri Portofolio.
 */
export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  // Kategori aktif & Subkategori aktif langsung diambil dari search params URL
  const selectedCategory = searchParams.get("kategori") || "all";
  const selectedSubcategory = searchParams.get("subkategori") || "all";

  const [settings, setSettings] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filter, Sorting & Modal State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedProductForOrder, setSelectedProductForOrder] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  const { isCartOpen, setIsCartOpen, addToCart } = useCart();

  // Langkah 1: Ambil data pengaturan toko, kategori, subkategori, dan produk dari Supabase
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
          if (settingsData) setSettings(settingsData);
          if (Array.isArray(categoriesData)) setCategories(categoriesData);
          if (Array.isArray(productsData)) setProducts(productsData);
          if (Array.isArray(subcategoriesData)) setSubcategories(subcategoriesData);
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[CatalogPage] Kendala saat memuat data katalog:", error);
          setIsLoading(false);
        }
      }
    }

    loadCatalogData();

    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "6281234567890";
  const catalogMode = settings?.catalog_mode || "hybrid";

  // Langkah 2: Temukan objek kategori yang sedang aktif jika bukan 'all'
  const currentCategory = useMemo(() => {
    if (selectedCategory === "all") return null;
    return categories.find((c) => c.id === selectedCategory) || null;
  }, [categories, selectedCategory]);

  // Langkah 2.1: Saring subkategori yang relevan dengan kategori utama terpilih
  const availableSubcategories = useMemo(() => {
    if (selectedCategory === "all") {
      return subcategories;
    }
    return subcategories.filter(
      (s) => Array.isArray(s.categoryIds) && s.categoryIds.includes(selectedCategory)
    );
  }, [subcategories, selectedCategory]);

  // Langkah 3: Filter dan urutkan produk berdasarkan kategori aktif (termasuk multi-parent cross-category),
  // subkategori, pencarian, status stok, dan opsi sort
  const displayedProducts = useMemo(() => {
    // Langkah 3.1: Saring produk sesuai kriteria filter
    const filtered = products.filter((item) => {
      // Deteksi relasi kategori utama dan kategori silang via subkategori
      const matchesCategory = (() => {
        if (selectedCategory === "all") return true;
        if (item.category === selectedCategory) return true;
        if (item.subcategory) {
          const sub = subcategories.find((s) => s.id === item.subcategory);
          if (sub && Array.isArray(sub.categoryIds) && sub.categoryIds.includes(selectedCategory)) {
            return true;
          }
        }
        return false;
      })();

      const matchesSubcategory =
        selectedSubcategory === "all" || item.subcategory === selectedSubcategory;

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description &&
          item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatus =
        selectedStatus === "all" || item.status === selectedStatus;

      return matchesCategory && matchesSubcategory && matchesSearch && matchesStatus;
    });

    // Langkah 3.2: Urutkan produk sesuai pilihan pengguna dan perkaya dengan durasi PO dari subkategori
    const enriched = filtered.map((item) => {
      let resolvedPoDays = item.po_duration_days;
      if (item.subcategory) {
        const sub = subcategories.find((s) => s.id === item.subcategory);
        if (sub && Number(sub.poDurationDays) > 0) {
          resolvedPoDays = sub.poDurationDays;
        }
      }
      if (!resolvedPoDays) {
        const cat = categories.find((c) => c.id === item.category);
        resolvedPoDays = cat?.defaultPoDays || (item.category === "crochet" ? 30 : 14);
      }
      return {
        ...item,
        po_duration_days: resolvedPoDays,
      };
    });

    return [...enriched].sort((a, b) => {
      if (sortBy === "featured") {
        if (a.is_featured && !b.is_featured) return -1;
        if (!a.is_featured && b.is_featured) return 1;
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      }

      if (sortBy === "price_asc") {
        if (a.hide_price && !b.hide_price) return 1;
        if (!a.hide_price && b.hide_price) return -1;
        return (Number(a.price) || 0) - (Number(b.price) || 0);
      }

      if (sortBy === "price_desc") {
        if (a.hide_price && !b.hide_price) return 1;
        if (!a.hide_price && b.hide_price) return -1;
        return (Number(b.price) || 0) - (Number(a.price) || 0);
      }

      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
  }, [products, selectedCategory, selectedSubcategory, subcategories, searchQuery, selectedStatus, sortBy]);

  // Handler Pemilihan Kategori Utama (Reset subkategori ke 'all')
  function handleSelectCategory(catId) {
    if (catId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ kategori: catId });
    }
  }

  // Handler Pemilihan Subkategori
  function handleSelectSubcategory(subId) {
    const params = {};
    if (selectedCategory !== "all") params.kategori = selectedCategory;
    if (subId !== "all") params.subkategori = subId;
    setSearchParams(params);
  }

  // Handler Pemesanan & Keranjang
  function handleOrderProduct(product) {
    setSelectedProductForOrder(product);
  }

  function handleAddToCartFromCard(product) {
    addToCart(product, 1);
  }

  function handleInquiryProduct(product) {
    const url = generatePriceInquiryWhatsappUrl(whatsappNumber, product);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] selection:bg-[#B84A5E] selection:text-white flex flex-col">
      {/* 1. Header Navigasi Sticky */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      {/* Konten Utama Katalog */}
      <main className="flex-1 pt-20 sm:pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
          {/* Header Halaman Utama Katalog (Header Bersih Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11) */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h1 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              Katalog Koleksi Kriya &amp; Rajutan
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed">
              Jelajahi seluruh karya rajutan tangan, aksesoris, dan souvenir khas Shafina Craft Padang. Siap kirim langsung atau pesan kustom dengan DP transparan minimal 20%.
            </p>
          </div>

          {/* Baris Kontrol Filter Kategori (Pills Horizontal Scrollable di HP) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 px-1 sm:justify-center">
              {/* Pill: Semua Produk */}
              <button
                type="button"
                onClick={() => handleSelectCategory("all")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  selectedCategory === "all"
                    ? "bg-[#2E2427] text-white shadow-xs"
                    : "bg-white text-[#6E6266] hover:bg-[#FAF6F7] border border-[#EFE6E9]"
                }`}
              >
                <span>Semua Produk</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    selectedCategory === "all"
                      ? "bg-white/20 text-white"
                      : "bg-[#FAF6F7] text-[#8C8084]"
                  }`}
                >
                  {products.length}
                </span>
              </button>

              {/* Pills: Kategori Dinamis */}
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#B84A5E] text-white shadow-xs"
                        : "bg-white text-[#6E6266] hover:bg-[#FAF6F7] border border-[#EFE6E9]"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-[#FAF6F7] text-[#8C8084]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Baris 2: Pil Subkategori Adaptif (2-Tier Horizontal Pills) */}
            {availableSubcategories.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 px-1 sm:justify-center">
                <span className="text-[11px] text-[#8C8084] font-medium shrink-0 mr-1 hidden sm:inline">
                  Subkategori:
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectSubcategory("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                    selectedSubcategory === "all"
                      ? "bg-[#2E2427] text-white shadow-2xs"
                      : "bg-white text-[#6E6266] hover:bg-[#FAF6F7] border border-[#EFE6E9]"
                  }`}
                >
                  <span>Semua {currentCategory ? currentCategory.name : "Subkategori"}</span>
                </button>

                {availableSubcategories.map((sub) => {
                  const isSelected = selectedSubcategory === sub.id;
                  const count = products.filter((p) => p.subcategory === sub.id).length;

                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelectSubcategory(sub.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#B84A5E] text-white shadow-2xs"
                          : "bg-white text-[#6E6266] hover:bg-[#FAF6F7] border border-[#EFE6E9]"
                      }`}
                    >
                      <span>{sub.name}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                          isSelected ? "bg-white/20 text-white" : "bg-[#FAF6F7] text-[#8C8084]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Baris Filter & Pencarian Cepat */}
            <div className="bg-white rounded-2xl p-4 border border-[#EFE6E9] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Kolom Pencarian */}
              <div className="relative w-full sm:max-w-xs">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8084]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama atau deskripsi karya..."
                  className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white transition-colors"
                />
              </div>

              {/* Info Estimasi Kategori Terpilih */}
              {currentCategory && (
                <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FBF0F2] text-[#B84A5E] text-xs font-semibold border border-[#F3D9DE]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Estimasi PO {currentCategory.name}: {currentCategory.defaultPoText}</span>
                </div>
              )}

              {/* Filter Ketersediaan Stok */}
              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                <span className="text-xs text-[#8C8084] font-medium hidden sm:inline mr-1">
                  Status:
                </span>
                {[
                  { id: "all", label: "Semua Status" },
                  { id: "ready", label: "Ready Stock" },
                  { id: "po", label: "Pre-Order (PO)" },
                ].map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedStatus(filter.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                      selectedStatus === filter.id
                        ? "bg-[#2E2427] text-white shadow-xs"
                        : "bg-[#FAF6F7] text-[#6E6266] hover:bg-[#F3E8EB]"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bilah Ringkasan Hasil & Pengurutan Produk */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="text-xs sm:text-sm text-[#6E6266]">
              <span>Menampilkan </span>
              <strong className="text-[#2E2427] font-semibold">{displayedProducts.length}</strong>
              <span> dari </span>
              <strong className="text-[#2E2427] font-semibold">{products.length}</strong>
              <span> karya kriya</span>
              {searchQuery && (
                <span className="text-[#B84A5E] font-medium"> untuk "{searchQuery}"</span>
              )}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <label htmlFor="sort-selector" className="text-xs text-[#8C8084] font-medium hidden sm:inline flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Urutkan:</span>
              </label>
              <div className="relative">
                <select
                  id="sort-selector"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 pl-3 pr-8 rounded-xl bg-white border border-[#E0D4D8] text-xs font-semibold text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] shadow-2xs cursor-pointer appearance-none"
                >
                  <option value="newest">Terbaru (Default)</option>
                  <option value="featured">Paling Favorit</option>
                  <option value="price_asc">Harga: Termurah</option>
                  <option value="price_desc">Harga: Termahal</option>
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8084] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Grid Produk Hasil Filter Langsung */}
          {isLoading ? (
            <div className="bg-white rounded-3xl border border-[#EFE6E9] p-16 flex flex-col items-center justify-center text-center">
              <Loader2 className="w-8 h-8 text-[#B84A5E] animate-spin mb-3" />
              <p className="text-xs sm:text-sm text-[#8C8084]">
                Memuat etalase produk kriya...
              </p>
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#EFE6E9] p-12 sm:p-16 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FBF0F2] flex items-center justify-center text-[#B84A5E]">
                <Package className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#2E2427]">
                  Tidak ada produk yang cocok
                </h3>
                <p className="text-xs sm:text-sm text-[#8C8084] max-w-md">
                  {searchQuery
                    ? "Tidak ada produk yang cocok dengan kata kunci pencarian Anda. Coba kata kunci lain atau bersihkan filter."
                    : "Saat ini belum ada produk yang tercatat pada filter ini. Anda tetap dapat memesan model impian secara kustom!"}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStatus("all");
                    setSearchQuery("");
                    setSortBy("newest");
                    setSearchParams({});
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#6E6266] bg-[#FAF6F7] hover:bg-[#F3E8EB] transition-colors"
                >
                  Reset Semua Filter
                </button>
                <button
                  type="button"
                  onClick={() => setIsCustomModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Pesan Custom via WhatsApp</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  catalogMode={catalogMode}
                  onOrder={handleOrderProduct}
                  onAddToCart={handleAddToCartFromCard}
                  onInquiry={handleInquiryProduct}
                />
              ))}
            </div>
          )}

          {/* Banner Konsultasi Desain Kustom Bebas */}
          <div className="bg-[#FAF6F7] rounded-3xl border border-[#F3D9DE] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-[#B84A5E] text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Punya Model Impian Sendiri?</span>
              </div>
              <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                Bawa Foto Model Sendiri dari Pinterest atau Instagram
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6266]">
                Konsultasikan langsung dengan pengrajin kami. Foto diunggah langsung ke WhatsApp.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsCustomModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs shrink-0 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Konsultasi Desain Bebas</span>
            </button>
          </div>

          {/* Banner Jembatan Silang ke Galeri Portofolio */}
          <div className="bg-white rounded-3xl border border-[#EFE6E9] p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <span className="text-xs font-bold text-[#B84A5E] uppercase tracking-wider">
                Inspirasi Karya Studio
              </span>
              <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                Ingin Melihat Hasil Pesanan Khusus Pelanggan Lain?
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6266]">
                Kunjungi galeri portofolio visual kami untuk melihat kreasi rajutan tangan, souvenir, dan pesanan kustom sebelumnya.
              </p>
            </div>

            <Link
              to="/galeri"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF6F7] hover:bg-[#F3E8EB] text-[#B84A5E] hover:text-[#A03C4F] text-xs sm:text-sm font-semibold border border-[#EFE6E9] shadow-xs shrink-0 transition-colors"
            >
              <span>Buka Galeri Portofolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      {/* 2. Footer Studio */}
      <Footer settings={settings} />

      {/* 3. Drawer Keranjang Belanja Slide-Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
      />

      {/* 4. Modal Konsultasi Desain Kustom Bebas */}
      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
      />

      {/* 5. Modal Rincian Pemesanan Produk Tunggal */}
      <OrderModal
        isOpen={Boolean(selectedProductForOrder)}
        onClose={() => setSelectedProductForOrder(null)}
        product={selectedProductForOrder}
        whatsappNumber={whatsappNumber}
      />

      {/* 6. Tombol Melayang WhatsApp FAB */}
      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
