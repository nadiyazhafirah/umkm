import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, ArrowUp } from "lucide-react";
import { FaInstagram, FaTiktok, FaFacebook, FaWhatsapp } from "react-icons/fa6";

// Langkah 1: Komponen footer studio kriya publik Shafina Craft
export default function Footer({ settings }) {
  const brandName = settings?.brand_name || "Shafina Craft";
  const navbarSubtitle = settings?.navbar_subtitle || "Kriya & Rajutan Padang";
  const description =
    settings?.footer_description ||
    settings?.description ||
    "UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang, memadukan estetika warna pastel lembut dengan kualitas buatan tangan yang tahan lama.";
  const fullAddress = settings?.full_address || "";
  const rawPhone = settings?.whatsapp_number || "";
  const cleanPhone = rawPhone.replace(/\D/g, "");
  const instagramUrl = settings?.instagram_url || "";
  const tiktokUrl = settings?.tiktok_url || "";
  const facebookUrl = settings?.facebook_url || "";
  const copyrightText =
    settings?.copyright_text || "Hak Cipta Terpelihara. Dibuat dengan cinta di Kota Padang.";
  const workshopHours = settings?.workshop_hours || "";

  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Halo Shafina Craft, saya ingin berkonsultasi seputar produk kriya dan rajutan handmade."
  )}`;

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="bg-white border-t border-[#EFE6E9] text-[#2E2427] pt-12 pb-8 sm:pt-16 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#EFE6E9]">
          {/* Kolom 1: Profil Studio Kriya (5 Kolom Desktop) */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E]">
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
              <span className="text-base sm:text-lg font-bold text-[#2E2427]">{brandName}</span>
            </div>

            <p className="text-xs font-semibold text-[#B84A5E] uppercase tracking-wider">{navbarSubtitle}</p>
            <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed max-w-sm">{description}</p>

            {/* Ikon Media Sosial Resmi */}
            {(instagramUrl || tiktokUrl || facebookUrl || cleanPhone) && (
              <div className="flex items-center gap-2 pt-2">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kunjungi Instagram Resmi Shafina Craft"
                    className="w-9 h-9 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#FBF0F2] hover:text-[#B84A5E] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                )}

                {tiktokUrl && (
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kunjungi TikTok Resmi Shafina Craft"
                    className="w-9 h-9 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#FBF0F2] hover:text-[#B84A5E] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <FaTiktok className="w-4 h-4" />
                  </a>
                )}

                {facebookUrl && (
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kunjungi Facebook Resmi Shafina Craft"
                    className="w-9 h-9 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#FBF0F2] hover:text-[#1877F2] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <FaFacebook className="w-4 h-4" />
                  </a>
                )}

                {cleanPhone && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hubungi WhatsApp Resmi Shafina Craft"
                    className="w-9 h-9 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#E6F4EA] hover:text-[#25D366] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Kolom 2: Navigasi Cepat (3 Kolom Desktop) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-[#2E2427] uppercase tracking-wider">Navigasi Studio</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="text-[#6E6266] hover:text-[#B84A5E] transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/katalog" className="text-[#6E6266] hover:text-[#B84A5E] transition-colors">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="text-[#6E6266] hover:text-[#B84A5E] transition-colors">
                  Galeri Kriya
                </Link>
              </li>
              <li>
                <Link to="/ketentuan" className="text-[#6E6266] hover:text-[#B84A5E] transition-colors">
                  Ketentuan &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="text-[#6E6266] hover:text-[#B84A5E] transition-colors">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Kontak & Workshop Padang (4 Kolom Desktop) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-[#2E2427] uppercase tracking-wider">Kontak &amp; Workshop</h4>
            <div className="space-y-2.5 text-xs text-[#6E6266] leading-relaxed">
              {fullAddress ? (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
                  <span>{fullAddress}</span>
                </div>
              ) : (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
                  <span>Alamat dapat diatur melalui menu Pengaturan Usaha di admin.</span>
                </div>
              )}
              {workshopHours && (
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#B84A5E] shrink-0" />
                  <span>{workshopHours}</span>
                </div>
              )}
              {cleanPhone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B84A5E] shrink-0" />
                  <span>WhatsApp: +{cleanPhone}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Hak Cipta & Tombol Kembali ke Atas */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6266]">
          <p>&copy; {new Date().getFullYear()} {brandName}. {copyrightText}</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas halaman"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6266] hover:text-[#B84A5E] transition-colors cursor-pointer p-1"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
