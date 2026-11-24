import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowRight, Store, HeartHandshake, ExternalLink, Navigation } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

/**
 * Seksi Bab 6 Beranda: Sosok di Balik Karya & Rumah Studio (HomeStudioSection)
 * Menampilkan informasi workshop fisik Padang, jam operasional,
 * opsi self pick-up gratis, tautan langsung ke Google Maps, serta tautan ke halaman profil lengkap (/tentang).
 */
export default function HomeStudioSection({ settings }) {
  const fullAddress =
    settings?.full_address || "Alamat workshop dapat diatur melalui menu Pengaturan Usaha di dashboard admin.";
  const workshopHours =
    settings?.workshop_hours || "Senin - Sabtu (Konfirmasi melalui WhatsApp)";
  const mapsUrl = settings?.google_maps_url || "";
  const rawPhone = settings?.whatsapp_number || "";
  const cleanPhone = rawPhone.replace(/\D/g, "");

  const waVisitUrl = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        "Halo Shafina Craft, saya ingin berkunjung ke workshop kriya di Padang."
      )}`
    : "#";

  return (
    <section id="studio-preview" className="py-14 sm:py-20 bg-white border-t border-[#EFE6E9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header Seksi Bersih (Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11) */}
          <div className="text-center space-y-2.5 mb-8 sm:mb-10">
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              {settings?.studio_section_title || "Kunjungi Studio Kami di Kota Padang"}
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed max-w-xl mx-auto">
              {settings?.studio_section_subtitle || "Melihat langsung sampel serat benang rajut, berdiskusi mengenai souvenir pernikahan, atau mengambil pesanan secara mandiri tanpa biaya kirim."}
            </p>
          </div>

          {/* Kartu Workshop Studio Padang */}
          <div className="bg-[#FFF9F5] rounded-3xl border border-[#F3D9DE] p-6 sm:p-10 shadow-xs space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              {/* Kolom Kiri: Rincian Alamat & Jam Buka */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#B84A5E] text-xs font-semibold border border-[#F3D9DE] shadow-2xs">
                  <Store className="w-3.5 h-3.5" />
                  <span>Workshop Fisik Shafina Craft</span>
                </div>

                <div className="space-y-3">
                  {/* Blok Alamat Interaktif ke Google Maps */}
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-2.5 -mx-2.5 rounded-2xl hover:bg-white/80 transition-all group cursor-pointer border border-transparent hover:border-[#F3D9DE]"
                    title="Klik untuk membuka lokasi di Google Maps"
                  >
                    <div className="w-8 h-8 rounded-xl bg-white border border-[#F3D9DE] group-hover:border-[#B84A5E]/50 flex items-center justify-center text-[#B84A5E] shrink-0 mt-0.5 shadow-2xs transition-colors">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="block text-xs font-bold text-[#2E2427] group-hover:text-[#B84A5E] uppercase tracking-wider transition-colors">
                          Alamat Studio
                        </span>
                        <ExternalLink className="w-3 h-3 text-[#B84A5E] opacity-70 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed mt-0.5">
                        {fullAddress}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 px-2.5 py-1 -mx-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E] shrink-0 mt-0.5 shadow-2xs">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider">
                        Jam Buka Operasional
                      </span>
                      <p className="text-xs sm:text-sm text-[#6E6266] mt-0.5">
                        {workshopHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: 2 Keuntungan Kunjungan Langsung */}
              <div className="bg-white rounded-2xl p-5 border border-[#EFE6E9] space-y-3.5 shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#B84A5E]">
                  <HeartHandshake className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Keuntungan Datang Langsung
                  </span>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-[#B84A5E] font-bold">1.</span>
                    <span>
                      <strong>Ambil Sendiri Gratis Ongkir:</strong> Bebas biaya kirim untuk seluruh pesanan kriya yang diambil langsung ke workshop.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#B84A5E] font-bold">2.</span>
                    <span>
                      <strong>Sentuh Sampel Benang:</strong> Pastikan kelembutan serat benang katun susu dan kecocokan warna pastel sebelum memesan.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Baris Tombol Aksi Bawah: WA, Google Maps & Link Tentang */}
            <div className="pt-4 border-t border-[#F3D9DE] flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5">
                <a
                  href={waVisitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-xs font-semibold border border-[#E0D4D8] transition-colors"
                >
                  <FaWhatsapp className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Konfirmasi Rencana Kunjungan</span>
                </a>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF9F5] hover:bg-[#FBF0F2] text-[#B84A5E] text-xs font-semibold border border-[#F3D9DE] transition-colors shadow-2xs"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Buka di Google Maps</span>
                </a>
              </div>

              <Link
                to="/tentang"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors shrink-0"
              >
                <span>Pelajari Kisah Studio &amp; Lokasi Lengkap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
