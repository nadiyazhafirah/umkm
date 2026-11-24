import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkles, HeartHandshake, Palette, ArrowRight } from "lucide-react";
import Navbar from "../../components/landing/Navbar";
import LocationMapSection from "../../components/landing/LocationMapSection";
import CartDrawer from "../../components/landing/CartDrawer";
import CustomRequestModal from "../../components/landing/CustomRequestModal";
import FloatingWhatsapp from "../../components/landing/FloatingWhatsapp";
import Footer from "../../components/landing/Footer";
import { useCart } from "../../context/useCart";
import { getBusinessSettings } from "../../lib/supabase/settings";

// Langkah 1: Data tonggak perjalanan usaha (Milestones Timeline)
const STUDIO_MILESTONES = [
  {
    year: "2021",
    title: "Cinta Simpul Tangan",
    description:
      "Berawal dari workshop rumahan sederhana di Alai Parak Kopi Padang, mengeksplorasi seni kriya rajutan tangan (crochet) dengan ketelitian serat alami.",
  },
  {
    year: "2023",
    title: "Hadirnya Studio Alai Parak Kopi",
    description:
      "Membuka workshop fisik untuk menyapa pecinta kriya secara langsung, menerima pesanan souvenir pernikahan, serta menyediakan kustomisasi warna dan nama.",
  },
  {
    year: "Sekarang",
    title: "Menemani Cerita se-Indonesia",
    description:
      "Mengirimkan ribuan karya rajutan tangan dan aksesoris eksklusif ke berbagai kota di nusantara dengan komitmen 100% buatan tangan yang rapi dan awet.",
  },
];

// Langkah 2: Data 3 pilar nilai kriya buatan tangan Shafina Craft
const CRAFTSMANSHIP_PILLARS = [
  {
    icon: HeartHandshake,
    title: "100% Buatan Tangan Teliti",
    description:
      "Dikerjakan manual simpul demi simpul oleh pengrajin lokal Padang dengan ketelitian jahitan yang rapi, padat, dan tahan lama.",
  },
  {
    icon: Palette,
    title: "Personalisasi Penuh Makna",
    description:
      "Bebas memilih kombinasi warna benang pastel kesukaan, menyesuaikan ukuran tali, hingga membordir inisial nama personal.",
  },
  {
    icon: Sparkles,
    title: "Kearifan Kriya Padang",
    description:
      "Mendukung talenta pengrajin lokal Sumatera Barat dengan sentuhan estetika kontemporer yang relevan untuk kebutuhan gaya hidup harian.",
  },
];

/**
 * Halaman Khusus Tentang Shafina Craft (/tentang)
 * Alur Storytelling 4 Bab Terfokus:
 * Bab 1: Header Bersih & Intro Studio
 * Bab 2: Kisah Dedikasi Pengrajin, Timeline Perjalanan & 3 Pilar Nilai Kriya
 * Bab 3: Workshop Fisik & Frame Peta Interaktif Padang (LocationMapSection)
 * Bab 4: Banner Aksi Ganda Jembatan Konversi (Buka Katalog & Konsultasi Custom)
 */
