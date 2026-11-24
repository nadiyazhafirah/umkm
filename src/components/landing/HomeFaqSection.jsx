import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react";
import { getFaqs } from "../../lib/supabase/faqs";

// Fallback 3 FAQ paling krusial untuk calon pembeli di Beranda
const DEFAULT_HOME_FAQS = [
  {
    id: "home-faq-1",
    question: "Berapa minimal pembayaran Down Payment (DP) untuk pesanan custom?",
    answer:
      "Untuk pesanan kriya custom (Pre-Order), DP minimal adalah 20% dari total estimasi sebagai komitmen bahan baku. Sisa 80% dilunasi setelah karya selesai dibuat sebelum dikirim. Untuk produk Ready Stock, pembayaran langsung lunas 100% tanpa DP.",
  },
  {
    id: "home-faq-2",
    question: "Berapa lama standar waktu pengerjaan kriya rajutan tangan?",
    answer:
      "Karya rajutan handmade membutuhkan estimasi pengerjaan standar sekitar 1 bulan (30 hari) karena dirajut simpul demi simpul secara manual. Untuk souvenir dan aksesoris harian, durasi pengerjaan berkisar antara 1 hingga 2 minggu.",
  },
  {
    id: "home-faq-3",
    question: "Bagaimana ketentuan ongkos kirim untuk wilayah Kota Padang?",
    answer:
      "Pengiriman di sekitaran Kota Padang GRATIS ONGKIR! Anda dapat memilih untuk diantar langsung ke alamat tujuan atau mengambil sendiri (self pick-up) ke workshop kami di Jl. Alai Parak Kopi No. 14, Padang Utara.",
  },
];

/**
 * Seksi Bab 7 Beranda: Menjawab Keraguan Instan (HomeFaqSection)
 * Menampilkan Top 3 pertanyaan paling krusial dengan accordion interaktif
 * dan tombol tautan ke halaman ketentuan lengkap (/ketentuan).
 */
export default function HomeFaqSection({ settings = null }) {
  const [faqs, setFaqs] = useState(DEFAULT_HOME_FAQS);
  const [openFaqId, setOpenFaqId] = useState(DEFAULT_HOME_FAQS[0].id);

  // Langkah 1: Ambil data FAQ dinamis dari Supabase (ambil 3 teratas yang aktif)
  useEffect(() => {
    let ignore = false;

    async function loadFaqs() {
      try {
        const data = await getFaqs(true);
        if (!ignore && Array.isArray(data) && data.length > 0) {
          // Ambil maksimal 3 item teratas berdasarkan urutan display_order
          setFaqs(data.slice(0, 3));
          setOpenFaqId(data[0].id);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[HomeFaqSection] Memakai fallback FAQ beranda:", error);
        }
      }
    }

    loadFaqs();

    return () => {
      ignore = true;
    };
  }, []);

  // Handler toggle buka/tutup accordion
  function toggleFaq(id) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq-preview" className="py-14 sm:py-20 bg-[#FFF9F5] border-b border-[#EFE6E9]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Header Seksi Bersih (Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11) */}
          <div className="text-center space-y-2.5">
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              {settings?.faq_title || "Pertanyaan yang Sering Diajukan"}
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed max-w-xl mx-auto">
              {settings?.faq_subtitle || "Jawaban cepat seputar komitmen DP minimal 20%, estimasi waktu pembuatan rajutan rapi, serta fasilitas gratis ongkir wilayah Padang."}
            </p>
          </div>

          {/* Daftar Top 3 Accordion FAQ */}
          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${isOpen
                      ? "border-[#B84A5E]/40 bg-white shadow-xs"
                      : "border-[#EFE6E9] bg-white/70 hover:bg-white hover:border-[#F3D9DE]"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-[#FBF0F2] text-[#B84A5E]" : "bg-[#FAF6F7] text-[#8C8084]"
                          }`}
                      >
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm lg:text-base font-bold text-[#2E2427] leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-250 ${isOpen ? "bg-[#FBF0F2] text-[#B84A5E] rotate-180" : "text-[#8C8084]"
                        }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 pl-14">
                          <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed border-t border-[#F3E8EB] pt-3">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Tombol Tautan ke Halaman Ketentuan Lengkap */}
          <div className="text-center pt-2">
            <Link
              to="/ketentuan"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#B84A5E] text-xs sm:text-sm font-semibold border border-[#F3D9DE] shadow-2xs hover:shadow-xs transition-all duration-200"
            >
              <span>Pelajari Seluruh Ketentuan &amp; Tanya Jawab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
