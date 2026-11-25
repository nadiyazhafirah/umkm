import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, MessageSquareQuote, RefreshCw } from "lucide-react";
import TestimonialCard from "./TestimonialCard";
import CustomerReviewModal from "./CustomerReviewModal";
import { getTestimonials } from "../../lib/supabase/testimonials";

// Langkah 1: Komponen seksi ulasan pelanggan dengan carousel interaktif & formulir ulasan mandiri
export default function Testimonials({ products = [], settings = null }) {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  // Langkah 1.1: Ambil ulasan aktif (sudah dimoderasi admin) dari Supabase
  useEffect(() => {
    let ignore = false;

    async function fetchTestimonials() {
      try {
        const data = await getTestimonials(true);
        if (!ignore) {
          setTestimonials(Array.isArray(data) ? data : []);
          setHasError(false);
        }
      } catch (error) {
        console.error("[Testimonials] Gagal memuat data testimoni:", {
          errorMessage: error?.message,
          errorStack: error?.stack,
        });
        if (!ignore) setHasError(true);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchTestimonials();
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Langkah 1.2: Auto-play 4 detik; berhenti saat disentuh/difokus atau saat pengguna memilih kurangi gerak
  useEffect(() => {
    if (testimonials.length <= 1 || isPaused || shouldReduceMotion) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length, isPaused, shouldReduceMotion]);

  // Langkah 1.3: Kontrol navigasi slide
  function handlePrev() {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }

  function handleRetry() {
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  }

  // Langkah 1.4: Deteksi geser jempol di layar ponsel
  function handleTouchStart(event) {
    setIsPaused(true);
    touchStartXRef.current = event.targetTouches[0].clientX;
    touchEndXRef.current = event.targetTouches[0].clientX;
  }

  function handleTouchMove(event) {
    touchEndXRef.current = event.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    const delta = touchStartXRef.current - touchEndXRef.current;
    if (delta > 50) handleNext();
    else if (delta < -50) handlePrev();
  }

  const navButtonClass =
    "w-11 h-11 rounded-xl bg-white border border-[#EFE6E9] hover:bg-[#FBF0F2] text-[#2E2427] flex items-center justify-center transition-colors cursor-pointer active:scale-95";

  return (
    <section id="testimonials" className="py-12 md:py-16 lg:py-20 bg-[#FFF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header Seksi Bersih (AGENTS.md Aturan 11) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <h2 className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug text-balance">
              {settings?.testimonials_title || "Cerita & Kepuasan Pelanggan"}
            </h2>
            <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed">
              {settings?.testimonials_subtitle ||
                "Ulasan dari pembeli rajutan dan pemesan souvenir Shafina Craft, ditampilkan setelah dicek admin."}
            </p>
          </div>

          {testimonials.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 min-h-11 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE] text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageSquareQuote className="w-4 h-4" />
                <span>Tulis Ulasan</span>
              </button>

              {testimonials.length > 1 && (
                <>
                  <button type="button" onClick={handlePrev} aria-label="Ulasan sebelumnya" className={navButtonClass}>
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button type="button" onClick={handleNext} aria-label="Ulasan berikutnya" className={navButtonClass}>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-48 rounded-2xl bg-white border border-[#EFE6E9] p-6 animate-pulse">
                <div className="h-4 bg-[#FBF0F2] rounded-md w-1/3 mb-3" />
                <div className="h-3 bg-[#FBF0F2] rounded-md w-full mb-2" />
                <div className="h-3 bg-[#FBF0F2] rounded-md w-4/5" />
              </div>
            ))}
          </div>
        ) : hasError ? (
          /* Langkah 1.5: Gagal dimuat dibedakan dari belum ada ulasan */
          <div role="alert" className="bg-white rounded-2xl border border-[#F3D9DE] p-8 text-center max-w-xl mx-auto">
            <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">Maaf, ulasan belum berhasil dimuat.</p>
            <p className="text-xs md:text-sm text-[#5E5256] mt-1">Periksa koneksi internet Anda, lalu coba lagi.</p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 inline-flex items-center gap-2 px-5 min-h-11 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Coba Lagi</span>
            </button>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EFE6E9] p-8 md:p-12 text-center max-w-xl mx-auto">
            <MessageSquareQuote className="w-8 h-8 text-[#B84A5E] mx-auto mb-3" aria-hidden="true" />
            <h3 className="font-serif-heading text-xl md:text-[22px] font-semibold text-[#2E2427] mb-2">
              Belum ada ulasan yang ditampilkan
            </h3>
            <p className="text-sm text-[#5E5256] leading-relaxed mb-6">
              Sudah pernah memesan? Ceritakan pengalaman Anda untuk membantu pembeli berikutnya.
            </p>
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 min-h-11 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <MessageSquareQuote className="w-4 h-4" />
              <span>Tulis Ulasan Pengalaman</span>
            </button>
          </div>
        ) : (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Ulasan pelanggan"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative"
          >
            {/* Ponsel: satu kartu bergeser */}
            <div className="md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[currentIndex]?.id || currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                >
                  <TestimonialCard testimonial={testimonials[currentIndex]} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tablet & desktop: jumlah kolom menyesuaikan jumlah ulasan asli */}
            {testimonials.length === 1 ? (
              <div className="hidden md:block max-w-md mx-auto">
                <TestimonialCard testimonial={testimonials[0]} />
              </div>
            ) : testimonials.length === 2 ? (
              <div className="hidden md:grid md:grid-cols-2 gap-5 lg:gap-6 max-w-3xl mx-auto">
                {testimonials.map((item) => (
                  <TestimonialCard key={item.id} testimonial={item} />
                ))}
              </div>
            ) : (
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                {[0, 1, 2].map((offset) => {
                  const item = testimonials[(currentIndex + offset) % testimonials.length];
                  if (!item) return null;
                  return <TestimonialCard key={`${item.id}-${offset}`} testimonial={item} />;
                })}
              </div>
            )}

            {/* Titik navigasi: titik kecil, area sentuh 44px */}
            {testimonials.length > 1 && (
              <div className="flex items-center justify-center mt-4 md:mt-6">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Tampilkan ulasan ke-${idx + 1}`}
                    aria-current={currentIndex === idx ? "true" : undefined}
                    className="w-11 h-11 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-2 rounded-full transition-[width,background-color] duration-200 ${
                        currentIndex === idx ? "w-6 bg-[#B84A5E]" : "w-2 bg-[#D9C9CE]"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <CustomerReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        products={products}
      />
    </section>
  );
}
