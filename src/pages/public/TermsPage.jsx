import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsappUrl } from "../../lib/utils/whatsapp";
import Navbar from "../../components/landing/Navbar";
import TermsSection from "../../components/landing/TermsSection";
import FaqSection from "../../components/landing/FaqSection";
import CartDrawer from "../../components/landing/CartDrawer";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";

/**
 * Halaman Ketentuan & Panduan Pemesanan (/ketentuan)
 * Halaman bacaan: alur pesanan, pembayaran + contoh hitungan, lama pengerjaan dari subkategori,
 * pengiriman, pesanan acara, lalu FAQ dinamis dari admin.
 */
export default function TermsPage() {
  const [settings, setSettings] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 1: Ambil pengaturan usaha, kategori, dan subkategori (untuk tabel durasi PO)
  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const [settingsData, categoriesData, subcategoriesData] = await Promise.all([
          getBusinessSettings(),
          getCategories({ activeOnly: true }),
          getSubcategories({ activeOnly: true }),
        ]);
        if (!ignore) {
          setSettings(settingsData || {});
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
          setSubcategories(Array.isArray(subcategoriesData) ? subcategoriesData : []);
        }
      } catch (error) {
        console.error("[TermsPage] Gagal memuat data ketentuan:", {
          errorMessage: error?.message,
          errorStack: error?.stack,
        });
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "";
  // Tautan kosong bila nomor resmi toko belum tersedia (tombol WhatsApp lalu disembunyikan)
  const waHelpUrl = buildWhatsappUrl(
    whatsappNumber,
    "Halo Shafina Craft, saya ingin bertanya seputar ketentuan pemesanan."
  );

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
          <header className="max-w-2xl mb-10 md:mb-12">
            <h1 className="font-serif-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#2E2427] leading-tight text-balance">
              Ketentuan Pemesanan
            </h1>
            <p className="mt-3 text-[15px] md:text-base lg:text-lg text-[#5E5256] leading-relaxed text-pretty">
              Semua yang perlu Anda tahu sebelum memesan: cara bayar, berapa lama dibuat, dan bagaimana barang sampai.
            </p>
          </header>

          <TermsSection
            settings={settings}
            categories={categories}
            subcategories={subcategories}
            isLoading={isLoading}
          />

          <FaqSection standalone={false} className="mt-12 md:mt-14" />

          {/* Penutup: bantuan langsung */}
          <section aria-labelledby="terms-help" className="mt-12 md:mt-14 pt-8 border-t border-[#E3D5DA]">
            <h2 id="terms-help" className="font-serif-heading text-xl md:text-[22px] lg:text-2xl font-semibold text-[#2E2427]">
              Masih ada yang ingin ditanyakan?
            </h2>
            <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-prose text-pretty">
              Tanyakan soal warna, ukuran custom, atau perkiraan tanggal selesai langsung ke pengrajin.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              {waHelpUrl && (
                <a
                  href={waHelpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm lg:text-base font-semibold transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>Tanya via WhatsApp</span>
                </a>
              )}
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center min-h-12 px-5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-sm lg:text-base font-semibold border border-[#E3D5DA] transition-colors"
              >
                Lihat Katalog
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

      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
