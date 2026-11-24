import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import TestimonialCard from "./TestimonialCard";
import CustomerReviewModal from "./CustomerReviewModal";
import { getTestimonials } from "../../lib/supabase/testimonials";

// Langkah 1: Komponen seksi ulasan pelanggan dengan Interactive Slide Carousel & formulir testimoni customer
export default function Testimonials({ products = [], settings = null }) {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  // Langkah 1.1: Ambil data ulasan aktif dari database Supabase
  useEffect(() => {
    let ignore = false;

    async function fetchTestimonials() {
      try {
        const data = await getTestimonials(true);
        if (!ignore) {
          setTestimonials(data);
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[Testimonials] Gagal memuat data testimoni:", error);
          setIsLoading(false);
        }
      }
    }

    fetchTestimonials();

    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 1.2: Auto-play carousel setiap 4 detik (dijeda bila cursor aktif atau sentuhan berlangsung)
  useEffect(() => {
    if (testimonials.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length, isPaused]);

  // Langkah 1.3: Kontrol tombol navigasi slide
  function handlePrev() {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }

  // Langkah 1.4: Deteksi swipe sentuhan jari pada layar smartphone
  function handleTouchStart(e) {
    touchStartXRef.current = e.targetTouches[0].clientX;
  }

  function handleTouchMove(e) {
    touchEndXRef.current = e.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    const delta = touchStartXRef.current - touchEndXRef.current;
    if (delta > 50) {
      handleNext();
    } else if (delta < -50) {
      handlePrev();
    }
  }

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20 bg-[#FFF9F5] border-b border-[#EFE6E9]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header Seksi Bersih (Tanpa Badge Dekoratif Judul Sesuai Aturan AGENTS.md) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug mb-2 sm:mb-3">
              {settings?.testimonials_title || "Cerita & Kepuasan Pelanggan"}
            </h2>
            <p className="text-sm sm:text-base text-[#6E6266] leading-relaxed">
              {settings?.testimonials_subtitle || "Ulasan jujur dari para pecinta kriya rajutan dan pemesan souvenir kustom Shafina Craft."}
            </p>
          </div>

          {/* Tombol Aksi Tulis Ulasan & Navigasi Slide */}
          {testimonials.length > 0 && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE] text-xs sm:text-sm font-semibold shadow-2xs transition-all active:scale-95 cursor-pointer"
              >
                <MessageSquareQuote className="w-4 h-4" />
                <span>Tulis Ulasan</span>
              </button>

              {testimonials.length > 1 && (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Ulasan Sebelumnya"
                    className="w-10 h-10 rounded-xl bg-white border border-[#EFE6E9] hover:bg-[#FBF0F2] text-[#2E2427] flex items-center justify-center transition-colors cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Ulasan Berikutnya"
                    className="w-10 h-10 rounded-xl bg-white border border-[#EFE6E9] hover:bg-[#FBF0F2] text-[#2E2427] flex items-center justify-center transition-colors cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Area Carousel Slide */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-48 rounded-2xl bg-white border border-[#EFE6E9] p-6 animate-pulse flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="h-4 bg-[#FBF0F2] rounded-md w-1/3" />
                  <div className="h-3 bg-[#FBF0F2] rounded-md w-full" />
                  <div className="h-3 bg-[#FBF0F2] rounded-md w-4/5" />
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-[#EFE6E9]/50">
                  <div className="w-10 h-10 rounded-full bg-[#FBF0F2]" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3 bg-[#FBF0F2] rounded-md w-1/2" />
                    <div className="h-2 bg-[#FBF0F2] rounded-md w-1/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          /* State Kosong: Menampilkan Ajakan Tulis Ulasan Saat Belum Ada Testimoni */
          <div className="bg-white rounded-2xl border border-[#EFE6E9] p-8 sm:p-12 text-center max-w-xl mx-auto shadow-2xs">
            <div className="w-14 h-14 rounded-2xl bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center mx-auto mb-4">
              <MessageSquareQuote className="w-7 h-7" />
            </div>
            <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-[#2E2427] mb-2">
              Belum Ada Ulasan yang Ditampilkan
            </h3>
            <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed mb-6">
              Jadilah yang pertama menceritakan pengalaman berbelanja karya kriya rajutan tangan dan aksesoris kami.
            </p>
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <MessageSquareQuote className="w-4 h-4" />
              <span>Tulis Ulasan Pengalaman</span>
            </button>
          </div>
        ) : (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative select-none"
          >
            {/* Tampilan Mobile: Kartu Tunggal Bergeser via AnimatePresence */}
            <div className="md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[currentIndex]?.id || currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TestimonialCard testimonial={testimonials[currentIndex]} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tampilan Tablet & Desktop: Kondisional Adaptif Sesuai Jumlah Testimoni Asli */}
            {testimonials.length === 1 ? (
              <div className="hidden md:flex justify-center max-w-md mx-auto">
                <div className="w-full">
                  <TestimonialCard testimonial={testimonials[0]} />
                </div>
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
                  const itemIndex = (currentIndex + offset) % testimonials.length;
                  const item = testimonials[itemIndex];
                  if (!item) return null;
                  return <TestimonialCard key={`${item.id}-${offset}`} testimonial={item} />;
                })}
              </div>
            )}

            {/* Titik Navigasi (Dots Pagination) */}
            {testimonials.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Pindah ke ulasan ke-${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${currentIndex === idx ? "w-6 bg-[#B84A5E]" : "w-2 bg-[#EFE6E9] hover:bg-[#B84A5E]/40"
                      }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal Formulir Tulis Ulasan Pembeli */}
      <CustomerReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        products={products}
      />
    </section>
  );
}
