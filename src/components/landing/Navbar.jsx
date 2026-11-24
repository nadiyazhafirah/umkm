import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, Sparkles } from "lucide-react";
import MobileDrawer from "./MobileDrawer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";

// Langkah 1: Komponen navigasi utama publik (Navbar) dengan sticky blur dan thumb-friendly controls (Opsi A: Bersih & Proporsional)
export default function Navbar({
  onOpenCart,
  onOpenCustomModal,
  whatsappNumber: propWhatsappNumber,
  settings: propSettings = null,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [fetchedSettings, setFetchedSettings] = useState(null);
  const { cartSummary } = useCart();
  const location = useLocation();

  // Langkah 1.1: Ambil data pengaturan usaha jika tidak diberikan via prop
  useEffect(() => {
    let ignore = false;
    if (!propSettings) {
      getBusinessSettings().then((data) => {
        if (!ignore && data) setFetchedSettings(data);
      });
    }
    return () => {
      ignore = true;
    };
  }, [propSettings]);

  // Langkah 1.2: Deteksi posisi scroll untuk mempertegas batas border navbar
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const settings = propSettings || fetchedSettings;
  const brandName = settings?.brand_name || "Shafina Craft";
  const navbarSubtitle = settings?.navbar_subtitle || settings?.tagline || "Kriya & Rajutan Padang";
  const whatsappNumber = propWhatsappNumber || settings?.whatsapp_number || "6281234567890";
  const isAnnouncementActive = settings?.is_announcement_active !== false;
  const announcementText =
    settings?.announcement_text || "Gratis Ongkos Kirim untuk Seluruh Wilayah Kota Padang!";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-250 ${isScrolled
          ? "bg-[#FFF9F5]/95 backdrop-blur-md border-b border-[#EFE6E9] shadow-xs"
          : "bg-[#FFF9F5]/85 backdrop-blur-xs border-b border-[#EFE6E9]/60"
          }`}
      >
        {/* Banner Pengumuman Promo Atas */}
        {isAnnouncementActive && announcementText && (
          <div className="bg-[#B84A5E] text-white py-1.5 px-4 text-center text-[11px] sm:text-xs font-medium tracking-wide">
            <span>{announcementText}</span>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
          {/* Logo Brand & Monogram Studio Kriya */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B84A5E] rounded-xl p-1"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E] group-hover:bg-[#B84A5E] group-hover:text-white transition-colors duration-200">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2a5 5 0 0 1 5 5c0 3-5 7-5 7s-5-4-5-7a5 5 0 0 1 5-5z" />
                <path d="M12 22a5 5 0 0 1-5-5c0-3 5-7 5-7s5 4 5 7a5 5 0 0 1-5 5z" />
              </svg>
            </div>
            <div>
              <span className="block text-base sm:text-lg font-bold text-[#2E2427] tracking-tight leading-none">
                {brandName}
              </span>
              <span className="block text-[11px] sm:text-xs text-[#6E6266] font-medium tracking-wide">
                {navbarSubtitle}
              </span>
            </div>
          </Link>

          {/* Tautan Navigasi Desktop Multi-Page (Ringkas & Proporsional - Opsi A) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            <Link
              to="/"
              className={`text-sm font-semibold transition-colors duration-150 ${location.pathname === "/"
                ? "text-[#B84A5E]"
                : "text-[#6E6266] hover:text-[#B84A5E]"
                }`}
            >
              Beranda
            </Link>
            <Link
              to="/katalog"
              className={`text-sm font-semibold transition-colors duration-150 ${location.pathname.startsWith("/katalog")
                ? "text-[#B84A5E]"
                : "text-[#6E6266] hover:text-[#B84A5E]"
                }`}
            >
              Katalog
            </Link>
            <Link
              to="/galeri"
              className={`text-sm font-semibold transition-colors duration-150 ${location.pathname.startsWith("/galeri")
                ? "text-[#B84A5E]"
                : "text-[#6E6266] hover:text-[#B84A5E]"
                }`}
            >
              Galeri
            </Link>
            <Link
              to="/ketentuan"
              className={`text-sm font-semibold transition-colors duration-150 ${location.pathname.startsWith("/ketentuan")
                ? "text-[#B84A5E]"
                : "text-[#6E6266] hover:text-[#B84A5E]"
                }`}
            >
              Ketentuan
            </Link>
            <Link
              to="/tentang"
              className={`text-sm font-semibold transition-colors duration-150 ${location.pathname.startsWith("/tentang")
                ? "text-[#B84A5E]"
                : "text-[#6E6266] hover:text-[#B84A5E]"
                }`}
            >
              Tentang
            </Link>
          </nav>

          {/* Aksi Sisi Kanan: Konsultasi Custom Lembut, Keranjang, dan Burger Menu Mobile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Tombol Konsultasi Custom (Desktop Layar Lebar) */}
            <button
              type="button"
              onClick={onOpenCustomModal}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#B84A5E] bg-[#FBF0F2] border border-[#F3D9DE] hover:bg-[#F4E1E5] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Konsultasi Custom</span>
            </button>

            {/* Tombol Keranjang Belanja dengan Indikator Counter Badge */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Buka Keranjang Belanja (${cartSummary.totalCount} barang)`}
              className="relative p-2.5 rounded-xl text-[#2E2427] hover:bg-white hover:text-[#B84A5E] active:scale-95 border border-transparent hover:border-[#EFE6E9] transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartSummary.totalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#B84A5E] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FFF9F5] tabular-nums">
                  {cartSummary.totalCount > 99 ? "99+" : cartSummary.totalCount}
                </span>
              )}
            </button>

            {/* Tombol Burger Menu Mobile (< 768px) */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Buka Menu Navigasi"
              className="md:hidden p-2.5 rounded-xl text-[#2E2427] hover:bg-white active:scale-95 border border-transparent hover:border-[#EFE6E9] transition-all cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Menu Navigasi Layar Smartphone */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onOpenCustomModal={onOpenCustomModal}
        whatsappNumber={whatsappNumber}
      />
    </>
  );
}
