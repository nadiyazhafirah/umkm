import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";
import { formatPoDurationRange } from "../../lib/utils/productMeta";

// Langkah 1: Langkah pemesanan Ready Stock (3 langkah)
const READY_STOCK_STEPS = [
  {
    title: "Pilih karya berstatus Ready Stock",
    description: "Harga sudah pasti dan barang siap dikirim dari workshop.",
  },
  {
    title: "Bayar lunas 100%, tanpa DP",
    description: "Transfer ke rekening resmi toko, lalu konfirmasi lewat WhatsApp.",
  },
  {
    title: "Dikemas dan dikirim",
    description:
      "Gratis ongkir di Kota Padang (diantar atau ambil di workshop). Luar Padang dikirim via ekspedisi, ongkir ditanggung pembeli.",
  },
];

// Langkah 2: Langkah pemesanan Custom Pre-Order (4 langkah). Durasi diisi dinamis dari subkategori.
function buildCustomPoSteps(durationText) {
  return [
    {
      title: "Tentukan model",
      description: "Pilih dari katalog, atau kirim foto referensi dari Pinterest maupun Instagram.",
    },
    {
      title: "Atur warna dan nama",
      description: "Pilih warna benang, ukuran tali, hingga inisial nama yang dibordir.",
    },
    {
      title: "Konfirmasi harga, bayar DP 20%",
      description: "Admin mengirim rincian biaya. DP minimal 20% menjadi tanda jadi antrean pengerjaan.",
    },
    {
      title: "Dirajut, lalu pelunasan 80%",
      description: `Waktu pengerjaan ${durationText}. Sisa 80% dibayar setelah karya selesai, sebelum dikirim.`,
    },
  ];
}

const TABS = [
  { id: "ready", label: "Ready Stock", hint: "Lunas, langsung kirim" },
  { id: "po", label: "Custom PO", hint: "DP 20%, dibuatkan khusus" },
];

// Langkah 3: Daftar langkah bernomor (urutan memang informasi penting di sini)
function StepList({ steps }) {
  return (
    <ol
      className={`grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 ${
        steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span
            aria-hidden="true"
            className="shrink-0 w-9 h-9 rounded-full border-2 border-[#B84A5E] text-[#9A3849] font-serif-heading font-bold text-base flex items-center justify-center"
          >
            {index + 1}
          </span>
          <div className="pt-1">
            <h3 className="font-serif-heading text-base lg:text-lg font-semibold text-[#2E2427] leading-snug">
              {step.title}
            </h3>
            <p className="mt-1 text-sm md:text-[15px] text-[#5E5256] leading-relaxed max-w-prose">
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Langkah 4: Seksi tab alur pemesanan (pola tab ARIA lengkap dengan navigasi panah keyboard)
export default function HowToOrderSection({ onOpenCustomModal, settings = null, poDurationRange = null }) {
  const [activeTab, setActiveTab] = useState("ready");
  const tabRefs = useRef({});
  const customPoSteps = buildCustomPoSteps(formatPoDurationRange(poDurationRange));

  function handleTabKeyDown(event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextTab = activeTab === "ready" ? "po" : "ready";
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-6 md:mb-8">
          <h2 className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug text-balance">
            {settings?.how_to_order_title || "Cara Memesan"}
          </h2>
          <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed">
            {settings?.how_to_order_subtitle ||
              "Beli yang sudah jadi, atau pesan yang dibuat khusus untuk Anda. Aturannya berbeda, pilih salah satu."}
          </p>
        </div>

        {/* Tab pengalih mode */}
        <div
          role="tablist"
          aria-label="Jenis pemesanan"
          className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] w-full sm:w-auto sm:inline-grid mb-8"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`order-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`order-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={handleTabKeyDown}
                className={`min-h-12 px-4 py-2 rounded-xl text-left transition-colors duration-200 cursor-pointer ${
                  isActive ? "bg-white border border-[#F3D9DE]" : "border border-transparent hover:bg-white/60"
                }`}
              >
                <span className={`block text-sm md:text-base font-semibold ${isActive ? "text-[#9A3849]" : "text-[#2E2427]"}`}>
                  {tab.label}
                </span>
                <span className="block text-xs text-[#5E5256]">{tab.hint}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            role="tabpanel"
            id={`order-panel-${activeTab}`}
            aria-labelledby={`order-tab-${activeTab}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === "ready" ? (
              <StepList steps={READY_STOCK_STEPS} />
            ) : (
              <div className="space-y-8">
                <StepList steps={customPoSteps} />

                {/* Ajakan konsultasi desain custom */}
                <div className="rounded-2xl bg-[#FBF0F2] p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="font-serif-heading text-lg md:text-xl font-semibold text-[#2E2427]">
                      Punya foto model dari Pinterest atau Instagram?
                    </p>
                    <p className="mt-1 text-sm text-[#5E5256]">
                      Kirim fotonya. Admin akan menghitung biaya dan lama pengerjaan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCustomModal}
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-12 rounded-xl text-sm lg:text-base font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer shrink-0"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Konsultasi Desain Custom</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
