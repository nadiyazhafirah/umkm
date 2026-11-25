import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, ArrowUp } from "lucide-react";
import { FaInstagram, FaTiktok, FaFacebook, FaWhatsapp } from "react-icons/fa6";
import { normalizeWhatsappNumber, buildWhatsappUrl } from "../../lib/utils/whatsapp";

// Langkah 1: Komponen footer studio kriya publik Shafina Craft
export default function Footer({ settings }) {
  const brandName = settings?.brand_name || "Shafina Craft";
  const navbarSubtitle = settings?.navbar_subtitle || "Kriya & Rajutan Padang";
  const description =
    settings?.footer_description ||
    settings?.description ||
    "UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang, memadukan estetika warna pastel lembut dengan kualitas buatan tangan yang tahan lama.";
  const fullAddress = settings?.full_address || "";
  const cleanPhone = normalizeWhatsappNumber(settings?.whatsapp_number);
  const instagramUrl = settings?.instagram_url || "";
  const tiktokUrl = settings?.tiktok_url || "";
  const facebookUrl = settings?.facebook_url || "";
  const copyrightText =
    settings?.copyright_text || "Hak Cipta Terpelihara. Dibuat dengan cinta di Kota Padang.";
  const workshopHours = settings?.workshop_hours || "";

  const whatsappUrl = buildWhatsappUrl(
    cleanPhone,
    "Halo Shafina Craft, saya ingin berkonsultasi seputar produk kriya dan rajutan handmade."
  );

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="bg-white border-t border-[#EFE6E9] text-[#2E2427] pt-12 pb-8 sm:pt-16 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#EFE6E9]">
          {/* Kolom 1: Profil Studio Kriya (5 Kolom Desktop) */}
          <div className="lg:col-span-5 space-y-3.5">
            {/* Wordmark brand (tanpa ikon logo karangan) */}
            <p className="font-serif-heading text-xl font-bold text-[#2E2427] leading-none">{brandName}</p>
            <p className="text-sm font-medium text-[#9A3849]">{navbarSubtitle}</p>
            <p className="text-sm text-[#5E5256] leading-relaxed max-w-sm">{description}</p>

            {/* Ikon Media Sosial Resmi */}
            {(instagramUrl || tiktokUrl || facebookUrl || cleanPhone) && (
              <div className="flex items-center gap-2 pt-2">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kunjungi Instagram Resmi Shafina Craft"
                    className="w-11 h-11 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#FBF0F2] hover:text-[#B84A5E] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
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
                    className="w-11 h-11 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#FBF0F2] hover:text-[#B84A5E] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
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
                    className="w-11 h-11 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#FBF0F2] hover:text-[#1877F2] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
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
                    className="w-11 h-11 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] hover:bg-[#E6F4EA] hover:text-[#25D366] text-[#2E2427] flex items-center justify-center transition-colors shadow-2xs"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Kolom 2: Navigasi Cepat (3 Kolom Desktop) */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-[#2E2427]">Navigasi Studio</h2>
            <ul className="text-sm">
              <li>
                <Link to="/" className="inline-flex items-center min-h-11 text-[#4F4347] hover:text-[#9A3849] transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/katalog" className="inline-flex items-center min-h-11 text-[#4F4347] hover:text-[#9A3849] transition-colors">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="inline-flex items-center min-h-11 text-[#4F4347] hover:text-[#9A3849] transition-colors">
                  Galeri Kriya
                </Link>
              </li>
              <li>
                <Link to="/ketentuan" className="inline-flex items-center min-h-11 text-[#4F4347] hover:text-[#9A3849] transition-colors">
                  Ketentuan &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="inline-flex items-center min-h-11 text-[#4F4347] hover:text-[#9A3849] transition-colors">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Kontak & Workshop Padang (4 Kolom Desktop) */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-[#2E2427]">Kontak &amp; Workshop</h2>
            <div className="space-y-2.5 text-sm text-[#5E5256] leading-relaxed">
              {/* Alamat hanya tampil bila sudah diisi admin (tanpa teks petunjuk admin yang bocor ke pembeli) */}
              {fullAddress && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
                  <span>{fullAddress}</span>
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
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-[#5E5256]">
          <p>&copy; {new Date().getFullYear()} {brandName}. {copyrightText}</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas halaman"
            className="inline-flex items-center gap-1.5 min-h-11 px-2 text-sm font-semibold text-[#4F4347] hover:text-[#9A3849] transition-colors cursor-pointer"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
