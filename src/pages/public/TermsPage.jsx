import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import Navbar from "../../components/landing/Navbar";
import TermsSection from "../../components/landing/TermsSection";
import FaqSection from "../../components/landing/FaqSection";
import CartDrawer from "../../components/landing/CartDrawer";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";

/**
 * Halaman Khusus Ketentuan & Tanya Jawab Pemesanan (/ketentuan)
 * Menampilkan transparansi aturan Pre-Order, skema DP 20%, Gratis Ongkir Padang,
 * serta accordion FAQ interaktif fokus tunggal yang dikelola dinamis dari admin.
 */
export default function TermsPage() {
  const [settings, setSettings] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 1: Ambil data pengaturan usaha untuk nomor kontak WA dan alamat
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
          console.error("[TermsPage] Gagal memuat pengaturan usaha:", error);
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
  const waHelpUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Halo Shafina Craft, saya ingin bertanya lebih lanjut seputar ketentuan pemesanan kriya dan rajutan."
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] selection:bg-[#B84A5E] selection:text-white flex flex-col">
      {/* 1. Navigasi Atas Sticky */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      {/* Konten Utama Halaman Ketentuan */}
      <main className="flex-1 pt-20 sm:pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
          {/* Header Halaman Ketentuan (Header Bersih Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11) */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h1 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              Ketentuan &amp; Panduan Pemesanan
            </h1>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed">
              Transparansi durasi pengerjaan kriya rajutan handmade, skema komitmen pembayaran Down Payment (DP) 20%, dan kemudahan pengiriman di Kota Padang maupun ke seluruh Indonesia.
            </p>
          </div>

          {/* 3 Kartu Ketentuan Inti (Tanpa Redundansi Judul Duplikat) */}
          <TermsSection showHeading={false} />

          {/* Seksi Tanya Jawab Populer (Accordion FAQ Dinamis Fokus Tunggal) */}
          <div className="bg-white rounded-3xl border border-[#EFE6E9] p-6 sm:p-10 shadow-xs">
            <FaqSection standalone={false} />
          </div>

          {/* Banner Bantuan & Konsultasi Langsung WhatsApp */}
          <div className="bg-[#FAF6F7] rounded-3xl border border-[#F3D9DE] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-[#B84A5E] text-xs font-semibold">
                <MessageCircle className="w-4 h-4" />
                <span>Masih Ada Hal yang Ingin Ditanyakan?</span>
              </div>
              <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                Konsultasikan Kebutuhan Anda Langsung dengan Pengrajin
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6266]">
                Kami siap membantu menjawab pertanyaan seputar pilihan warna, ukuran custom, atau estimasi tanggal selesai pesanan Anda.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/katalog"
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F3E8EB] text-[#2E2427] text-xs font-semibold border border-[#E0D4D8] transition-colors"
              >
                Lihat Katalog
              </Link>
              <a
                href={waHelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Tanya via WhatsApp</span>
              </a>
            </div>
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

      {/* 5. Tombol Melayang WhatsApp FAB */}
      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
