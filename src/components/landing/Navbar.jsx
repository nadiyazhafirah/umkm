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
  const navbarSubtitle = settings?.navbar_subtitle || "Kriya & Rajutan Padang";
  // Tanpa nomor cadangan palsu: bila nomor resmi belum tersedia, tautan WhatsApp disembunyikan
  const whatsappNumber = propWhatsappNumber || settings?.whatsapp_number || "";
  // Banner pengumuman baru tampil setelah pengaturan termuat, agar tidak muncul lalu hilang (layout melompat)
  const isAnnouncementActive = Boolean(settings) && settings.is_announcement_active !== false;
  const announcementText = settings?.announcement_text || "Gratis ongkir untuk seluruh wilayah Kota Padang";

  const navLinks = [
    { to: "/", label: "Beranda", isActive: location.pathname === "/" },
    { to: "/katalog", label: "Katalog", isActive: location.pathname.startsWith("/katalog") },
    { to: "/galeri", label: "Galeri", isActive: location.pathname.startsWith("/galeri") },
    { to: "/ketentuan", label: "Ketentuan", isActive: location.pathname.startsWith("/ketentuan") },
    { to: "/tentang", label: "Tentang", isActive: location.pathname.startsWith("/tentang") },
  ];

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
          <div className="bg-[#B84A5E] text-white py-1.5 px-4 text-center text-xs md:text-sm font-medium">
            <span>{announcementText}</span>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
          {/* Wordmark brand (tanpa ikon logo karangan; logo resmi belum tersedia menurut PRODUCT.md) */}
          <Link to="/" className="flex flex-col justify-center min-h-11 rounded-lg px-1 -ml-1">
            <span className="font-serif-heading text-lg sm:text-xl font-bold text-[#2E2427] leading-none">{brandName}</span>
            <span className="block text-xs text-[#5E5256] font-medium mt-0.5">{navbarSubtitle}</span>
          </Link>

          {/* Tautan navigasi tablet & desktop */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1 lg:gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={link.isActive ? "page" : undefined}
                className={`inline-flex items-center min-h-11 px-2 text-sm lg:text-base font-semibold transition-colors duration-150 ${
                  link.isActive ? "text-[#9A3849]" : "text-[#4F4347] hover:text-[#9A3849]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Aksi Sisi Kanan: Konsultasi Custom Lembut, Keranjang, dan Burger Menu Mobile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Tombol Konsultasi Custom (Desktop Layar Lebar) */}
            <button
              type="button"
              onClick={onOpenCustomModal}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-11 px-4 rounded-xl text-sm font-semibold text-[#9A3849] bg-[#FBF0F2] border border-[#F3D9DE] hover:bg-[#F4E1E5] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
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
        settings={settings}
      />
    </>
  );
}
