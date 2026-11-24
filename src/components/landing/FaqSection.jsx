import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { getFaqs } from "../../lib/supabase/faqs";

/**
 * Komponen Seksi Tanya Jawab Umum (FAQ) berformat accordion interaktif
 * Mengambil data dinamis dari tabel Supabase `faqs` dan mendukung mode fokus tunggal (Single-Expand).
 * Mendukung prop `standalone` untuk fleksibilitas pemakaian di landing page maupun halaman /ketentuan.
 */
export default function FaqSection({ standalone = true, className = "" }) {
  const [faqs, setFaqs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openFaqId, setOpenFaqId] = useState(null);

  // Langkah 1.1: Ambil data FAQ aktif dari database Supabase
  useEffect(() => {
    let ignore = false;

    async function fetchFaqs() {
      try {
        const data = await getFaqs(true);
        if (!ignore) {
          setFaqs(data);
          // Buka butir pertama secara default jika ada data
          if (data.length > 0) {
            setOpenFaqId(data[0].id);
          }
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[FaqSection] Gagal memuat daftar FAQ:", error);
          setIsLoading(false);
        }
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

  if (!isLoading && faqs.length === 0) {
    return null;
  }

  const faqContent = (
    <div className="max-w-3xl mx-auto">
      {/* Header Seksi Bersih (Tanpa Badge Dekoratif Judul Sesuai Aturan AGENTS.md Rule 11) */}
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
        <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug mb-2 sm:mb-3">
          Pertanyaan yang Sering Diajukan
        </h2>
        <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed">
          Temukan jawaban cepat seputar pemesanan kriya rajutan, skema pembayaran DP, dan ketentuan pengiriman.
        </p>
      </div>

      {/* Daftar Accordion FAQ */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] animate-pulse space-y-2"
            >
              <div className="h-4 bg-[#FBF0F2] rounded-md w-3/4" />
              <div className="h-3 bg-[#FBF0F2] rounded-md w-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[#B84A5E]/40 bg-[#FFF9F5] shadow-xs"
                    : "border-[#EFE6E9] bg-white hover:border-[#F3D9DE]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                >
                  <span className="text-sm sm:text-base font-bold text-[#2E2427] leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-250 ${
                      isOpen
                        ? "bg-[#FBF0F2] text-[#B84A5E] rotate-180"
                        : "bg-[#FFF9F5] text-[#6E6266]"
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
                      className="overflow-hidden border-t border-[#EFE6E9]/60"
                    >
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2.5 text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                        <p className="whitespace-pre-line">{faq.answer}</p>
                      </div>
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
    return <div className={`w-full ${className}`}>{faqContent}</div>;
  }

  return (
    <section id="faqs" className={`py-12 sm:py-16 lg:py-20 bg-white border-b border-[#EFE6E9] ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {faqContent}
      </div>
    </section>
  );
}
