import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Truck, Palette, ShieldCheck, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import StitchDivider from "./StitchDivider";

const DEFAULT_HERO_SUBTITLE =
  "Rajutan, aksesoris, dan souvenir buatan tangan dari workshop kami di Padang. Pilih yang siap kirim, atau pesan custom warna dan nama.";

// Langkah 1: Susun daftar foto hero.
// Prioritas: slide yang diunggah admin, lalu foto produk asli (terfavorit lebih dulu) sebagai cadangan.
function buildHeroPhotos(settings, products) {
  const adminSlides = Array.isArray(settings?.hero_slides)
    ? settings.hero_slides.filter((slide) => slide?.imageUrl)
    : [];
  if (adminSlides.length > 0) {
    return adminSlides.map((slide, index) => ({
      id: slide.id || `slide-${index}`,
      imageUrl: slide.imageUrl,
      title: slide.title || "",
      // Label pojok hanya tampil bila admin benar-benar mengisinya (tanpa teks bawaan)
      topBadge: slide.topBadge || "",
      altText: slide.title || "Karya rajutan handmade Shafina Craft",
    }));
  }

  const productsWithPhoto = products.filter((product) => product.image_url);
  const featuredFirst = [
    ...productsWithPhoto.filter((product) => product.is_featured),
    ...productsWithPhoto.filter((product) => !product.is_featured),
  ];
  return featuredFirst.slice(0, 4).map((product) => ({
    id: `product-${product.id}`,
    imageUrl: product.image_url,
    title: product.name,
    altText: product.name,
  }));
}

/**
 * Komponen Hero Beranda (Mobile-First)
 * Urutan di ponsel: Judul -> Foto karya asli -> Subjudul -> Tombol aksi -> Tiga keunggulan ringkas.
 * Di desktop, foto berpindah ke kolom kanan.
 */
export default function HeroSection({ onOpenCustomModal, settings, products = [], isLoading = false }) {
  const photos = buildHeroPhotos(settings, products);
  const hasPhotos = photos.length > 0;
  const shouldReduceMotion = useReducedMotion();

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const safeIndex = hasPhotos ? currentSlideIndex % photos.length : 0;
  const activePhoto = hasPhotos ? photos[safeIndex] : null;

  // Langkah 2: Auto-play setiap 4 detik (berhenti saat disentuh, difokus, atau saat pengguna memilih kurangi gerak)
  useEffect(() => {
    if (photos.length <= 1 || isPaused || shouldReduceMotion) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [photos.length, isPaused, shouldReduceMotion]);

  // Langkah 3: Navigasi manual slide
  function handlePrevSlide() {
    setCurrentSlideIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }

  function handleNextSlide() {
    setCurrentSlideIndex((prev) => (prev + 1) % photos.length);
  }

  // Langkah 4: Deteksi gestur geser jempol di layar ponsel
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
    if (delta > 45) handleNextSlide();
    else if (delta < -45) handlePrevSlide();
  }

  const proofPoints = [
    { icon: Truck, title: "Gratis ongkir Kota Padang", detail: "Diantar atau ambil di workshop" },
    { icon: Palette, title: "Custom warna & inisial", detail: "Boleh bawa foto model sendiri" },
    { icon: ShieldCheck, title: "PO cukup DP 20%", detail: "Ready stock lunas, tanpa DP" },
  ];

  return (
    <section id="hero" className="relative pt-28 md:pt-32 lg:pt-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 sm:pb-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-12 lg:items-center">
          {/* Judul Utama (Display Headline Fraunces) */}
          <h1 className="lg:col-span-7 lg:row-start-1 font-serif-heading text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#2E2427] leading-tight text-balance">
            {settings?.hero_headline || "Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita"}
          </h1>

          {/* Visual Hero: foto karya asli (tampil kedua di ponsel, kolom kanan di desktop) */}
          <div className="mt-5 lg:mt-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-4">
            {isLoading && !hasPhotos ? (
              <div className="aspect-4/3 lg:aspect-4/5 rounded-3xl bg-[#F5EDF0] animate-pulse" aria-hidden="true" />
            ) : hasPhotos && activePhoto ? (
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label="Foto karya Shafina Craft"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className="group relative rounded-3xl overflow-hidden bg-[#F5EDF0] aspect-4/3 lg:aspect-4/5 select-none shadow-[0_18px_40px_-24px_rgba(46,36,39,0.45)]"
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.imageUrl}
                    alt={activePhoto.altText}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </AnimatePresence>

                {/* Label pojok dari admin (opsional) */}
                {activePhoto.topBadge && (
                  <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/95 text-[11px] md:text-xs font-semibold text-[#2E2427]">
                    {activePhoto.topBadge}
                  </span>
                )}

                {/* Judul karya yang sedang tampil */}
                {activePhoto.title && (
                  <div className="absolute inset-x-0 bottom-0 pt-16 pb-4 px-4 bg-gradient-to-t from-[#2E2427]/90 via-[#2E2427]/55 to-transparent pointer-events-none">
                    <p className="font-serif-heading text-sm md:text-base font-semibold text-white truncate pr-24 [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">
                      {activePhoto.title}
                    </p>
                  </div>
                )}

                {/* Tombol panah 44px: selalu terlihat di layar sentuh, muncul saat hover/fokus di desktop */}
                {photos.length > 1 && (
                  <>
                    <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 transition-opacity duration-200">
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Foto sebelumnya"
                        className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#2E2427] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Foto berikutnya"
                        className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#2E2427] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="sr-only" aria-live="polite">
                      {`Foto ${safeIndex + 1} dari ${photos.length}: ${activePhoto.title}`}
                    </p>
                  </>
                )}
              </div>
            ) : null}
          </div>

          {/* Subjudul ringkas */}
          <p className="mt-5 lg:mt-5 lg:col-span-7 lg:row-start-2 text-[15px] md:text-base lg:text-lg text-[#5E5256] leading-relaxed max-w-xl">
            {settings?.hero_subtitle || DEFAULT_HERO_SUBTITLE}
          </p>

          {/* Tombol aksi utama */}
          <div id="hero-actions" className="mt-6 lg:col-span-7 lg:row-start-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              to="/katalog"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm lg:text-base font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] active:scale-[0.98] transition-[background-color,transform] duration-200 min-h-12"
            >
              <span>{settings?.hero_cta_primary || "Jelajahi Koleksi"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={onOpenCustomModal}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm lg:text-base font-semibold text-[#2E2427] bg-white hover:bg-[#FBF0F2] border border-[#E7D9DE] active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer min-h-12"
            >
              <Sparkles className="w-4 h-4 text-[#B84A5E]" />
              <span>{settings?.hero_cta_secondary || "Konsultasi Desain Custom"}</span>
            </button>
          </div>

          {/* Tiga keunggulan ringkas (daftar, bukan heading) */}
          <ul className="mt-7 lg:col-span-7 lg:row-start-4 grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-3">
            {proofPoints.map(({ icon: Icon, title, detail }) => (
              <li key={title} className="flex items-start gap-2.5">
                <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#B84A5E]" aria-hidden="true" />
                <span className="text-xs md:text-sm leading-snug">
                  <span className="block font-semibold text-[#2E2427]">{title}</span>
                  <span className="block text-[#5E5256]">{detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Motif baris rajutan sebagai penutup hero */}
      <StitchDivider />
    </section>
  );
}
