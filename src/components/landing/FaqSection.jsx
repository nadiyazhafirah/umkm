import { useState, useEffect, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { getFaqs } from "../../lib/supabase/faqs";

/**
 * Seksi Tanya Jawab (FAQ) berformat accordion fokus tunggal
 * Data dinamis dari tabel Supabase `faqs` (AGENTS.md Aturan 12).
 * Prop `standalone` = true membungkusnya sebagai <section> sendiri; false untuk disisipkan di halaman /ketentuan.
 */
export default function FaqSection({ standalone = true, className = "" }) {
  const baseId = useId();
  const [faqs, setFaqs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(null);

  // Langkah 1: Ambil FAQ aktif dari Supabase
  useEffect(() => {
    let ignore = false;

    async function fetchFaqs() {
      try {
        const data = await getFaqs(true);
        if (!ignore) {
          const list = Array.isArray(data) ? data : [];
          setFaqs(list);
          setOpenFaqId(list[0]?.id ?? null);
        }
      } catch (error) {
        console.error("[FaqSection] Gagal memuat daftar FAQ:", {
          errorMessage: error?.message,
          errorStack: error?.stack,
        });
        if (!ignore) setHasError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchFaqs();
    return () => {
      ignore = true;
    };
  }, []);

  function toggleFaq(id) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  // Langkah 2: Tanpa FAQ aktif dan tanpa error, seksi tidak perlu tampil
  if (!isLoading && !hasError && faqs.length === 0) return null;

  const faqContent = (
    <div className="max-w-3xl">
      <h2
        id={`${baseId}-title`}
        className="font-serif-heading text-xl md:text-[22px] lg:text-2xl font-semibold text-[#2E2427] text-balance"
      >
        Pertanyaan yang sering diajukan
      </h2>

      {isLoading ? (
        <div className="mt-4 space-y-2" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-14 rounded-lg bg-[#F5EDF0] animate-pulse" />
          ))}
        </div>
      ) : hasError ? (
        <p role="alert" className="mt-3 text-sm md:text-[15px] text-[#5E5256] leading-relaxed">
          Maaf, daftar tanya jawab belum berhasil dimuat. Silakan muat ulang halaman, atau tanyakan langsung lewat
          WhatsApp.
        </p>
      ) : (
        <div className="mt-4 divide-y divide-[#EFE6E9] border-y border-[#EFE6E9]">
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
                      className={`w-5 h-5 shrink-0 text-[#B84A5E] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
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
                      <p className="pb-5 pr-8 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-xl whitespace-pre-line text-pretty">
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
  );

  if (!standalone) {
    return (
      <section id="faqs" aria-labelledby={`${baseId}-title`} className={className}>
        {faqContent}
      </section>
    );
  }

  return (
    <section id="faqs" aria-labelledby={`${baseId}-title`} className={`py-12 md:py-16 lg:py-20 bg-white ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">{faqContent}</div>
    </section>
  );
}
