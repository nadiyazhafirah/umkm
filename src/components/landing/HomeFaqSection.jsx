import { useState, useEffect, useId } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { getFaqs } from "../../lib/supabase/faqs";

/**
 * Seksi Beranda: Tanya Jawab Ringkas (HomeFaqSection)
 * Menampilkan 3 FAQ teratas yang aktif dari tabel Supabase `faqs` (AGENTS.md Aturan 12: tanpa FAQ hardcoded)
 * dan tautan ke halaman ketentuan lengkap (/ketentuan).
 */
export default function HomeFaqSection({ settings = null }) {
  const baseId = useId();
  const [faqs, setFaqs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openFaqId, setOpenFaqId] = useState(null);

  // Langkah 1: Ambil 3 FAQ aktif teratas berdasarkan display_order
  useEffect(() => {
    let ignore = false;

    async function loadFaqs() {
      try {
        const data = await getFaqs(true);
        if (!ignore && Array.isArray(data)) {
          const topFaqs = data.slice(0, 3);
          setFaqs(topFaqs);
          setOpenFaqId(topFaqs[0]?.id ?? null);
        }
      } catch (error) {
        console.error("[HomeFaqSection] Gagal memuat FAQ beranda:", {
          errorMessage: error?.message,
          errorStack: error?.stack,
        });
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadFaqs();
    return () => {
      ignore = true;
    };
  }, []);

  function toggleFaq(id) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq-preview" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-[#FFF9F5]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug text-balance">
            {settings?.faq_title || "Pertanyaan yang Sering Diajukan"}
          </h2>
          <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed">
            {settings?.faq_subtitle || "Jawaban singkat soal DP, lama pengerjaan, dan ongkos kirim."}
          </p>
          <Link
            to="/ketentuan"
            className="group mt-4 inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-[#B84A5E] hover:text-[#9A3849] transition-colors"
          >
            <span>Baca semua ketentuan</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="lg:col-span-8">
          {isLoading ? (
            <div className="space-y-3" aria-hidden="true">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-16 rounded-2xl bg-white border border-[#EFE6E9] animate-pulse" />
              ))}
            </div>
          ) : faqs.length === 0 ? (
            /* Bila FAQ belum ada atau gagal dimuat, arahkan ke halaman ketentuan (tanpa teks karangan) */
            <div className="rounded-2xl bg-white border border-[#EFE6E9] p-6">
              <p className="text-sm md:text-[15px] text-[#5E5256] leading-relaxed">
                Ringkasan tanya jawab belum bisa ditampilkan di sini. Seluruh aturan DP, durasi pengerjaan, dan
                ongkos kirim tersedia di halaman ketentuan.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#EFE6E9] border-y border-[#EFE6E9]">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `${baseId}-panel-${faq.id}`;
                const buttonId = `${baseId}-button-${faq.id}`;

                return (
                  <div key={faq.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full min-h-14 py-4 text-left flex items-center justify-between gap-4 cursor-pointer rounded-lg"
                      >
                        <span className="text-[15px] md:text-base lg:text-lg font-semibold text-[#2E2427] leading-snug">
                          {faq.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-5 h-5 shrink-0 text-[#B84A5E] transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ type: "spring", damping: 25, stiffness: 300 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-xl">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
