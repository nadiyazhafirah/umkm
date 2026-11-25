import { Link } from "react-router-dom";
import { MapPin, Clock, Navigation, ArrowRight, Store, Hand } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsappUrl } from "../../lib/utils/whatsapp";

/**
 * Seksi Beranda: Workshop Studio Padang (HomeStudioSection)
 * Hanya menampilkan data yang benar-benar diisi admin (alamat, jam buka, Maps, WhatsApp).
 * Tidak ada teks petunjuk admin yang bocor ke pembeli.
 */
export default function HomeStudioSection({ settings, isLoading = false }) {
  // Langkah 1: Baca data workshop dari Pengaturan Usaha tanpa teks cadangan karangan
  const fullAddress = settings?.full_address?.trim() || "";
  const workshopHours = settings?.workshop_hours?.trim() || "";
  const mapsUrl = settings?.google_maps_url?.trim() || "";
  const waVisitUrl = buildWhatsappUrl(
    settings?.whatsapp_number,
    "Halo Shafina Craft, saya ingin berkunjung ke workshop. Kapan waktu yang pas?"
  );

  return (
    <section id="studio-preview" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug text-balance">
            {settings?.studio_section_title || "Kunjungi Workshop Kami di Padang"}
          </h2>
          <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-prose">
            {settings?.studio_section_subtitle ||
              "Pegang langsung sampel benang, diskusikan souvenir acara, atau ambil pesanan sendiri tanpa ongkos kirim."}
          </p>

          <ul className="mt-6 space-y-3">
            <li className="flex gap-3">
              <Hand className="w-5 h-5 mt-0.5 shrink-0 text-[#B84A5E]" aria-hidden="true" />
              <p className="text-sm md:text-[15px] text-[#5E5256] leading-relaxed">
                <strong className="font-semibold text-[#2E2427]">Sentuh sampel benang</strong> dan cocokkan warna sebelum
                memesan.
              </p>
            </li>
            <li className="flex gap-3">
              <Store className="w-5 h-5 mt-0.5 shrink-0 text-[#B84A5E]" aria-hidden="true" />
              <p className="text-sm md:text-[15px] text-[#5E5256] leading-relaxed">
                <strong className="font-semibold text-[#2E2427]">Ambil sendiri, gratis ongkir</strong> untuk semua
                pesanan.
              </p>
            </li>
          </ul>
        </div>

        {/* Langkah 2: Kartu detail workshop (satu lapis, tanpa kartu bertumpuk) */}
        <div className="lg:col-span-6 rounded-3xl bg-[#FFF9F5] border border-[#F3D9DE] p-5 md:p-7">
          {isLoading ? (
            <div className="space-y-3" aria-hidden="true">
              <div className="h-4 w-1/3 rounded bg-[#F5EDF0] animate-pulse" />
              <div className="h-4 w-full rounded bg-[#F5EDF0] animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-[#F5EDF0] animate-pulse" />
            </div>
          ) : (
            <dl className="space-y-4">
              {fullAddress && (
                <div className="flex gap-3">
                  <dt className="shrink-0">
                    <MapPin className="w-5 h-5 mt-0.5 text-[#B84A5E]" aria-hidden="true" />
                    <span className="sr-only">Alamat workshop</span>
                  </dt>
                  <dd className="text-sm md:text-[15px] text-[#2E2427] leading-relaxed">{fullAddress}</dd>
                </div>
              )}
              {workshopHours && (
                <div className="flex gap-3">
                  <dt className="shrink-0">
                    <Clock className="w-5 h-5 mt-0.5 text-[#B84A5E]" aria-hidden="true" />
                    <span className="sr-only">Jam buka</span>
                  </dt>
                  <dd className="text-sm md:text-[15px] text-[#2E2427] leading-relaxed">{workshopHours}</dd>
                </div>
              )}
              {!fullAddress && !workshopHours && (
                <p className="text-sm md:text-[15px] text-[#5E5256] leading-relaxed">
                  Detail alamat dan jam buka akan dikirimkan admin saat Anda mengonfirmasi kunjungan.
                </p>
              )}
            </dl>
          )}

          {/* Langkah 3: Aksi. Tombol utama adalah konfirmasi kunjungan via WhatsApp */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            {waVisitUrl && (
              <a
                href={waVisitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm lg:text-base font-semibold transition-colors"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>Atur Jadwal Kunjungan</span>
              </a>
            )}
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] border border-[#E3D5DA] text-sm lg:text-base font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#B84A5E]" />
                <span>Buka Google Maps</span>
              </a>
            )}
          </div>

          <Link
            to="/tentang"
            className="group mt-4 inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-[#B84A5E] hover:text-[#9A3849] transition-colors"
          >
            <span>Kenali kisah studio kami</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
