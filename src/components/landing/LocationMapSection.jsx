import { useState } from "react";
import { MapPin, Clock, Copy, Check, ExternalLink, Navigation } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

// Langkah 1: Komponen seksi workshop fisik Shafina Craft di Padang lengkap dengan iframe Google Maps
export default function LocationMapSection({ settings }) {
  const [isCopied, setIsCopied] = useState(false);

  // Fungsi utilitas pembersih cerdas URL embed Google Maps
  function sanitizeEmbedUrl(rawUrl) {
    if (!rawUrl) return "";
    const match = rawUrl.match(/src=["']([^"']+)["']/i);
    return match ? match[1] : rawUrl.trim();
  }

  const fullAddress =
    settings?.full_address ||
    "Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Kec. Koto Tangah, Kota Padang, Sumatera Barat 25176";
  const workshopHours = settings?.workshop_hours || "Senin - Minggu: 09.00 - 18.00 WIB";
  const mapsUrl = settings?.google_maps_url || "https://maps.app.goo.gl/PZNRqv3ecp9t2XKB7";
  const mapsEmbedUrl = sanitizeEmbedUrl(
    settings?.google_maps_embed_url ||
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.351906491287!2d100.35888087658773!3d-0.8760946353187148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4c742ddedda85%3A0x1bd6fb4fe597bf73!2sRajutan%20Shafina%20craft!5e0!3m2!1sid!2sid!4v1795406485891!5m2!1sid!2sid"
  );

  const rawPhone = settings?.whatsapp_number || "6282388468668";
  const cleanPhone = rawPhone.replace(/\D/g, "");
  const waVisitUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Halo Shafina Craft, saya ingin berkunjung ke workshop di Dadok Tunggul Hitam, Padang."
  )}`;

  // Langkah 2: Salin alamat fisik ke clipboard satu-klik
  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch (err) {
      console.error("[LocationMapSection] Gagal menyalin alamat:", err);
    }
  }

  return (
    <section id="location" className="py-12 sm:py-16 lg:py-20 bg-[#FFF9F5] border-b border-[#EFE6E9]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header Seksi Bersih (Tanpa Badge Dekoratif Judul Sesuai Aturan AGENTS.md Rule 11) */}
        <div className="max-w-2xl mb-8 sm:mb-12">
          <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug mb-2 sm:mb-3">
            Workshop Studio di Kota Padang
          </h2>
          <p className="text-sm sm:text-base text-[#6E6266] leading-relaxed">
            Kunjungi workshop kami di Kota Padang untuk melihat contoh karya rajutan, berkonsultasi langsung mengenai souvenir kustom, atau
            mengambil pesanan Anda secara mandiri (bebas ongkir).
          </p>
        </div>

        {/* Layout Split 2-Kolom (Mobile-First 1 Kolom -> Desktop 2 Kolom) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Kolom Informasi Alamat & Aksi Cepat (5 Kolom Desktop) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE6E9] shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Alamat Fisik */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#2E2427] uppercase tracking-wider mb-1">
                    Alamat Workshop
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">{fullAddress}</p>
                </div>
              </div>

              {/* Jam Operasional */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#2E2427] uppercase tracking-wider mb-1">
                    Jam Buka Workshop
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">{workshopHours}</p>
                </div>
              </div>

              {/* Informasi Ambil Sendiri */}
              <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] text-xs text-[#2E2427] flex items-start gap-2.5">
                <Navigation className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
                <span>
                  Bagi pembeli di area Padang, Anda dapat memilih metode <strong>Ambil Sendiri</strong> saat konfirmasi
                  pesanan untuk menghemat biaya pengiriman.
                </span>
              </div>
            </div>

            {/* 3 Tombol Aksi Terpadu (Salin Alamat, Buka Google Maps, Konfirmasi via WA) */}
            <div className="mt-8 pt-6 border-t border-[#EFE6E9] space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-[#2E2427] bg-[#FFF9F5] hover:bg-[#FBF0F2] border border-[#EFE6E9] active:scale-[0.98] transition-all cursor-pointer min-h-[44px]"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#137333]" />
                      <span className="text-[#137333]">Alamat Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#6E6266]" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all shadow-xs min-h-[44px]"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <a
                href={waVisitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-[#1B643A] bg-[#EBF7EE] hover:bg-[#DDF2E2] border border-[#CEEAD6] active:scale-[0.98] transition-all min-h-[44px]"
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                <span>Konfirmasi Rencana Kunjungan via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Kolom Peta Google Maps Interaktif (7 Kolom Desktop) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EFE6E9] shadow-xs overflow-hidden min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] relative">
            <iframe
              src={mapsEmbedUrl}
              title="Peta Lokasi Workshop Shafina Craft Padang"
              className="w-full h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
