import { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Image as ImageIcon,
  Sparkles,
  X,
  Loader2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "../../components/landing/Navbar";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import CartDrawer from "../../components/landing/CartDrawer";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";
import { getProducts } from "../../lib/supabase/products";
import { getCategories } from "../../lib/supabase/categories";
import { formatRupiah } from "../../lib/utils/whatsapp";

/**
 * Halaman Galeri Portofolio & Inspirasi Kriya Shafina Craft
 * Menampilkan seluruh dokumentasi foto hasil karya rajutan, aksesoris, dan souvenir
 * dalam tata letak Masonry ala Pinterest (responsif multi-device) dengan filter kategori
 * serta Lightbox Modal interaktif berfitur navigasi geser (Prev/Next) dan pemesanan WhatsApp.
 */
export default function GalleryPage() {
  const [settings, setSettings] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filter & Lightbox State
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 1: Ambil data pengaturan, kategori, dan seluruh produk dari Supabase
  useEffect(() => {
    let ignore = false;

    async function loadGalleryData() {
      try {
        const [settingsData, categoriesData, productsData] = await Promise.all([
          getBusinessSettings(),
          getCategories({ activeOnly: true }),
          getProducts(),
        ]);

        if (!ignore) {
          if (settingsData) setSettings(settingsData);
          if (Array.isArray(categoriesData)) setCategories(categoriesData);
          if (Array.isArray(productsData)) setProducts(productsData);
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[GalleryPage] Gagal memuat data galeri:", error);
          setIsLoading(false);
        }
      }
    }

    loadGalleryData();

    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "6281234567890";
  const cleanPhone = whatsappNumber.replace(/\D/g, "");

  // Langkah 2: Ambil semua item yang memiliki foto produk valid
  const galleryItems = useMemo(() => {
    return products.filter((p) => Boolean(p.image_url));
  }, [products]);

  // Langkah 3: Filter item galeri berdasarkan kategori yang dipilih
  const filteredGalleryItems = useMemo(() => {
    if (selectedCategoryFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategoryFilter);
  }, [galleryItems, selectedCategoryFilter]);

  // Helper nama kategori
  function getCategoryName(catId) {
    const found = categories.find((c) => c.id === catId);
    return found ? found.name : catId;
  }

  // Objek foto karya yang sedang aktif di dalam Lightbox
  const currentLightboxItem = useMemo(() => {
    if (
      activeLightboxIndex === null ||
      !filteredGalleryItems[activeLightboxIndex]
    ) {
      return null;
    }
    return filteredGalleryItems[activeLightboxIndex];
  }, [activeLightboxIndex, filteredGalleryItems]);

  // Handler Navigasi Foto Sebelumnya (Prev)
  const handlePrevPhoto = useCallback(() => {
    setActiveLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredGalleryItems.length - 1 : prev - 1;
    });
  }, [filteredGalleryItems.length]);

  // Handler Navigasi Foto Selanjutnya (Next)
  const handleNextPhoto = useCallback(() => {
    setActiveLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredGalleryItems.length - 1 ? 0 : prev + 1;
    });
  }, [filteredGalleryItems.length]);

  // Listener tombol keyboard (Panah Kiri, Panah Kanan, Escape)
  useEffect(() => {
    if (activeLightboxIndex === null) return;

    function handleKeyDown(e) {
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
      if (e.key === "Escape") setActiveLightboxIndex(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxIndex, handlePrevPhoto, handleNextPhoto]);

  // Handler Pemesanan dari Lightbox via WhatsApp
  function handleOrderFromLightbox(item) {
    if (!item) return;
    const categoryName = getCategoryName(item.category);
    const message = `Halo Shafina Craft, saya tertarik memesan model kriya seperti di galeri foto: *${item.name}* (Kategori: ${categoryName}). Apakah model ini bisa dibuatkan untuk saya?`;
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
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

      {/* Konten Utama Galeri */}
      <main className="flex-1 pt-20 sm:pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
          {/* Header Halaman Galeri (Header Bersih Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11) */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h1 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              Galeri Portofolio &amp; Inspirasi Kriya
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed">
              Dokumentasi arsip karya rajutan buatan tangan, souvenir eksklusif, dan pesanan kustom pelanggan studio Shafina Craft Padang. Klik pada foto untuk melihat detail atau memesan model serupa via WhatsApp.
            </p>
          </div>

          {/* Baris Filter Kategori Galeri (Pills Horizontal) */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 px-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategoryFilter("all");
                setActiveLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                selectedCategoryFilter === "all"
                  ? "bg-[#2E2427] text-white shadow-xs"
                  : "bg-white text-[#6E6266] hover:bg-[#FAF6F7] border border-[#EFE6E9]"
              }`}
            >
              <span>Semua Karya</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  selectedCategoryFilter === "all"
                    ? "bg-white/20 text-white"
                    : "bg-[#FAF6F7] text-[#8C8084]"
                }`}
              >
                {galleryItems.length}
              </span>
            </button>

            {categories.map((cat) => {
              const count = galleryItems.filter((g) => g.category === cat.id).length;
              const isSelected = selectedCategoryFilter === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategoryFilter(cat.id);
                    setActiveLightboxIndex(null);
                  }}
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

          {/* Bilah Ringkasan Hasil Galeri */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-[#6E6266] pt-1">
            <div>
              <span>Menampilkan </span>
              <strong className="text-[#2E2427] font-semibold">{filteredGalleryItems.length}</strong>
              <span> dari </span>
              <strong className="text-[#2E2427] font-semibold">{galleryItems.length}</strong>
              <span> karya inspirasi kriya</span>
            </div>
            <span className="hidden sm:inline text-xs text-[#8C8084]">
              Ketuk foto untuk melihat ukuran penuh
            </span>
          </div>

          {/* Feed Masonry Foto Portofolio Galeri ala Pinterest */}
          {isLoading ? (
            <div className="bg-white rounded-3xl border border-[#EFE6E9] p-16 flex flex-col items-center justify-center text-center">
              <Loader2 className="w-8 h-8 text-[#B84A5E] animate-spin mb-3" />
              <p className="text-xs sm:text-sm text-[#8C8084]">Memuat galeri karya kriya...</p>
            </div>
          ) : filteredGalleryItems.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#EFE6E9] p-16 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] flex items-center justify-center text-[#B84A5E]">
                <ImageIcon className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-[#2E2427]">
                Belum ada foto dalam kategori ini
              </h3>
              <p className="text-xs text-[#8C8084] max-w-xs">
                Foto dokumentasi untuk kategori ini akan segera diperbarui oleh pengrajin kami.
              </p>
            </div>
          ) : (
            <div className="columns-2 sm:columns-3 lg:columns-4 gap-3.5 sm:gap-5 space-y-3.5 sm:space-y-5">
              {filteredGalleryItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="break-inside-avoid group relative bg-white rounded-2xl border border-[#EFE6E9] overflow-hidden shadow-2xs hover:shadow-md cursor-pointer transition-shadow"
                  onClick={() => setActiveLightboxIndex(index)}
                >
                  <LazyLoadImage
                    src={item.image_url}
                    alt={item.name}
                    effect="blur"
                    wrapperClassName="w-full block"
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay Gradien Lembut saat Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4 text-white">
                    <span className="text-[10px] font-semibold text-white/80 uppercase tracking-wider">
                      {getCategoryName(item.category)}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold truncate mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#F9D5DC] font-medium mt-1">
                      Ketuk untuk perbesar
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Banner Ajakan Bawa Model Kustom */}
          <div className="bg-[#FAF6F7] rounded-3xl border border-[#F3D9DE] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-[#B84A5E] text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Belum Menemukan Model yang Dicari?</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#2E2427]">
                Pesan Model Kriya Bebas Sesuai Keinginan Anda
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6266]">
                Cukup bawa foto inspirasi Anda, kami wujudkan dalam rajutan atau souvenir berkualitas.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsCustomModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs shrink-0 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Unggah Foto Referensi</span>
            </button>
          </div>

          {/* Banner Jembatan Silang ke Katalog Belanja */}
          <div className="bg-white rounded-3xl border border-[#EFE6E9] p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <span className="text-xs font-bold text-[#B84A5E] uppercase tracking-wider">
                Etalase Siap Kirim
              </span>
              <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                Mencari Produk yang Siap Dikirim Hari Ini atau Ingin Cek Harga Pasti?
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6266]">
                Kunjungi katalog belanja lengkap kami untuk memesan stok siap kirim atau menghitung estimasi DP 20% secara otomatis.
              </p>
            </div>

            <Link
              to="/katalog"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FAF6F7] hover:bg-[#F3E8EB] text-[#B84A5E] hover:text-[#A03C4F] text-xs sm:text-sm font-semibold border border-[#EFE6E9] shadow-xs shrink-0 transition-colors"
            >
              <span>Kunjungi Katalog Belanja</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      {/* 2. Lightbox Modal Tampilan Foto Penuh dengan Navigasi Geser Prev/Next */}
      <AnimatePresence>
        {currentLightboxItem && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 selection:bg-[#B84A5E] selection:text-white"
            onClick={() => setActiveLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Lightbox */}
              <div className="px-5 py-3.5 border-b border-[#EFE6E9] flex items-center justify-between bg-white shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#FBF0F2] text-[#B84A5E] text-[11px] font-semibold">
                    {getCategoryName(currentLightboxItem.category)}
                  </span>
                  <span className="text-xs text-[#8C8084] font-medium">
                    Foto {activeLightboxIndex + 1} dari {filteredGalleryItems.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveLightboxIndex(null)}
                  className="p-1.5 rounded-xl text-[#8C8084] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
                  aria-label="Tutup foto"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Area Foto Penuh Rasio Alami dengan Navigasi Panah Kiri/Kanan */}
              <div className="relative w-full bg-[#1A1416] flex items-center justify-center overflow-hidden min-h-[220px] max-h-[58vh]">
                <img
                  src={currentLightboxItem.image_url}
                  alt={currentLightboxItem.name}
                  className="max-h-[58vh] w-auto max-w-full object-contain mx-auto"
                />

                {/* Tombol Panah Prev (Kiri) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevPhoto();
                  }}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors z-10"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Tombol Panah Next (Kanan) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextPhoto();
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors z-10"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Deskripsi & Tombol Aksi Ganda */}
              <div className="p-5 space-y-4 shrink-0 bg-white">
                <div>
                  <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                    {currentLightboxItem.name}
                  </h3>
                  {currentLightboxItem.description && (
                    <p className="text-xs text-[#6E6266] mt-1 leading-relaxed">
                      {currentLightboxItem.description}
                    </p>
                  )}
                  {!currentLightboxItem.hide_price && Number(currentLightboxItem.price) > 0 && (
                    <p className="text-sm font-bold text-[#B84A5E] mt-2">
                      {currentLightboxItem.is_starting_price ? "Mulai dari " : ""}
                      {formatRupiah(currentLightboxItem.price)}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#EFE6E9]">
                  <Link
                    to={`/katalog?kategori=${currentLightboxItem.category}`}
                    onClick={() => setActiveLightboxIndex(null)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF6F7] hover:bg-[#F3E8EB] text-[#2E2427] text-xs font-semibold transition-colors"
                  >
                    <span>Buka di Katalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleOrderFromLightbox(currentLightboxItem)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-semibold shadow-xs transition-colors"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Pesan Model Ini</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Footer Studio */}
      <Footer settings={settings} />

      {/* 4. Drawer Keranjang Belanja Slide-Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
      />

      {/* 5. Modal Konsultasi Desain Kustom Bebas */}
      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
      />

      {/* 6. Tombol Melayang WhatsApp FAB */}
      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