export default function AboutPage() {
  const [settings, setSettings] = useState(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const { isCartOpen, setIsCartOpen } = useCart();

  // Langkah 3: Ambil data profil usaha dan kontak resmi dari Supabase
  useEffect(() => {
    let ignore = false;

    async function loadSettings() {
      try {
        const data = await getBusinessSettings();
        if (!ignore && data) {
          setSettings(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[AboutPage] Gagal memuat data profil usaha:", error);
        }
      }
    }

    loadSettings();

    return () => {
      ignore = true;
    };
  }, []);

  const whatsappNumber = settings?.whatsapp_number || "6281234567890";

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] selection:bg-[#B84A5E] selection:text-white flex flex-col">
      {/* 1. Header Navigasi Sticky */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
        settings={settings}
      />

      <main className="flex-1">
        {/* Bab 1: Header Halaman Bersih (Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11) */}
        <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 sm:px-6 bg-[#FFF9F5]">
          <div className="max-w-4xl mx-auto text-center space-y-3">
            <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2427] tracking-tight">
              Tentang Shafina Craft
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#6E6266] leading-relaxed max-w-2xl mx-auto">
              Kisah dedikasi merajut kehangatan simpul demi simpul dari sudut Kota Padang, menghadirkan karya kriya rajutan tangan dan aksesoris personal penuh makna.
            </p>
          </div>
        </section>

        {/* Bab 2: Kisah Dedikasi Pengrajin, Timeline Perjalanan & 3 Pilar Nilai Kriya */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white border-y border-[#EFE6E9]/60">
          <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
            {/* Bagian 2.1: Narasi Hangat & Kutipan Artisanal */}
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
                  Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita
                </h2>
                <p className="text-sm sm:text-base text-[#6E6266] leading-relaxed">
                  Perjalanan dari kecintaan pada simpul benang rajut manual di Kota Padang hingga menjadi studio kriya yang dipercaya pelanggan di berbagai kota.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#4A3E42] leading-relaxed">
                <p>
                  Berawal dari sebuah workshop rumahan yang tenang di <strong>Jl. Alai Parak Kopi No. 14, Kota Padang</strong>, Shafina Craft lahir dari kecintaan yang mendalam pada seni kriya rajutan tangan (*crochet*) dan aksesoris buatan tangan. Di tengah maraknya produksi mesin massal, kami memilih untuk tetap melangkah dengan ritme ketelitian tangan manual.
                </p>
                <p>
                  Bagi kami, merajut bukan sekadar menyatukan helai benang, melainkan menyematkan doa, kesabaran, dan sentuhan hangat manusia. Setiap tas, dompet, gantungan kunci, hingga souvenir kriya yang kami buat memiliki karakter unik yang tidak akan pernah identik dengan buatan mesin industri.
                </p>
                <p>
                  Kami hanya memilih serat benang berkualitas prima seperti katun susu (*milk cotton*) yang lembut dan aman di kulit, serta palet warna pastel yang menyejukkan pandangan.
                </p>
              </div>

              {/* Kutipan Artisanal Lembut */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF9F5] border border-[#F3D9DE] text-[#2E2427]">
                <p className="font-serif-heading text-sm sm:text-base italic leading-relaxed text-[#B84A5E]">
                  &ldquo;Bagi kami, merajut bukan sekadar menyatukan helai benang, melainkan menyematkan doa, ketelatenan, dan sentuhan hangat manusia di setiap karya.&rdquo;
                </p>
              </div>
            </div>

            {/* Bagian 2.2: Timeline Perjalanan Usaha (Milestones) */}
            <div className="space-y-6 pt-4">
              <div className="text-center max-w-xl mx-auto space-y-1.5">
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#2E2427]">
                  Tonggak Perjalanan Kami
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6266]">
                  Langkah konsisten menghadirkan sentuhan kriya tangan berkualitas dari Padang untuk Indonesia.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {STUDIO_MILESTONES.map((milestone) => (
                  <div
                    key={milestone.year}
                    className="relative bg-[#FFF9F5] rounded-2xl p-6 border border-[#EFE6E9] shadow-2xs space-y-3"
                  >
                    <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#B84A5E] text-white text-xs font-bold font-mono">
                      {milestone.year}
                    </div>
                    <h4 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                      {milestone.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bagian 2.3: 3 Nilai Utama Kriya Shafina Craft */}
            <div className="space-y-6 pt-4 border-t border-[#EFE6E9]">
              <div className="text-center max-w-xl mx-auto space-y-1.5">
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-[#2E2427]">
                  3 Pilar Nilai Kriya Kami
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6266]">
                  Prinsip keaslian yang selalu kami pegang teguh pada setiap helai karya yang kami buat.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CRAFTSMANSHIP_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-[#FAF6F7] rounded-2xl p-6 border border-[#F3D9DE] space-y-3 hover:shadow-xs hover:-translate-y-0.5 transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#B84A5E] shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427]">
                        {pillar.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Bab 3: Workshop Fisik & Peta Padang Interaktif (LocationMapSection) */}
        <LocationMapSection settings={settings} />

        {/* Bab 4: Banner Aksi Ganda Jembatan Konversi (CTA) */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-b border-[#EFE6E9]/60">
          <div className="max-w-4xl mx-auto bg-[#FAF6F7] rounded-3xl border border-[#F3D9DE] p-6 sm:p-10 text-center space-y-6 shadow-xs">
            <div className="max-w-2xl mx-auto space-y-2">
              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#2E2427] tracking-tight">
                Tertarik Memiliki Karya Rajutan Tangan Kami?
              </h2>
              <p className="text-xs sm:text-sm sm:leading-relaxed text-[#6E6266]">
                Jelajahi koleksi kriya siap kirim di etalase katalog, atau konsultasikan ide rajutan kustom impian Anda langsung dengan pengrajin kami.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/katalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B84A5E] hover:bg-[#9E3A4C] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95"
              >
                <span>Buka Katalog Belanja</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setIsCustomModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#FFF9F5] text-[#2E2427] text-xs sm:text-sm font-semibold border border-[#EFE6E9] transition-all cursor-pointer shadow-2xs active:scale-95"
              >
                <span>Konsultasi Desain Custom</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 2. Footer Studio */}
      <Footer settings={settings} />

      {/* 3. Drawer Keranjang Belanja Slide-Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCustomModal={() => setIsCustomModalOpen(true)}
        whatsappNumber={whatsappNumber}
      />

      {/* 4. Modal Konsultasi Desain Kustom Bebas */}
      <CustomRequestModal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        whatsappNumber={whatsappNumber}
      />

      {/* 5. Tombol Melayang WhatsApp FAB */}
      <FloatingWhatsapp whatsappNumber={whatsappNumber} />
    </div>
  );
}
