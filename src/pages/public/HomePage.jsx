import { useState, useEffect, useMemo } from "react";
import Navbar from "../../components/landing/Navbar";
import HeroSection from "../../components/landing/HeroSection";
import FeaturedProductsSection from "../../components/landing/FeaturedProductsSection";
import Testimonials from "../../components/landing/Testimonials";
import HowToOrderSection from "../../components/landing/HowToOrderSection";
import EventOrderSection from "../../components/landing/EventOrderSection";
import HomeFaqSection from "../../components/landing/HomeFaqSection";
import HomeStudioSection from "../../components/landing/HomeStudioSection";
import OrderModal from "../../components/landing/OrderModal";
import Footer from "../../components/landing/Footer";
import CartDrawer from "../../components/landing/CartDrawer";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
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
import { enrichProductsWithMeta, getPoDurationRange } from "../../lib/utils/productMeta";

/**
 * Halaman Beranda Publik (HomePage) - Alur Storytelling Kompak
 * Bab 1: Hero Section (foto karya asli langsung di layar pertama)
 * Bab 2: Featured Products (Koleksi Pilihan Terfavorit Berharga Nyata)
 * Bab 3: Testimonials (Cerita & Kepuasan Pelanggan Carousel Slider)
 * Bab 4: How To Order (Ready Stock vs Pre-Order)
 * Bab 5: Event Order (Souvenir Acara & Pesanan Jumlah Banyak)
 * Bab 6: HomeFaqSection (Top 3 FAQ dinamis dari Supabase)
 * Bab 7: HomeStudioSection (Workshop Padang & ajakan kunjungan)
 */
export default function HomePage() {
  const [settings, setSettings] = useState(null);
  const [isSettingsLoading, setIsSettingsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const [hasProductsError, setHasProductsError] = useState(false);
  const [productsReloadKey, setProductsReloadKey] = useState(0);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState(null);

  const { isCartOpen, setIsCartOpen, addToCart } = useCart();

  // Langkah 1: Ambil pengaturan usaha secara terpisah agar blok kontak tidak menunggu katalog
  useEffect(() => {
    let ignore = false;

    async function loadSettings() {
      try {
        const settingsData = await getBusinessSettings();
        if (!ignore) setSettings(settingsData || {});
      } catch (error) {
        console.error("[HomePage] Gagal memuat pengaturan usaha:", {
          errorMessage: error?.message,
          errorStack: error?.stack,
        });
        if (!ignore) setSettings({});
      } finally {
        if (!ignore) setIsSettingsLoading(false);
      }
    }

    loadSettings();
    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 2: Ambil produk, kategori, dan subkategori (bisa dimuat ulang lewat tombol "Coba Lagi")
  useEffect(() => {
    let ignore = false;

    async function loadCatalog() {
      try {
        const [productsData, categoriesData, subcategoriesData] = await Promise.all([
          getProducts(),
          getCategories({ activeOnly: true }),
          getSubcategories({ activeOnly: true }),
        ]);

        if (!ignore) {
          setProducts(Array.isArray(productsData) ? productsData : []);
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
          setSubcategories(Array.isArray(subcategoriesData) ? subcategoriesData : []);
          setHasProductsError(false);
        }
      } catch (error) {
        console.error("[HomePage] Gagal memuat katalog beranda:", {
          errorMessage: error?.message,
          errorCause: error?.cause?.message,
          errorStack: error?.stack,
        });
        if (!ignore) setHasProductsError(true);
      } finally {
        if (!ignore) setIsProductsLoading(false);
      }
    }

    loadCatalog();
    return () => {
      ignore = true;
    };
  }, [productsReloadKey]);

  // Langkah 3: Perkaya produk dengan durasi PO (hierarki subkategori) dan nama kategori asli
  const taxonomy = useMemo(
    () => ({ categories, subcategories, settings }),
    [categories, subcategories, settings]
  );
  const enrichedProducts = useMemo(() => enrichProductsWithMeta(products, taxonomy), [products, taxonomy]);
  const poDurationRange = useMemo(() => getPoDurationRange(taxonomy), [taxonomy]);

  // Langkah 4: Nomor WhatsApp hanya dipakai bila valid; tidak ada nomor cadangan palsu
  const whatsappNumber = normalizeWhatsappNumber(settings?.whatsapp_number);
  const catalogMode = settings?.catalog_mode || "hybrid";

  function handleReloadProducts() {
    setIsProductsLoading(true);
    setProductsReloadKey((prev) => prev + 1);
  }

  // Langkah 5: Handler aksi pemesanan, keranjang belanja, dan konsultasi WhatsApp
  function handleOrderProduct(product) {
    setSelectedProductForOrder(product);
  }

  function handleAddToCartFromCard(product) {
    addToCart(product, 1);
  }

  function handleInquiryProduct(product) {
    const url = generatePriceInquiryWhatsappUrl(whatsappNumber, product);
    if (!openWhatsappUrl(url, "HomePage.handleInquiryProduct")) {
      window.alert(WHATSAPP_UNAVAILABLE_MESSAGE);
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col">
      {/* 1. Header Navigasi Sticky */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <main className="flex-1">
        {/* Bab 1: Hero dengan foto karya asli di layar pertama ponsel */}
        <HeroSection
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
          settings={settings}
          products={enrichedProducts}
          isLoading={isSettingsLoading || isProductsLoading}
        />

        {/* Bab 2: Koleksi Pilihan Berharga Nyata */}
        <FeaturedProductsSection
          products={enrichedProducts}
          isLoading={isProductsLoading}
          hasError={hasProductsError}
          onRetry={handleReloadProducts}
          catalogMode={catalogMode}
          onOrder={handleOrderProduct}
          onAddToCart={handleAddToCartFromCard}
          onInquiry={handleInquiryProduct}
          settings={settings}
        />

        {/* Bab 3: Ulasan Pelanggan */}
        <Testimonials products={products} settings={settings} />

        {/* Bab 4: Cara Pemesanan Ready Stock vs Pre-Order */}
        <HowToOrderSection
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
          settings={settings}
          poDurationRange={poDurationRange}
        />

        {/* Bab 5: Souvenir Acara & Pesanan Jumlah Banyak */}
        <EventOrderSection
          whatsappNumber={whatsappNumber}
          isSettingsLoading={isSettingsLoading}
          poDurationRange={poDurationRange}
        />

        {/* Bab 6: Top 3 FAQ dinamis & tautan /ketentuan */}
        <HomeFaqSection settings={settings} />

        {/* Bab 7: Workshop Padang & ajakan kunjungan */}
        <HomeStudioSection settings={settings} isLoading={isSettingsLoading} />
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
