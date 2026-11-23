import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import Navbar from "../../components/landing/Navbar";
import HeroSection from "../../components/landing/HeroSection";
import TermsSection from "../../components/landing/TermsSection";
import Testimonials from "../../components/landing/Testimonials";
import FaqSection from "../../components/landing/FaqSection";
import LocationMapSection from "../../components/landing/LocationMapSection";
import Footer from "../../components/landing/Footer";
import CartDrawer from "../../components/landing/CartDrawer";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";

// Langkah 1: Komponen halaman beranda publik (HomePage) yang merangkai seluruh seksi landing page
export default function HomePage() {
  const [settings, setSettings] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 1.1: Ambil data pengaturan usaha (kontak, alamat, jam operasional) secara asinkron
  useEffect(() => {
    let ignore = false;

    async function loadSettings() {
      try {
        const data = await getBusinessSettings();
        if (!ignore && data) {
          setSettings(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[HomePage] Gagal memuat pengaturan toko:", error);
        }
      }
    }

    loadSettings();

    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "6281234567890";
  const cleanPhone = whatsappNumber.replace(/\D/g, "");
  const askReadyStockUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Halo Admin Shafina Craft, apakah saat ini ada produk kriya atau rajutan yang ready stock (siap kirim)?"
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] selection:bg-[#B84A5E] selection:text-white flex flex-col">
      {/* 1. Navigasi Atas Sticky */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
      />

      <main className="flex-1">
        {/* 2. Hero Section dengan Slide Foto Otomatis & Badge Dinamis */}
        <HeroSection
          onOpenCustomModal={() => setIsCustomModalOpen(true)}
          settings={settings}
        />

        {/* 3. Slot Katalog Sementara (Menunggu Konfirmasi Model Galeri vs Toko Berharga dari UMKM) */}
        <section id="catalog" className="py-12 sm:py-16 bg-white border-y border-[#EFE6E9]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto rounded-3xl bg-[#FFF9F5] border border-[#EFE6E9] p-6 sm:p-10 text-center shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200">
              <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6" />
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#2E2427] mb-2 sm:mb-3">
                Katalog Produk Kriya &amp; Rajutan
              </h2>

              <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed max-w-xl mx-auto mb-6 sm:mb-8">
                Etalase katalog kriya sedang disiapkan dan disinkronkan dengan koleksi terbaru workshop. Anda tetap
                dapat melakukan pemesanan kustom (custom order) atau menanyakan ketersediaan karya ready stock melalui
                opsi di bawah ini.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsCustomModalOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all shadow-xs cursor-pointer min-h-[44px]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Konsultasi Desain Custom</span>
                </button>

                <a
                  href={askReadyStockUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#2E2427] bg-white hover:bg-[#FBF0F2] border border-[#EFE6E9] active:scale-[0.98] transition-all cursor-pointer min-h-[44px]"
                >
                  <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                  <span>Tanya Stok Siap Kirim</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Seksi Edukasi Ketentuan & Durasi Pre-Order */}
        <TermsSection />

        {/* 5. Seksi Ulasan Kepuasan Pelanggan (Interactive Slide Carousel) */}
        <Testimonials />

        {/* 6. Seksi Tanya Jawab Populer (Accordion FAQ) */}
        <FaqSection />

        {/* 7. Seksi Lokasi Workshop Fisik Padang */}
        <LocationMapSection settings={settings} />
      </main>

      {/* 8. Footer Studio */}
      <Footer settings={settings} />

      {/* 9. Drawer Keranjang Belanja Slide-Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
      />

      {/* 10. Modal Konsultasi Desain Kustom Bebas */}
      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
      />

      {/* 11. Tombol Melayang WhatsApp FAB (Denyut 3.5s) */}
      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
