import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  ArrowRight,
  Truck,
  Palette,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

// Langkah 1: Data slide default kriya rajutan jika admin belum mengonfigurasi di dashboard
const DEFAULT_HERO_SLIDES = [
  {
    id: "slide-1",
    imageUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80",
    title: "Tas Rajut Motif Bunga Daisy",
    topBadge: "100% Jahitan Tangan",
    bottomBadge: "Benang Katun Halus",
  },
  {
    id: "slide-2",
    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80",
    title: "Gantungan Boneka Amigurumi",
    topBadge: "Ready Stock Siap Kirim",
    bottomBadge: "Rajutan Teliti",
  },
  {
    id: "slide-3",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
    title: "Souvenir Pouch Kriya Serut",
    topBadge: "Bisa Tambah Inisial",
    bottomBadge: "Gratis Ongkir Padang",
  },
];

// Langkah 2: Komponen Hero Section landing page publik dengan auto-sliding photo carousel dan badge dinamis
export default function HeroSection({ onOpenCustomModal, settings }) {
  const slides =
    Array.isArray(settings?.hero_slides) && settings.hero_slides.length > 0
      ? settings.hero_slides
      : DEFAULT_HERO_SLIDES;

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  // Langkah 2.1: Auto-play slider foto setiap 4 detik (jeda saat cursor/sentuhan aktif)
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length, isPaused]);

  // Langkah 2.2: Kontrol navigasi slide berikutnya dan sebelumnya
  function handlePrevSlide() {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }

  function handleNextSlide() {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  }

  // Langkah 2.3: Deteksi gestur swipe jempol pada layar smartphone
  function handleTouchStart(e) {
    touchStartXRef.current = e.targetTouches[0].clientX;
  }

  function handleTouchMove(e) {
    touchEndXRef.current = e.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    const delta = touchStartXRef.current - touchEndXRef.current;
    if (delta > 45) {
      handleNextSlide();
    } else if (delta < -45) {
      handlePrevSlide();
    }
  }

  const activeSlide = slides[currentSlideIndex] || slides[0];

  return (
    <section id="hero" data-enter className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* Kolom Teks & Proposisi Nilai (Mobile First: 1 Kolom Penuh, Desktop: 7 Kolom) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-left"
          >
            {/* Indikator Status Fungsional (Bukan Badge Dekoratif Judul) */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] text-xs font-semibold mb-4 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-[#B84A5E] animate-pulse" />
              <span>Studio Kriya &amp; Rajutan Handmade Kota Padang</span>
            </div>

            {/* Judul Utama (Display Headline Adaptif 3-Tingkatan dengan Font Fraunces) */}
            <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2E2427] leading-[1.18] sm:leading-tight mb-4 sm:mb-5">
              {settings?.hero_headline || "Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita"}
            </h1>

            {/* Subtitle / Deskripsi Pengantar */}
            <p className="text-sm sm:text-base lg:text-lg text-[#6E6266] leading-relaxed mb-6 sm:mb-8 max-w-2xl">
              {settings?.hero_subtitle ||
                "Shafina Craft menghadirkan karya kriya dan rajutan handmade berkualitas tinggi khas Kota Padang. Tersedia koleksi siap kirim dengan harga pasti serta layanan pesanan custom warna benang, bordir inisial nama, hingga souvenir acara istimewa dengan komitmen DP 20% yang transparan."}
            </p>

            {/* Tombol Aksi Utama (CTAs Ergonomis: Jelajahi Koleksi & Konsultasi Custom) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8 sm:mb-10">
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all shadow-xs cursor-pointer min-h-[48px]"
              >
                <span>{settings?.hero_cta_primary || "Jelajahi Koleksi"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenCustomModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-[#2E2427] bg-white hover:bg-[#FBF0F2] active:bg-[#F4E1E5] border border-[#EFE6E9] active:scale-[0.98] transition-all cursor-pointer min-h-[48px]"
              >
                <Sparkles className="w-4 h-4 text-[#B84A5E]" />
                <span>{settings?.hero_cta_secondary || "Konsultasi Desain Custom"}</span>
              </motion.button>
            </div>

            {/* Butir Keunggulan Utama Studio (Mobile-First 3 Baris / Tablet 3 Kolom) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#EFE6E9]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2E2427]">Gratis Ongkir Padang</h4>
                  <p className="text-[11px] text-[#6E6266]">Antar alamat &amp; ambil workshop</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center shrink-0">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2E2427]">Custom Warna &amp; Inisial</h4>
                  <p className="text-[11px] text-[#6E6266]">Bawa foto model sendiri</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2E2427]">DP Minimal 20%</h4>
                  <p className="text-[11px] text-[#6E6266]">Pelunasan setelah pesanan jadi</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Kolom Visual Hero: Auto-Sliding Photo Carousel (Desktop: 5 Kolom) */}
          <div className="mt-8 lg:mt-0 lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Bingkai Slider Foto Kriya Rajutan */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className="group relative rounded-3xl overflow-hidden border border-[#EFE6E9] shadow-xs bg-white aspect-4/3 sm:aspect-5/4 select-none"
              >
                {/* Render Foto Slide dengan Efek Transisi Cross-Fade Halus via AnimatePresence */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSlide.id || currentSlideIndex}
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title || "Karya rajutan handmade Shafina Craft Padang"}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full object-cover z-10"
                    loading="eager"
                  />
                </AnimatePresence>

                {/* Lapisan Gradient Halus di Bagian Bawah Gambar untuk Keterbacaan */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 via-black/10 to-transparent z-15 pointer-events-none" />

                {/* Badge Dinamis 1 (Pojok Kiri Atas - Kontekstual Sesuai Slide) */}
                <motion.div
                  key={`badge-top-${currentSlideIndex}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-3.5 left-3.5 z-20 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#EFE6E9] shadow-xs flex items-center gap-1.5 text-xs font-semibold text-[#2E2427]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B84A5E]" />
                  <span>{activeSlide.topBadge || "100% Jahitan Tangan"}</span>
                </motion.div>

                {/* Badge Dinamis 2 (Pojok Kanan Bawah - Keunggulan/Koleksi) */}
                <motion.div
                  key={`badge-bot-${currentSlideIndex}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-3.5 right-3.5 z-20 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#EFE6E9] shadow-xs flex items-center gap-1.5 text-xs font-semibold text-[#2E2427]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B84A5E]" />
                  <span>{activeSlide.bottomBadge || settings?.city || "Kota Padang"}</span>
                </motion.div>

                {/* Judul Karya Slide Aktif (Pojok Kiri Bawah dengan Font Fraunces) */}
                {activeSlide.title && (
                  <div className="absolute bottom-3.5 left-3.5 z-20 text-white drop-shadow-sm pointer-events-none">
                    <p className="font-serif-heading text-xs sm:text-sm font-bold truncate max-w-[190px] sm:max-w-[220px]">
                      {activeSlide.title}
                    </p>
                  </div>
                )}

                {/* Tombol Panah Navigasi Manual (Muncul Lembut saat Hover di Desktop) */}
                {slides.length > 1 && (
                  <div className="absolute inset-y-0 inset-x-2 z-20 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevSlide();
                      }}
                      aria-label="Slide sebelumnya"
                      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#2E2427] shadow-sm flex items-center justify-center transition-transform hover:scale-105 active:scale-95 pointer-events-auto cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextSlide();
                      }}
                      aria-label="Slide berikutnya"
                      className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#2E2427] shadow-sm flex items-center justify-center transition-transform hover:scale-105 active:scale-95 pointer-events-auto cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Titik Indikator Slider (Dots Navigation di Tengah Bawah) */}
                {slides.length > 1 && (
                  <div className="absolute bottom-1.5 inset-x-0 z-20 flex items-center justify-center gap-1.5 pointer-events-auto pb-1">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentSlideIndex(idx)}
                        aria-label={`Buka slide foto ke-${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentSlideIndex === idx
                          ? "w-5 bg-white shadow-xs"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                          }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
