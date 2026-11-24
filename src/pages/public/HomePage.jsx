import { useState, useEffect } from "react";
import Navbar from "../../components/landing/Navbar";
import HeroSection from "../../components/landing/HeroSection";
import FeaturedProductsSection from "../../components/landing/FeaturedProductsSection";
import Testimonials from "../../components/landing/Testimonials";
import HowToOrderSection from "../../components/landing/HowToOrderSection";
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
import { generatePriceInquiryWhatsappUrl } from "../../lib/utils/whatsapp";

/**
 * Halaman Beranda Publik (HomePage) — Alur Storytelling 6 Bab Super Kompak
 * Bab 1: Hero Section (Pintu Masuk & Headline Artisanal)
 * Bab 2: Featured Products (Koleksi Pilihan Terfavorit Berharga Nyata)
 * Bab 3: Testimonials (Cerita & Kepuasan Pelanggan Carousel Slider)
 * Bab 4: How To Order (Panduan Mudah Memiliki Karya 2-Mode: Ready Stock vs Pre-Order)
 * Bab 5: HomeFaqSection (Menjawab Keraguan Instan - Top 3 FAQ Krusial)
 * Bab 6: HomeStudioSection (Sosok di Balik Karya & Rumah Studio Padang)
 */
export default function HomePage() {
  const [settings, setSettings] = useState(null);
  const [products, setProducts] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState(null);

  const { isCartOpen, setIsCartOpen, addToCart } = useCart();

  // Langkah 1: Ambil data pengaturan usaha dan produk dari Supabase
  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const [settingsData, productsData] = await Promise.all([
          getBusinessSettings(),
          getProducts(),
        ]);

        if (!ignore) {
          if (settingsData) setSettings(settingsData);
          if (Array.isArray(productsData)) setProducts(productsData);
          setIsDataLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[HomePage] Gagal memuat data landing page:", error);
          setIsDataLoading(false);
        }
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "6281234567890";
  const catalogMode = settings?.catalog_mode || "hybrid";

  // Langkah 2: Handler aksi pemesanan, keranjang belanja, dan konsultasi WhatsApp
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

      <main className="flex-1">
        {/* Bab 1: Hero Section dengan Slide Foto Otomatis & Headline Fraunces Artisanal */}
        <HeroSection
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
          settings={settings}
        />

        {/* Bab 2: Seksi Koleksi Pilihan Berharga Nyata (Grid Produk Terfavorit dengan Tombol Pesan & Keranjang) */}
        <FeaturedProductsSection
          products={products}
          isLoading={isDataLoading}
          catalogMode={catalogMode}
          onOrder={handleOrderProduct}
          onAddToCart={handleAddToCartFromCard}
          onInquiry={handleInquiryProduct}
          settings={settings}
        />

        {/* Bab 3: Seksi Ulasan & Kepuasan Pelanggan (Interactive Slide Carousel Auto-Play 4 Detik) */}
        <Testimonials products={products} settings={settings} />

        {/* Bab 4: Seksi Cara Pemesanan & Alur Kustomisasi Tab 2-Mode (Ready Stock vs Custom PO) */}
        <HowToOrderSection
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
          settings={settings}
        />

        {/* Bab 5: Menjawab Keraguan Instan (Top 3 Pertanyaan Krusial & Link /ketentuan) */}
        <HomeFaqSection settings={settings} />

        {/* Bab 6: Sosok di Balik Karya & Rumah Studio (Workshop Alai Parak Kopi & Link /tentang) */}
        <HomeStudioSection settings={settings} />
      </main>

      {/* 9. Footer Studio */}
      <Footer settings={settings} />

      {/* 10. Drawer Keranjang Belanja Slide-Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
      />

      {/* 11. Modal Konsultasi Desain Kustom Bebas */}
      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
      />

      {/* 12. Modal Rincian Pemesanan Tunggal */}
      <OrderModal
        isOpen={Boolean(selectedProductForOrder)}
        onClose={() => setSelectedProductForOrder(null)}
        product={selectedProductForOrder}
        whatsappNumber={whatsappNumber}
      />

      {/* 13. Tombol Melayang WhatsApp FAB (Denyut 3.5s) */}
      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
