import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Clock, Sparkles, ArrowRight } from "lucide-react";

// Langkah 1: Data langkah pemesanan untuk Mode Ready Stock (3 Langkah)
const READY_STOCK_STEPS = [
  {
    stepNumber: "01",
    title: "Pilih Karya di Etalase",
    description:
      "Temukan produk rajutan atau aksesoris fisik yang berstatus Ready Stock di etalase katalog dengan harga pasti dan stok yang siap kirim.",
  },
  {
    stepNumber: "02",
    title: "Pembayaran Lunas 100%",
    description:
      "Tanpa sistem uang muka (DP). Anda cukup melakukan transfer lunas 100% ke rekening resmi toko dan melakukan konfirmasi via WhatsApp.",
  },
  {
    stepNumber: "03",
    title: "Langsung Dikemas & Dikirim",
    description:
      "Pesanan segera dikemas rapi pada hari yang sama. Nikmati fasilitas Gratis Ongkir se-Kota Padang atau kurir ekspedisi ke seluruh Indonesia.",
  },
];

// Langkah 2: Data langkah pemesanan untuk Mode Custom Pre-Order (4 Langkah)
const CUSTOM_PO_STEPS = [
  {
    stepNumber: "01",
    title: "Tentukan Desain & Model",
    description:
      "Pilih model dari katalog kriya kami atau bawa foto referensi model sendiri dari Pinterest maupun Instagram melalui fitur konsultasi custom.",
  },
  {
    stepNumber: "02",
    title: "Personalisasi Warna & Nama",
    description:
      "Tentukan kombinasi warna benang pastel favorit Anda, ukuran tali, hingga tambahan bordir inisial nama untuk sentuhan kriya yang bermakna.",
  },
  {
    stepNumber: "03",
    title: "Konfirmasi Harga & DP 20%",
    description:
      "Admin mengonfirmasi rincian biaya dan estimasi waktu. Cukup bayar Down Payment (DP) minimal 20% sebagai tanda jadi komitmen antrean pengerjaan.",
  },
  {
    stepNumber: "04",
    title: "Dirajut Khusus & Pelunasan",
    description:
      "Karya Anda dirajut manual dengan teliti (~14-30 hari). Sisa pelunasan (80%) diselesaikan setelah pesanan selesai dan siap dikirimkan.",
  },
];

// Langkah 3: Komponen seksi tab interaktif alur pemesanan (HowToOrderSection) ala RajutKita
export default function HowToOrderSection({ onOpenCustomModal, settings = null }) {
  const [activeTab, setActiveTab] = useState("ready"); // "ready" | "po"

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white border-b border-[#EFE6E9]/60">
      <div className="max-w-6xl mx-auto">
        {/* Header Seksi Bersih Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11 */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
            {settings?.how_to_order_title || "Cara Pemesanan & Alur Kustomisasi"}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E6266] leading-relaxed">
            {settings?.how_to_order_subtitle || "Pilih jalur pemesanan yang paling sesuai dengan kebutuhan Anda: beli cepat karya siap kirim atau pesan rajutan custom sesuai imajinasi Anda."}
          </p>

          {/* Tab Pengalih Mode Interaktif (Ready Stock vs Custom PO) */}
          <div className="mt-6 sm:mt-8 inline-flex p-1.5 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab("ready")}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${activeTab === "ready"
                  ? "bg-white text-[#B84A5E] shadow-xs border border-[#F3D9DE]"
                  : "text-[#6E6266] hover:text-[#2E2427]"
                }`}
            >
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E]" />
              <span>Beli Ready Stock (Langsung Kirim)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("po")}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${activeTab === "po"
                  ? "bg-white text-[#B84A5E] shadow-xs border border-[#F3D9DE]"
                  : "text-[#6E6266] hover:text-[#2E2427]"
                }`}
            >
              <Clock className="w-4 h-4 text-[#B84A5E]" />
              <span>Pesan Custom PO (Wajib DP 20%)</span>
            </button>
          </div>
        </div>

        {/* Konten Langkah Pemesanan Beranimasi Pegas Lembut */}
        <AnimatePresence mode="wait">
          {activeTab === "ready" ? (
            <motion.div
              key="tab-ready"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {READY_STOCK_STEPS.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="bg-[#FFF9F5]/70 rounded-2xl p-6 sm:p-7 border border-[#EFE6E9] relative flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#E89BA7] opacity-80 block mb-2">
                        {step.stepNumber}
                      </span>
                      <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Catatan Ringkas Pembayaran Ready Stock */}
              <div className="bg-[#FAF6F7] rounded-2xl p-4 sm:p-5 border border-[#F3D9DE] text-center text-xs sm:text-sm text-[#6E6266]">
                <strong className="text-[#B84A5E] font-semibold">Aturan Ready Stock:</strong> Pembayaran lunas 100% di awal tanpa skema DP. Produk langsung dikemas dan dikirim dari workshop Padang.
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tab-po"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {CUSTOM_PO_STEPS.map((step) => (
                  <div
                    key={step.stepNumber}
                    className="bg-[#FFF9F5]/70 rounded-2xl p-6 sm:p-7 border border-[#EFE6E9] relative flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#E89BA7] opacity-80 block mb-2">
                        {step.stepNumber}
                      </span>
                      <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427] mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Banner Aksi Cepat Konsultasi Desain Custom */}
              <div className="bg-[#FAF6F7] rounded-2xl p-5 sm:p-6 border border-[#F3D9DE] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                    Punya Inspirasi Desain Sendiri dari Pinterest atau Instagram?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6E6266]">
                    Kirimkan foto referensi Anda. Kami akan hitungkan estimasi biaya dan durasi pembuatan secara transparan.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenCustomModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#A03C4F] active:scale-[0.98] transition-all cursor-pointer shadow-xs shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Konsultasi Desain Custom</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
