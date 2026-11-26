import { useState, useEffect, useMemo, useCallback, useId } from "react";
import { Link } from "react-router-dom";
import { Image as ImageIcon, Sparkles, X, ArrowRight, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "../../components/landing/Navbar";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import CartDrawer from "../../components/landing/CartDrawer";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";
import { getProducts } from "../../lib/supabase/products";
import { getGalleryItems } from "../../lib/supabase/gallery";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";
import { formatRupiah, buildWhatsappUrl, openWhatsappUrl, WHATSAPP_UNAVAILABLE_MESSAGE } from "../../lib/utils/whatsapp";
import { enrichProductsWithMeta } from "../../lib/utils/productMeta";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

// Langkah 0: Satu ubin masonry. Ruang tinggi minimum dipesan sampai foto selesai dimuat (mencegah layout melompat),
// lalu foto tampil dengan rasio aslinya.
function GalleryTile({ item, onOpen }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const caption = item.displayTitle;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full mb-3 sm:mb-5 break-inside-avoid text-left rounded-2xl overflow-hidden bg-white border border-[#EFE6E9] cursor-pointer"
    >
      <span className={`block overflow-hidden bg-[#F5EDF0] ${isLoaded ? "" : "min-h-48 animate-pulse motion-reduce:animate-none"}`}>
        <img
          src={item.image_url}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-auto block transition-[opacity,transform] duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </span>
      <span className="block px-3 py-2.5">
        <span className="block text-sm font-semibold text-[#2E2427] line-clamp-2">{caption}</span>
        {item.metaLine && <span className="block text-xs text-[#5E5256] mt-0.5">{item.metaLine}</span>}
      </span>
    </button>
  );
}

/**
 * Halaman Galeri Karya (/galeri)
 * Menampilkan GABUNGAN dua sumber:
 * 1. Foto pesanan custom dari tabel gallery_items (dikelola di Admin > Galeri, tidak dijual di Katalog),
 *    tampil lebih dulu dengan keterangan "Pesanan custom".
 * 2. Foto semua produk katalog yang punya foto.
 * Halaman /katalog tetap hanya berisi produk reguler (pesanan custom tidak ikut).
 *
 * Setiap ubin dinormalkan ke bentuk yang sama: { id, image_url, displayTitle, caption, metaLine, category,
 * category_name, po_duration_days, source: "order" | "catalog", ...data harga produk bila dari katalog }.
 */
export default function GalleryPage() {
  const titleId = useId();
  const [settings, setSettings] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [galleryOrders, setGalleryOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 1: Ambil data galeri dari Supabase
  useEffect(() => {
    let ignore = false;

    async function loadGalleryData() {
      try {
        const [settingsData, categoriesData, productsData, subcategoriesData, galleryData] = await Promise.all([
          getBusinessSettings(),
          getCategories({ activeOnly: true }),
          getProducts(),
          getSubcategories({ activeOnly: true }),
          // Galeri pesanan gagal dimuat -> tetap tampilkan foto katalog sebagai cadangan
          getGalleryItems(true).catch((error) => {
            console.warn("[GalleryPage] Galeri pesanan tidak tersedia, memakai foto katalog:", error?.message);
            return [];
          }),
        ]);
        if (!ignore) {
          setSettings(settingsData || {});
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
          setProducts(Array.isArray(productsData) ? productsData : []);
          setSubcategories(Array.isArray(subcategoriesData) ? subcategoriesData : []);
          setGalleryOrders(Array.isArray(galleryData) ? galleryData : []);
          setHasError(false);
        }
      } catch (error) {
        console.error("[GalleryPage] Gagal memuat data galeri:", {
          errorMessage: error?.message,
          errorCause: error?.cause?.message,
          errorStack: error?.stack,
        });
        if (!ignore) setHasError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadGalleryData();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const whatsappNumber = settings?.whatsapp_number || "";

  // Langkah 2: Gabungkan foto pesanan custom (lebih dulu) dan foto katalog dalam satu galeri
  const { galleryItems, hasCustomOrders } = useMemo(() => {
    const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]));
    const orderItems = galleryOrders
        .filter((order) => Boolean(order.image_url))
        .map((order) => {
          const category = order.category_id ? categoryById[order.category_id] : null;
          return {
            id: `order-${order.id}`,
            source: "order",
            image_url: order.image_url,
            displayTitle: order.title,
            caption: order.caption || "",
            category: category ? category.id : "",
            category_name: category ? category.name : "",
            // Keterangan sumber yang fungsional (bukan badge dekoratif)
            metaLine: ["Pesanan custom", category ? category.name : ""].filter(Boolean).join(" · "),
            // Estimasi PO untuk pesanan serupa mengikuti durasi standar kategorinya
            po_duration_days: category ? Number(category.defaultPoDays) || 0 : 0,
          };
        });

    const catalogItems = enrichProductsWithMeta(
      products.filter((product) => Boolean(product.image_url)),
      { categories, subcategories, settings }
    ).map((product) => ({
      ...product,
      source: "catalog",
      displayTitle: product.name,
      caption: "",
      metaLine: product.category_name || "",
    }));
    return { galleryItems: [...orderItems, ...catalogItems], hasCustomOrders: orderItems.length > 0 };
  }, [galleryOrders, products, categories, subcategories, settings]);

  const filteredGalleryItems = useMemo(() => {
    if (selectedCategoryFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategoryFilter);
  }, [galleryItems, selectedCategoryFilter]);

  const currentLightboxItem = activeLightboxIndex === null ? null : filteredGalleryItems[activeLightboxIndex] || null;

  const handleCloseLightbox = useCallback(() => setActiveLightboxIndex(null), []);
  const lightboxRef = useDialogA11y(Boolean(currentLightboxItem), handleCloseLightbox);

  const handlePrevPhoto = useCallback(() => {
    setActiveLightboxIndex((prev) => (prev === null ? null : prev === 0 ? filteredGalleryItems.length - 1 : prev - 1));
  }, [filteredGalleryItems.length]);

  const handleNextPhoto = useCallback(() => {
    setActiveLightboxIndex((prev) => (prev === null ? null : prev === filteredGalleryItems.length - 1 ? 0 : prev + 1));
  }, [filteredGalleryItems.length]);

  // Langkah 3: Panah kiri/kanan keyboard di lightbox (Escape & fokus ditangani useDialogA11y)
  useEffect(() => {
    if (activeLightboxIndex === null) return undefined;
    function handleKeyDown(event) {
      if (event.key === "ArrowLeft") handlePrevPhoto();
      if (event.key === "ArrowRight") handleNextPhoto();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxIndex, handlePrevPhoto, handleNextPhoto]);

  // Langkah 4: Pesan model serupa via WhatsApp (menyertakan estimasi PO bila ada)
  function handleOrderFromLightbox(item) {
    if (!item) return;
    let message =
      item.source === "order"
        ? `Halo Shafina Craft, saya tertarik memesan model seperti pesanan di galeri: ${item.displayTitle}`
        : `Halo Shafina Craft, saya tertarik memesan model seperti di galeri: ${item.displayTitle}`;
    if (item.category_name) message += ` (${item.category_name})`;
    message += ".";
    if (item.caption) message += `\nKeterangan di galeri: ${item.caption}.`;
    if (item.po_duration_days) message += ` Estimasi pengerjaan yang tertera ~${item.po_duration_days} hari.`;
    message += "\n\nApakah model ini bisa dibuatkan? Mohon info harga dan DP 20%-nya. Terima kasih!";
    if (!openWhatsappUrl(buildWhatsappUrl(whatsappNumber, message), "GalleryPage.handleOrderFromLightbox")) {
      window.alert(WHATSAPP_UNAVAILABLE_MESSAGE);
    }
  }

  function handleSelectCategory(categoryId) {
    setSelectedCategoryFilter(categoryId);
    setActiveLightboxIndex(null);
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
          <header className="max-w-2xl">
            <h1 className="font-serif-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#2E2427] leading-tight text-balance">
              Galeri Karya
            </h1>
            <p className="mt-2 text-[15px] md:text-base lg:text-lg text-[#5E5256] leading-relaxed text-pretty">
              {/* Subjudul jujur: frasa "pesanan custom" hanya muncul bila memang ada fotonya */}
              {hasCustomOrders
                ? "Karya buatan tangan kami: koleksi katalog dan pesanan custom pelanggan. Ketuk foto untuk melihat lebih besar atau memesan model serupa."
                : "Foto karya buatan tangan kami. Ketuk foto untuk melihat lebih besar atau memesan model serupa."}
            </p>
          </header>

          {categories.length > 0 && (
            <nav aria-label="Kategori galeri" className="mt-6 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                aria-pressed={selectedCategoryFilter === "all"}
                onClick={() => handleSelectCategory("all")}
                className={pillClass(selectedCategoryFilter === "all")}
              >
                <span>Semua</span>
                {!isLoading && <span className={countClass(selectedCategoryFilter === "all")}>{galleryItems.length}</span>}
              </button>
              {categories.map((category) => {
                const isActive = selectedCategoryFilter === category.id;
                const count = galleryItems.filter((item) => item.category === category.id).length;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={pillClass(isActive)}
                  >
                    <span>{category.name}</span>
                    <span className={countClass(isActive)}>{count}</span>
                  </button>
                );
              })}
            </nav>
          )}

          <section aria-labelledby={titleId} className="mt-6">
            <h2 id={titleId} className="sr-only">
              Foto karya
            </h2>

            {isLoading ? (
              <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-5" aria-hidden="true">
                {[220, 300, 260, 200, 280, 240, 320, 210].map((height, index) => (
                  <div
                    key={index}
                    style={{ height }}
                    className="mb-3 sm:mb-5 break-inside-avoid rounded-2xl bg-[#F5EDF0] animate-pulse motion-reduce:animate-none"
                  />
                ))}
              </div>
            ) : hasError ? (
              <div role="alert" className="rounded-3xl bg-white border border-[#F3D9DE] p-8 text-center">
                <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">Maaf, galeri belum berhasil dimuat.</p>
                <p className="mt-1 text-sm text-[#5E5256]">Periksa koneksi internet Anda, lalu coba lagi.</p>
                <button
                  type="button"
                  onClick={() => {
                    setIsLoading(true);
                    setReloadKey((prev) => prev + 1);
                  }}
                  className="mt-4 inline-flex items-center gap-2 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Coba Lagi</span>
                </button>
              </div>
            ) : filteredGalleryItems.length === 0 ? (
              <div className="rounded-3xl bg-white border border-[#EFE6E9] p-10 text-center">
                <ImageIcon className="w-7 h-7 text-[#B84A5E] mx-auto" aria-hidden="true" />
                <p className="mt-3 font-semibold text-[#2E2427]">Belum ada foto di kategori ini</p>
                <p className="mt-1 text-sm text-[#5E5256]">Foto karya baru akan ditambahkan oleh pengrajin kami.</p>
              </div>
            ) : (
              <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-5">
                {filteredGalleryItems.map((item, index) => (
                  <GalleryTile key={item.id} item={item} onOpen={() => setActiveLightboxIndex(index)} />
                ))}
              </div>
            )}
          </section>

          {/* Penutup tenang: satu ajakan */}
          <section aria-labelledby="gallery-help" className="mt-12 pt-8 border-t border-[#E3D5DA]">
            <h2 id="gallery-help" className="font-serif-heading text-xl md:text-[22px] lg:text-2xl font-semibold text-[#2E2427] text-balance">
              Punya model impian sendiri?
            </h2>
            <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-prose text-pretty">
              Kirim foto inspirasi Anda dan kami buatkan khusus, atau lihat karya yang siap kirim dengan harga pasti di
              katalog.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm lg:text-base font-semibold cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Kirim Foto Referensi</span>
              </button>
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center gap-1.5 min-h-12 px-5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-sm lg:text-base font-semibold border border-[#E3D5DA]"
              >
                <span>Buka Katalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Lightbox: layar penuh gelap di ponsel, geser kiri/kanan, kontrol 44px */}
      <AnimatePresence>
        {currentLightboxItem && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1A1416]/95 flex items-center justify-center sm:p-6"
            onClick={handleCloseLightbox}
          >
            <div
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Foto ${currentLightboxItem.displayTitle}`}
              tabIndex={-1}
              className="relative w-full h-full sm:h-auto sm:max-w-4xl flex flex-col"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-2 text-white shrink-0">
                <span className="text-sm text-white/80 tabular-nums" aria-live="polite">
                  {activeLightboxIndex + 1} / {filteredGalleryItems.length}
                </span>
                <button
                  type="button"
                  onClick={handleCloseLightbox}
                  className="w-11 h-11 -mr-2 rounded-full text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
                  aria-label="Tutup foto"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative flex-1 sm:flex-none flex items-center justify-center overflow-hidden">
                <motion.img
                  key={currentLightboxItem.id}
                  src={currentLightboxItem.image_url}
                  alt={currentLightboxItem.displayTitle}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  drag={filteredGalleryItems.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) handleNextPhoto();
                    else if (info.offset.x > 60) handlePrevPhoto();
                  }}
                  className="max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain select-none touch-pan-y"
                />

                {filteredGalleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer"
                      aria-label="Foto sebelumnya"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center cursor-pointer"
                      aria-label="Foto berikutnya"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Keterangan & aksi di zona jempol */}
              <div className="shrink-0 bg-white sm:rounded-b-3xl p-4 sm:p-5">
                <h2 className="font-serif-heading text-lg md:text-xl font-semibold text-[#2E2427]">{currentLightboxItem.displayTitle}</h2>
                {currentLightboxItem.caption && (
                  <p className="mt-1 text-sm text-[#5E5256]">{currentLightboxItem.caption}</p>
                )}
                <p className="mt-1 text-sm text-[#5E5256]">
                  {[
                    currentLightboxItem.metaLine,
                    !currentLightboxItem.hide_price && Number(currentLightboxItem.price) > 0
                      ? `${currentLightboxItem.is_starting_price ? "mulai " : ""}${formatRupiah(currentLightboxItem.price)}`
                      : null,
                    currentLightboxItem.po_duration_days ? `PO ~${currentLightboxItem.po_duration_days} hari, DP 20%` : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <div className="mt-3 flex flex-col-reverse sm:flex-row gap-2.5">
                  <Link
                    to={currentLightboxItem.category ? `/katalog?kategori=${currentLightboxItem.category}` : "/katalog"}
                    onClick={handleCloseLightbox}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-12 px-4 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-sm font-semibold border border-[#E3D5DA]"
                  >
                    <span>Lihat di Katalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleOrderFromLightbox(currentLightboxItem)}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>Pesan Model Ini</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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

      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
