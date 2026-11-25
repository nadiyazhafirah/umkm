import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake, Palette, MapPin } from "lucide-react";
import Navbar from "../../components/landing/Navbar";
import LocationMapSection from "../../components/landing/LocationMapSection";
import StitchDivider from "../../components/landing/StitchDivider";
import CartDrawer from "../../components/landing/CartDrawer";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";
import { getProducts } from "../../lib/supabase/products";

// Langkah 1: Alur proses pembuatan (menjelaskan cara kerja, bukan klaim angka atau tanggal)
const MAKING_STEPS = [
  {
    title: "Memilih benang dan warna",
    description: "Warna dan bahan dicocokkan dengan pesanan, termasuk permintaan warna custom.",
  },
  {
    title: "Dirajut dengan tangan",
    description: "Setiap simpul dikerjakan manual, karena itu setiap karya punya karakter sendiri.",
  },
  {
    title: "Dirapikan dan dicek",
    description: "Sambungan, bentuk, dan inisial nama diperiksa sebelum karya dianggap selesai.",
  },
  {
    title: "Dikemas untuk dikirim",
    description: "Diantar gratis di Kota Padang, diambil di workshop, atau dikirim lewat ekspedisi.",
  },
];

// Langkah 2: Nilai yang dipegang studio
const STUDIO_VALUES = [
  {
    icon: HeartHandshake,
    title: "Buatan tangan",
    description: "Dikerjakan manual simpul demi simpul, bukan produksi mesin.",
  },
  {
    icon: Palette,
    title: "Bisa dipersonalisasi",
    description: "Warna benang, ukuran tali, hingga inisial nama bisa disesuaikan.",
  },
  {
    icon: MapPin,
    title: "Dari Padang",
    description: "Dibuat di workshop kami di Kota Padang, Sumatera Barat.",
  },
];

/**
 * Halaman Tentang Shafina Craft (/tentang)
 * Bab 1: Header & cerita studio dengan foto karya asli
 * Bab 2: Cara karya dibuat + nilai studio
 * Bab 3: Workshop & peta (LocationMapSection)
 * Bab 4: Ajakan menuju katalog atau konsultasi custom
 * Tidak memuat klaim tanggal, angka penjualan, atau testimoni yang belum terverifikasi (PRODUCT.md, Evidence on Hand).
 */
export default function AboutPage() {
  const [settings, setSettings] = useState(null);
  const [isSettingsLoading, setIsSettingsLoading] = useState(true);
  const [showcasePhotos, setShowcasePhotos] = useState([]);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 3: Ambil pengaturan usaha
  useEffect(() => {
    let ignore = false;
    getBusinessSettings()
      .then((data) => {
        if (!ignore) setSettings(data || {});
      })
      .catch((error) => {
        console.error("[AboutPage] Gagal memuat pengaturan usaha:", { errorMessage: error?.message, errorStack: error?.stack });
        if (!ignore) setSettings({});
      })
      .finally(() => {
        if (!ignore) setIsSettingsLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 4: Ambil 3 foto karya asli (Terfavorit lebih dulu) untuk menemani cerita
  useEffect(() => {
    let ignore = false;
    getProducts()
      .then((products) => {
        if (ignore || !Array.isArray(products)) return;
        const withPhoto = products.filter((product) => product.image_url);
        const ordered = [...withPhoto.filter((p) => p.is_featured), ...withPhoto.filter((p) => !p.is_featured)];
        setShowcasePhotos(ordered.slice(0, 3));
      })
      .catch((error) => {
        console.error("[AboutPage] Gagal memuat foto karya:", { errorMessage: error?.message, errorStack: error?.stack });
      });
    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "";

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col">
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <main className="flex-1">
        {/* Bab 1: Header & cerita studio */}
        <section className="pt-28 md:pt-32 pb-12 md:pb-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
            <div className="lg:col-span-6">
              <h1 className="font-serif-heading text-3xl md:text-4xl lg:text-5xl font-bold text-[#2E2427] leading-tight text-balance">
                Tentang Shafina Craft
              </h1>
              <div className="mt-5 space-y-4 text-[15px] md:text-base lg:text-lg text-[#4F4347] leading-relaxed max-w-prose text-pretty">
                <p>
                  Shafina Craft adalah workshop kriya rumahan di Kota Padang yang membuat rajutan tangan (
                  <em>crochet</em>), aksesoris, dan souvenir.
                </p>
                <p>
                  Kami memilih tetap merajut dengan tangan. Karena itu, setiap tas, bros, gantungan kunci, maupun
                  souvenir punya karakter sendiri dan bisa disesuaikan warna serta namanya.
                </p>
                <p>
                  Benang yang kami utamakan adalah katun susu (<em>milk cotton</em>) yang lembut di kulit, dengan palet
                  warna pastel.
                </p>
              </div>
            </div>

            {/* Foto karya asli dari katalog */}
            <div className="lg:col-span-6">
              {showcasePhotos.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {showcasePhotos.map((photo, index) => (
                    <figure
                      key={photo.id}
                      className={`rounded-2xl overflow-hidden bg-[#F5EDF0] ${index === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}
                    >
                      <img src={photo.image_url} alt={photo.name} loading="lazy" className="w-full h-full object-cover" />
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3" aria-hidden="true">
                  <div className="col-span-2 aspect-[16/10] rounded-2xl bg-[#F5EDF0] animate-pulse" />
                  <div className="aspect-square rounded-2xl bg-[#F5EDF0] animate-pulse" />
                  <div className="aspect-square rounded-2xl bg-[#F5EDF0] animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </section>

        <StitchDivider />

        {/* Bab 2: Cara karya dibuat & nilai studio */}
        <section aria-labelledby="making-title" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 id="making-title" className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold text-[#2E2427] leading-snug text-balance">
              Bagaimana satu karya dibuat
            </h2>
            <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MAKING_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-9 h-9 rounded-full border-2 border-[#B84A5E] text-[#9A3849] font-serif-heading font-bold flex items-center justify-center"
                  >
                    {index + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-serif-heading text-base lg:text-lg font-semibold text-[#2E2427]">{step.title}</h3>
                    <p className="mt-1 text-sm md:text-[15px] text-[#5E5256] leading-relaxed text-pretty">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-12 pt-8 border-t border-[#EFE6E9] grid grid-cols-1 md:grid-cols-3 gap-6">
              {STUDIO_VALUES.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex gap-3">
                  <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[#B84A5E]" aria-hidden="true" />
                  <p className="text-sm md:text-[15px] text-[#5E5256] leading-relaxed text-pretty">
                    <strong className="block font-semibold text-[#2E2427]">{title}</strong>
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bab 3: Workshop & peta */}
        <LocationMapSection settings={settings} isLoading={isSettingsLoading} />

        {/* Bab 4: Ajakan penutup */}
        <section aria-labelledby="about-cta-title" className="py-12 md:py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 id="about-cta-title" className="font-serif-heading text-2xl md:text-3xl font-bold text-[#2E2427] leading-snug text-balance">
              Ingin punya karya rajutan kami?
            </h2>
            <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-prose text-pretty">
              Pilih yang siap kirim di katalog, atau kirim foto model impian Anda untuk dibuatkan khusus.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link
                to="/katalog"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm lg:text-base font-semibold transition-colors"
              >
                <span>Buka Katalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(true)}
                className="inline-flex items-center justify-center min-h-12 px-6 rounded-xl bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-sm lg:text-base font-semibold border border-[#E3D5DA] transition-colors cursor-pointer"
              >
                Konsultasi Desain Custom
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
