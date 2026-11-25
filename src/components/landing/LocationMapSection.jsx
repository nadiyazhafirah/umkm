import { useState } from "react";
import { MapPin, Clock, Copy, Check, ExternalLink, Navigation } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsappUrl } from "../../lib/utils/whatsapp";

// Langkah 0: Ambil URL dari kode embed Google Maps (admin kadang menempel tag <iframe> utuh)
function sanitizeEmbedUrl(rawUrl) {
  if (!rawUrl) return "";
  const match = rawUrl.match(/src=["']([^"']+)["']/i);
  return match ? match[1] : rawUrl.trim();
}

/**
 * Seksi Workshop Fisik & Peta (LocationMapSection)
 * Semua data (alamat, jam, Maps, WhatsApp) dibaca dari Pengaturan Usaha. Tidak ada nilai cadangan di kode,
 * sehingga perubahan alamat oleh admin langsung berlaku di seluruh halaman.
 */
export default function LocationMapSection({ settings, isLoading = false }) {
  const [copyState, setCopyState] = useState("idle"); // "idle" | "copied" | "failed"

  const fullAddress = settings?.full_address?.trim() || "";
  const workshopHours = settings?.workshop_hours?.trim() || "";
  const mapsUrl = settings?.google_maps_url?.trim() || "";
  const mapsEmbedUrl = sanitizeEmbedUrl(settings?.google_maps_embed_url);
  const waVisitUrl = buildWhatsappUrl(
    settings?.whatsapp_number,
    `Halo Shafina Craft, saya ingin berkunjung ke workshop${fullAddress ? ` di ${fullAddress}` : ""}. Kapan waktu yang pas?`
  );

  // Langkah 1: Salin alamat dengan umpan balik yang jelas, termasuk saat gagal
  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopyState("copied");
    } catch (error) {
      console.error("[LocationMapSection.handleCopyAddress] Gagal menyalin alamat:", {
        errorMessage: error?.message,
        errorStack: error?.stack,
      });
      setCopyState("failed");
    } finally {
      setTimeout(() => setCopyState("idle"), 2500);
    }
  }

  return (
    <section id="location" aria-labelledby="location-title" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-[#FFF9F5]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-8">
          <h2 id="location-title" className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold text-[#2E2427] leading-snug text-balance">
            Workshop Kami di Padang
          </h2>
          <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed text-pretty">
            Lihat contoh karya, diskusikan souvenir acara, atau ambil pesanan sendiri.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Kolom detail & aksi */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-5 md:p-7 flex flex-col">
            {isLoading ? (
              <div className="space-y-3" aria-hidden="true">
                <div className="h-4 w-1/3 rounded bg-[#F5EDF0] animate-pulse" />
                <div className="h-4 w-full rounded bg-[#F5EDF0] animate-pulse" />
                <div className="h-4 w-2/3 rounded bg-[#F5EDF0] animate-pulse" />
              </div>
            ) : (
              <dl className="space-y-5 text-sm md:text-[15px]">
                {fullAddress && (
                  <div className="flex gap-3">
                    <dt className="shrink-0">
                      <MapPin className="w-5 h-5 mt-0.5 text-[#B84A5E]" aria-hidden="true" />
                      <span className="sr-only">Alamat workshop</span>
                    </dt>
                    <dd className="text-[#2E2427] leading-relaxed">{fullAddress}</dd>
                  </div>
                )}
                {workshopHours && (
                  <div className="flex gap-3">
                    <dt className="shrink-0">
                      <Clock className="w-5 h-5 mt-0.5 text-[#B84A5E]" aria-hidden="true" />
                      <span className="sr-only">Jam buka</span>
                    </dt>
                    <dd className="text-[#2E2427] leading-relaxed">{workshopHours}</dd>
                  </div>
                )}
                <div className="flex gap-3">
                  <dt className="shrink-0">
                    <Navigation className="w-5 h-5 mt-0.5 text-[#B84A5E]" aria-hidden="true" />
                    <span className="sr-only">Pengambilan pesanan</span>
                  </dt>
                  <dd className="text-[#5E5256] leading-relaxed">
                    Pengiriman di Kota Padang gratis, baik diantar ke alamat maupun diambil sendiri di workshop.
                  </dd>
                </div>
                {!fullAddress && !workshopHours && (
                  <p className="text-[#5E5256]">Detail alamat dan jam buka akan dikirim admin saat Anda mengatur kunjungan.</p>
                )}
              </dl>
            )}

            <div className="mt-6 pt-6 border-t border-[#EFE6E9] flex flex-col gap-2.5">
              {waVisitUrl && (
                <a
                  href={waVisitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl text-sm lg:text-base font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>Atur Jadwal Kunjungan</span>
                </a>
              )}
              <div className="flex flex-col sm:flex-row gap-2.5">
                {mapsUrl && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl text-sm font-semibold text-[#2E2427] bg-white hover:bg-[#FBF0F2] border border-[#E3D5DA] transition-colors"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {fullAddress && (
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl text-sm font-semibold text-[#2E2427] bg-white hover:bg-[#FBF0F2] border border-[#E3D5DA] transition-colors cursor-pointer"
                  >
                    {copyState === "copied" ? (
                      <>
                        <Check className="w-4 h-4 text-[#256B29]" />
                        <span>Alamat tersalin</span>
                      </>
                    ) : copyState === "failed" ? (
                      <span className="text-[#9A3849]">Gagal menyalin, salin manual</span>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                )}
              </div>
              <p className="sr-only" aria-live="polite">
                {copyState === "copied" ? "Alamat tersalin" : copyState === "failed" ? "Gagal menyalin alamat" : ""}
              </p>
            </div>
          </div>

          {/* Kolom peta: lapisan cadangan tetap terbaca bila iframe gagal dimuat atau diblokir */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-[#F5EDF0] min-h-80 md:min-h-96">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <MapPin className="w-8 h-8 text-[#B84A5E]" aria-hidden="true" />
              <p className="mt-2 text-sm text-[#5E5256] max-w-xs">{fullAddress || "Peta lokasi workshop"}</p>
              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center min-h-11 text-sm font-semibold text-[#9A3849] underline underline-offset-4"
                >
                  Buka di Google Maps
                </a>
              )}
            </div>
            {mapsEmbedUrl && (
              <iframe
                src={mapsEmbedUrl}
                title="Peta lokasi workshop Shafina Craft"
                className="relative w-full h-full min-h-80 md:min-h-96 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
