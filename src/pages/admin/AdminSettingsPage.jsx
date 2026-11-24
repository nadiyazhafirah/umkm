import { useState, useEffect } from "react";
import {
  Save,
  Loader2,
  Building2,
  CreditCard,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Images,
  Copy,
  Check,
  LayoutTemplate,
  PanelTop,
  Megaphone,
  Share2,
} from "lucide-react";
import ImageUploader from "../../components/admin/ImageUploader";
import { getBusinessSettings, updateBusinessSettings } from "../../lib/supabase/settings";

/**
 * Halaman Pengaturan Usaha & Tampilan Landing Page Shafina Craft
 * Terbagi menjadi 4 Tab Menu terorganisir:
 * 1. Tampilan Beranda & Seksi (Hero, Headline, Slideshow, Judul Seksi)
 * 2. Navbar & Footer (Logo, Slogan, Banner Promo, Medsos termasuk Facebook, Copyright)
 * 3. Workshop & Kontak (Alamat Fisik Padang Dinamis, Google Maps, WhatsApp, Jam Operasional)
 * 4. Aturan PO & Rekening (DP minimal 20%, Durasi standar PO, Rekening Bank)
 */
export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("home_sections");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // =========================================================================
  // TAB 1: TAMPILAN BERANDA & SEKSI
  // =========================================================================
  const [heroHeadline, setHeroHeadline] = useState(
    "Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita"
  );
  const [heroSubtitle, setHeroSubtitle] = useState(
    "Studio kerajinan tangan khas Kota Padang. Menghadirkan koleksi souvenir, aksesoris, dan rajutan berestetika warna pastel yang dibuat teliti satu demi satu."
  );
  const [heroCtaPrimary, setHeroCtaPrimary] = useState("Jelajahi Katalog");
  const [heroCtaSecondary, setHeroCtaSecondary] = useState("Konsultasi Custom");
  const [heroSlides, setHeroSlides] = useState([]);

  // Judul & Subjudul Tiap Seksi Beranda
  const [featuredTitle, setFeaturedTitle] = useState("Koleksi Pilihan Paling Diminati");
  const [featuredSubtitle, setFeaturedSubtitle] = useState(
    "Karya kriya rajutan tangan dan souvenir terfavorit dengan harga transparan siap dipesan."
  );
  const [testimonialsTitle, setTestimonialsTitle] = useState("Cerita & Kepuasan Pelanggan");
  const [testimonialsSubtitle, setTestimonialsSubtitle] = useState(
    "Pengalaman nyata para pecinta kriya yang telah mempercayakan rajutan dan souvenir momen spesialnya kepada Shafina Craft."
  );
  const [howToOrderTitle, setHowToOrderTitle] = useState("Cara Pemesanan Mudah & Transparan");
  const [howToOrderSubtitle, setHowToOrderSubtitle] = useState(
    "Pilih produk langsung siap kirim atau pesan kustom dengan DP minimal 20% dan pengerjaan teliti."
  );
  const [faqTitle, setFaqTitle] = useState("Pertanyaan yang Sering Diajukan");
  const [faqSubtitle, setFaqSubtitle] = useState(
    "Jawaban cepat seputar komitmen DP minimal 20%, estimasi waktu pembuatan rajutan rapi, serta fasilitas gratis ongkir wilayah Padang."
  );
  const [studioSectionTitle, setStudioSectionTitle] = useState("Kunjungi Workshop Studio Kami");
  const [studioSectionSubtitle, setStudioSectionSubtitle] = useState(
    "Rasakan langsung kehangatan benang pastel dan lihat proses perajutan tangan teliti di studio kami di Kota Padang."
  );

  // =========================================================================
  // TAB 2: NAVBAR & FOOTER
  // =========================================================================
  const [brandName, setBrandName] = useState("Shafina Craft");
  const [navbarSubtitle, setNavbarSubtitle] = useState("Kriya & Rajutan Padang");
  const [isAnnouncementActive, setIsAnnouncementActive] = useState(true);
  const [announcementText, setAnnouncementText] = useState(
    "Gratis Ongkos Kirim untuk Seluruh Wilayah Kota Padang!"
  );

  const [footerDescription, setFooterDescription] = useState(
    "UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang, memadukan estetika warna pastel lembut dengan kualitas buatan tangan yang tahan lama."
  );
  const [copyrightText, setCopyrightText] = useState(
    "Hak Cipta Terpelihara. Dibuat dengan cinta di Kota Padang."
  );

  // Link Media Sosial
  const [instagramUrl, setInstagramUrl] = useState("https://instagram.com/shafinacraft");
  const [tiktokUrl, setTiktokUrl] = useState("https://tiktok.com/@shafinacraft");
  const [facebookUrl, setFacebookUrl] = useState("https://facebook.com/shafinacraft");

  // =========================================================================
  // TAB 3: WORKSHOP & KONTAK
  // =========================================================================
  const [fullAddress, setFullAddress] = useState(
    "Jl. Alai Parak Kopi No. 14, Alai Parak Kopi, Kec. Padang Utara, Kota Padang, Sumatera Barat"
  );
  const [city, setCity] = useState("Kota Padang");
  const [whatsappNumber, setWhatsappNumber] = useState("6281234567890");
  const [altWhatsappNumber, setAltWhatsappNumber] = useState("");
  const [googleMapsUrl, setGoogleMapsUrl] = useState("https://maps.app.goo.gl/q6G7b8jB3D1Z9a3B8");
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState(
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.289123456789!2d100.3654321!3d-0.9234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b9123456789%3A0x123456789abcdef!2sAlai%20Parak%20Kopi%2C%20Padang%20Utara%2C%20Padang%20City%2C%20West%20Sumatra!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
  );
  const [workshopHours, setWorkshopHours] = useState("Senin - Sabtu: 09.00 - 17.00 WIB");

  // =========================================================================
  // TAB 4: ATURAN PRE-ORDER & REKENING
  // =========================================================================
  const [defaultDpPercent, setDefaultDpPercent] = useState(20);
  const [crochetPoDays, setCrochetPoDays] = useState(30);
  const [accessoriesPoDays, setAccessoriesPoDays] = useState(14);
  const [souvenirPoDays, setSouvenirPoDays] = useState(14);
  const [freeShippingCoverage, setFreeShippingCoverage] = useState("Sekitaran Kota Padang");
  const [catalogMode, setCatalogMode] = useState("hybrid");

  // Rekening Bank
  const [bankAccounts, setBankAccounts] = useState([
    { bankName: "Bank BCA", accountNumber: "1234567890", accountHolder: "Shafina Craft" },
  ]);
  const [copiedAccountIndex, setCopiedAccountIndex] = useState(null);

  // Langkah 1: Ambil data konfigurasi dari database Supabase / LocalStorage
  useEffect(() => {
    let ignore = false;

    async function loadSettings() {
      try {
        const data = await getBusinessSettings();

        if (!ignore && data) {
          // Tab 1: Hero & Seksi
          if (data.hero_headline) setHeroHeadline(data.hero_headline);
          if (data.hero_subtitle) setHeroSubtitle(data.hero_subtitle);
          if (data.hero_cta_primary) setHeroCtaPrimary(data.hero_cta_primary);
          if (data.hero_cta_secondary) setHeroCtaSecondary(data.hero_cta_secondary);
          if (Array.isArray(data.hero_slides)) setHeroSlides(data.hero_slides);

          if (data.featured_title) setFeaturedTitle(data.featured_title);
          if (data.featured_subtitle) setFeaturedSubtitle(data.featured_subtitle);
          if (data.testimonials_title) setTestimonialsTitle(data.testimonials_title);
          if (data.testimonials_subtitle) setTestimonialsSubtitle(data.testimonials_subtitle);
          if (data.how_to_order_title) setHowToOrderTitle(data.how_to_order_title);
          if (data.how_to_order_subtitle) setHowToOrderSubtitle(data.how_to_order_subtitle);
          if (data.faq_title) setFaqTitle(data.faq_title);
          if (data.faq_subtitle) setFaqSubtitle(data.faq_subtitle);
          if (data.studio_section_title) setStudioSectionTitle(data.studio_section_title);
          if (data.studio_section_subtitle) setStudioSectionSubtitle(data.studio_section_subtitle);

          // Tab 2: Navbar & Footer
          if (data.brand_name) setBrandName(data.brand_name);
          if (data.navbar_subtitle || data.tagline) setNavbarSubtitle(data.navbar_subtitle || data.tagline);
          if (data.is_announcement_active !== undefined) setIsAnnouncementActive(data.is_announcement_active);
          if (data.announcement_text) setAnnouncementText(data.announcement_text);

          if (data.footer_description || data.description)
            setFooterDescription(data.footer_description || data.description);
          if (data.copyright_text) setCopyrightText(data.copyright_text);
          if (data.instagram_url) setInstagramUrl(data.instagram_url);
          if (data.tiktok_url) setTiktokUrl(data.tiktok_url);
          if (data.facebook_url) setFacebookUrl(data.facebook_url);

          // Tab 3: Workshop & Kontak
          if (data.full_address) setFullAddress(data.full_address);
          if (data.city) setCity(data.city);
          if (data.whatsapp_number) setWhatsappNumber(data.whatsapp_number);
          if (data.alt_whatsapp_number) setAltWhatsappNumber(data.alt_whatsapp_number);
          if (data.google_maps_url) setGoogleMapsUrl(data.google_maps_url);
          if (data.google_maps_embed_url) setGoogleMapsEmbedUrl(data.google_maps_embed_url);
          if (data.workshop_hours) setWorkshopHours(data.workshop_hours);

          // Tab 4: Aturan PO & Rekening
          if (data.default_dp_percent != null) setDefaultDpPercent(data.default_dp_percent);
          if (data.default_po_duration_crochet_days)
            setCrochetPoDays(data.default_po_duration_crochet_days);
          if (data.default_po_duration_accessories_days)
            setAccessoriesPoDays(data.default_po_duration_accessories_days);
          if (data.default_po_duration_souvenir_days)
            setSouvenirPoDays(data.default_po_duration_souvenir_days);
          if (data.free_shipping_coverage) setFreeShippingCoverage(data.free_shipping_coverage);
          if (data.catalog_mode) setCatalogMode(data.catalog_mode);

          if (Array.isArray(data.bank_accounts) && data.bank_accounts.length > 0) {
            setBankAccounts(data.bank_accounts);
          }
        }

        if (!ignore) setIsLoading(false);
      } catch (error) {
        if (!ignore) {
          console.error("[AdminSettingsPage] Kendala saat memuat pengaturan:", error);
          setErrorMessage("Gagal memuat pengaturan toko.");
          setIsLoading(false);
        }
      }
    }

    loadSettings();

    return () => {
      ignore = true;
    };
  }, []);

  // Manajemen Rekening Bank
  function handleAddBankAccount() {
    setBankAccounts((prev) => [
      ...prev,
      { bankName: "Bank Mandiri", accountNumber: "", accountHolder: brandName || "Shafina Craft" },
    ]);
  }

  function handleUpdateBankAccount(index, field, value) {
    setBankAccounts((prev) =>
      prev.map((acc, i) => (i === index ? { ...acc, [field]: value } : acc))
    );
  }

  function handleRemoveBankAccount(index) {
    setBankAccounts((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleCopyAccount(account, index) {
    if (!account?.accountNumber) return;
    try {
      await navigator.clipboard.writeText(account.accountNumber);
      setCopiedAccountIndex(index);
      setTimeout(() => setCopiedAccountIndex(null), 2000);
    } catch (err) {
      console.error("[AdminSettingsPage] Gagal menyalin nomor rekening:", err);
    }
  }

  // Pembersih Cerdas URL embed Google Maps
  function sanitizeEmbedUrl(rawUrl) {
    if (!rawUrl) return "";
    const match = rawUrl.match(/src=["']([^"']+)["']/i);
    return match ? match[1] : rawUrl.trim();
  }

  // Manajemen Slide Foto Hero
  function handleAddHeroSlide() {
    setHeroSlides((prev) => [
      ...prev,
      {
        id: "slide-" + Date.now(),
        imageUrl: "",
        title: "",
        topBadge: "100% Buatan Tangan",
        bottomBadge: city || "Kota Padang",
      },
    ]);
  }

  function handleUpdateHeroSlide(index, field, value) {
    setHeroSlides((prev) =>
      prev.map((slide, i) => (i === index ? { ...slide, [field]: value } : slide))
    );
  }

  function handleRemoveHeroSlide(index) {
    setHeroSlides((prev) => prev.filter((_, i) => i !== index));
  }

  // Langkah 2: Handler Simpan Pengaturan Keseluruhan
  async function handleSubmit(e) {
    if (e) e.preventDefault();

    try {
      setIsSaving(true);
      setSuccessMessage("");
      setErrorMessage("");

      const payload = {
        // Tab 1: Hero & Seksi
        hero_headline: heroHeadline.trim(),
        hero_subtitle: heroSubtitle.trim(),
        hero_cta_primary: heroCtaPrimary.trim(),
        hero_cta_secondary: heroCtaSecondary.trim(),
        hero_slides: heroSlides,

        featured_title: featuredTitle.trim(),
        featured_subtitle: featuredSubtitle.trim(),
        testimonials_title: testimonialsTitle.trim(),
        testimonials_subtitle: testimonialsSubtitle.trim(),
        how_to_order_title: howToOrderTitle.trim(),
        how_to_order_subtitle: howToOrderSubtitle.trim(),
        faq_title: faqTitle.trim(),
        faq_subtitle: faqSubtitle.trim(),
        studio_section_title: studioSectionTitle.trim(),
        studio_section_subtitle: studioSectionSubtitle.trim(),

        // Tab 2: Navbar & Footer
        brand_name: brandName.trim(),
        tagline: navbarSubtitle.trim(),
        navbar_subtitle: navbarSubtitle.trim(),
        is_announcement_active: isAnnouncementActive,
        announcement_text: announcementText.trim(),
        description: footerDescription.trim(),
        footer_description: footerDescription.trim(),
        copyright_text: copyrightText.trim(),
        instagram_url: instagramUrl.trim(),
        tiktok_url: tiktokUrl.trim(),
        facebook_url: facebookUrl.trim(),

        // Tab 3: Workshop & Kontak
        full_address: fullAddress.trim(),
        city: city.trim(),
        whatsapp_number: whatsappNumber.trim().replace(/\D/g, ""),
        alt_whatsapp_number: altWhatsappNumber.trim().replace(/\D/g, ""),
        google_maps_url: googleMapsUrl.trim(),
        google_maps_embed_url: googleMapsEmbedUrl.trim(),
        workshop_hours: workshopHours.trim(),

        // Tab 4: Aturan PO & Rekening
        default_dp_percent: Number(defaultDpPercent) || 20,
        default_po_duration_crochet_days: Number(crochetPoDays) || 30,
        default_po_duration_accessories_days: Number(accessoriesPoDays) || 14,
        default_po_duration_souvenir_days: Number(souvenirPoDays) || 14,
        free_shipping_coverage: freeShippingCoverage.trim(),
        catalog_mode: catalogMode,
        bank_accounts: bankAccounts,
      };

      await updateBusinessSettings(payload);
      setSuccessMessage("Seluruh pengaturan berhasil disimpan ke sistem!");
      setTimeout(() => setSuccessMessage(""), 4000);
    } catch (error) {
      console.error("[AdminSettingsPage] Gagal menyimpan pengaturan:", error);
      setErrorMessage(error?.message || "Gagal menyimpan pengaturan.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-[#EFE6E9] p-12 flex flex-col items-center justify-center text-center">
        <Loader2 className="w-7 h-7 text-[#B84A5E] animate-spin mb-3" />
        <p className="text-xs text-[#8C8084]">Memuat pengaturan usaha &amp; landing page...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24">
      {/* =========================================================================
          HEADER HALAMAN
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2E2427] leading-tight">
            Pengaturan Usaha &amp; Landing Page
          </h1>
          <p className="text-xs sm:text-sm text-[#75676B] mt-0.5">
            Atur seluruh konten etalase dari Navbar hingga Footer, alamat workshop Padang, dan rekening DP.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSaving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors disabled:opacity-50 self-start sm:self-auto"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Menyimpan...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan</span>
            </>
          )}
        </button>
      </div>

      {/* Banner Pesan Sukses / Error */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] text-[#166534] text-xs flex items-center gap-2.5 shadow-2xs">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] text-xs flex items-center gap-2.5 shadow-2xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* =========================================================================
          TAB NAVIGASI 4 PILAR
          ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-[#EFE6E9]">
        <button
          type="button"
          onClick={() => setActiveTab("home_sections")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "home_sections"
              ? "bg-[#B84A5E] text-white shadow-xs"
              : "bg-white text-[#6E6266] border border-[#EFE6E9] hover:bg-[#FAF6F7]"
          }`}
        >
          <LayoutTemplate className="w-4 h-4" />
          <span>Tampilan Beranda &amp; Seksi</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("navbar_footer")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "navbar_footer"
              ? "bg-[#B84A5E] text-white shadow-xs"
              : "bg-white text-[#6E6266] border border-[#EFE6E9] hover:bg-[#FAF6F7]"
          }`}
        >
          <PanelTop className="w-4 h-4" />
          <span>Navbar &amp; Footer</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("workshop_contact")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "workshop_contact"
              ? "bg-[#B84A5E] text-white shadow-xs"
              : "bg-white text-[#6E6266] border border-[#EFE6E9] hover:bg-[#FAF6F7]"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Workshop &amp; Kontak</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("po_rules_bank")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "po_rules_bank"
              ? "bg-[#B84A5E] text-white shadow-xs"
              : "bg-white text-[#6E6266] border border-[#EFE6E9] hover:bg-[#FAF6F7]"
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Aturan PO &amp; Rekening</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* =========================================================================
            TAB 1: TAMPILAN BERANDA & SEKSI
            ========================================================================= */}
        {activeTab === "home_sections" && (
          <div className="space-y-6">
            {/* Seksi Hero Banner Utama */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <LayoutTemplate className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">Hero Banner Utama</h2>
                  <p className="text-xs text-[#75676B]">Teks sambutan visual di bagian paling atas halaman Beranda.</p>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Headline Utama (Font Fraunces)</label>
                  <input
                    type="text"
                    value={heroHeadline}
                    onChange={(e) => setHeroHeadline(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] font-serif focus:outline-hidden focus:border-[#B84A5E] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Sub-headline / Pengantar</label>
                  <textarea
                    rows={3}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    className="w-full p-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Teks Tombol CTA 1 (Katalog)</label>
                    <input
                      type="text"
                      value={heroCtaPrimary}
                      onChange={(e) => setHeroCtaPrimary(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Teks Tombol CTA 2 (Custom)</label>
                    <input
                      type="text"
                      value={heroCtaSecondary}
                      onChange={(e) => setHeroCtaSecondary(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Slider Foto Hero */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#F3E8EB] pb-3">
                <div className="flex items-center gap-2.5">
                  <Images className="w-5 h-5 text-[#B84A5E]" />
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">Slideshow Foto Hero</h2>
                    <p className="text-xs text-[#75676B]">Foto berganti otomatis dengan efek cross-fade di Hero Beranda.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddHeroSlide}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F7] hover:bg-[#FBF0F2] text-[#B84A5E] text-xs font-semibold border border-[#F3D9DE] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Slide</span>
                </button>
              </div>

              {heroSlides.length === 0 ? (
                <div className="p-8 text-center bg-[#FAF6F7] rounded-xl border border-dashed border-[#E0D4D8]">
                  <p className="text-xs text-[#8C8084]">
                    Belum ada foto slide kustom. Sistem akan memakai slide foto default bawaan.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {heroSlides.map((slide, idx) => (
                    <div
                      key={slide.id || idx}
                      className="p-4 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#2E2427]">Slide #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveHeroSlide(idx)}
                          className="p-1 rounded-lg text-[#8F2939] hover:bg-[#FDF4F5] transition-colors"
                          title="Hapus slide ini"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1.5">
                          <label className="font-semibold text-[#2E2427]">Unggah Foto Slide (WebP)</label>
                          <ImageUploader
                            currentImageUrl={slide.imageUrl}
                            bucketName="products"
                            folder="hero-slides"
                            onUploadSuccess={({ publicUrl }) =>
                              handleUpdateHeroSlide(idx, "imageUrl", publicUrl)
                            }
                            onRemove={() => handleUpdateHeroSlide(idx, "imageUrl", "")}
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="space-y-1">
                            <label className="font-semibold text-[#2E2427]">Judul Karya / Keterangan</label>
                            <input
                              type="text"
                              value={slide.title || ""}
                              onChange={(e) => handleUpdateHeroSlide(idx, "title", e.target.value)}
                              placeholder="Misal: Tas Rajut Bunga Daisy"
                              className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-semibold text-[#2E2427]">Badge Melayang Atas</label>
                            <input
                              type="text"
                              value={slide.topBadge || ""}
                              onChange={(e) => handleUpdateHeroSlide(idx, "topBadge", e.target.value)}
                              placeholder="Misal: 100% Buatan Tangan"
                              className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-semibold text-[#2E2427]">Badge Melayang Bawah</label>
                            <input
                              type="text"
                              value={slide.bottomBadge || ""}
                              onChange={(e) => handleUpdateHeroSlide(idx, "bottomBadge", e.target.value)}
                              placeholder="Misal: Kota Padang"
                              className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Judul & Deskripsi Seksi-Seksi Beranda */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <LayoutTemplate className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">
                    Judul &amp; Deskripsi Seksi Beranda
                  </h2>
                  <p className="text-xs text-[#75676B]">
                    Sesuaikan judul dan teks pengantar setiap bab seksi di Beranda publik.
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                {/* Seksi Koleksi Pilihan */}
                <div className="p-3.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-2">
                  <span className="font-bold text-[#B84A5E]">Bab 2: Koleksi Pilihan</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={featuredTitle}
                      onChange={(e) => setFeaturedTitle(e.target.value)}
                      placeholder="Judul Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                    <input
                      type="text"
                      value={featuredSubtitle}
                      onChange={(e) => setFeaturedSubtitle(e.target.value)}
                      placeholder="Deskripsi Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                  </div>
                </div>

                {/* Seksi Cerita & Ulasan */}
                <div className="p-3.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-2">
                  <span className="font-bold text-[#B84A5E]">Bab 3: Cerita &amp; Ulasan Pelanggan</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={testimonialsTitle}
                      onChange={(e) => setTestimonialsTitle(e.target.value)}
                      placeholder="Judul Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                    <input
                      type="text"
                      value={testimonialsSubtitle}
                      onChange={(e) => setTestimonialsSubtitle(e.target.value)}
                      placeholder="Deskripsi Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                  </div>
                </div>

                {/* Seksi Alur Pemesanan */}
                <div className="p-3.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-2">
                  <span className="font-bold text-[#B84A5E]">Bab 4: Cara Pemesanan</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={howToOrderTitle}
                      onChange={(e) => setHowToOrderTitle(e.target.value)}
                      placeholder="Judul Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                    <input
                      type="text"
                      value={howToOrderSubtitle}
                      onChange={(e) => setHowToOrderSubtitle(e.target.value)}
                      placeholder="Deskripsi Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                  </div>
                </div>

                {/* Seksi Tanya Jawab Cepat */}
                <div className="p-3.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-2">
                  <span className="font-bold text-[#B84A5E]">Bab 5: Tanya Jawab Cepat (FAQ)</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={faqTitle}
                      onChange={(e) => setFaqTitle(e.target.value)}
                      placeholder="Judul Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                    <input
                      type="text"
                      value={faqSubtitle}
                      onChange={(e) => setFaqSubtitle(e.target.value)}
                      placeholder="Deskripsi Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                  </div>
                </div>

                {/* Seksi Workshop Studio */}
                <div className="p-3.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-2">
                  <span className="font-bold text-[#B84A5E]">Bab 6: Workshop Studio Padang</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={studioSectionTitle}
                      onChange={(e) => setStudioSectionTitle(e.target.value)}
                      placeholder="Judul Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                    <input
                      type="text"
                      value={studioSectionSubtitle}
                      onChange={(e) => setStudioSectionSubtitle(e.target.value)}
                      placeholder="Deskripsi Seksi"
                      className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: NAVBAR & FOOTER
            ========================================================================= */}
        {activeTab === "navbar_footer" && (
          <div className="space-y-6">
            {/* Pengaturan Navbar */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <PanelTop className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">Navigasi Atas (Navbar)</h2>
                  <p className="text-xs text-[#75676B]">Identitas brand di navbar dan banner pengumuman atas.</p>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Nama Brand Studio</label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] font-bold focus:outline-hidden focus:border-[#B84A5E] focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Subtitle Slogan Navbar</label>
                    <input
                      type="text"
                      value={navbarSubtitle}
                      onChange={(e) => setNavbarSubtitle(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Banner Pengumuman Promo Atas */}
                <div className="p-4 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-[#B84A5E]" />
                      <span className="font-semibold text-[#2E2427]">Banner Pengumuman / Promo Atas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsAnnouncementActive(!isAnnouncementActive)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          isAnnouncementActive ? "bg-[#B84A5E]" : "bg-[#D8CACE]"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            isAnnouncementActive ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                      <span className="text-[11px] text-[#6E6266]">
                        {isAnnouncementActive ? "Aktif" : "Mati"}
                      </span>
                    </div>
                  </div>

                  {isAnnouncementActive && (
                    <div className="space-y-1.5">
                      <label className="font-semibold text-[#2E2427]">Teks Pengumuman</label>
                      <input
                        type="text"
                        value={announcementText}
                        onChange={(e) => setAnnouncementText(e.target.value)}
                        placeholder="Contoh: Gratis Ongkos Kirim untuk Seluruh Wilayah Kota Padang!"
                        className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-[#2E2427]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Pengaturan Footer & Media Sosial */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <Share2 className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">Footer &amp; Media Sosial</h2>
                  <p className="text-xs text-[#75676B]">Tautan media sosial resmi studio dan teks penutup.</p>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Deskripsi Singkat Studio di Footer</label>
                  <textarea
                    rows={2}
                    value={footerDescription}
                    onChange={(e) => setFooterDescription(e.target.value)}
                    className="w-full p-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Link Instagram Resmi</label>
                    <input
                      type="url"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder="https://instagram.com/..."
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Link TikTok Resmi</label>
                    <input
                      type="url"
                      value={tiktokUrl}
                      onChange={(e) => setTiktokUrl(e.target.value)}
                      placeholder="https://tiktok.com/@..."
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Link Facebook Resmi</label>
                    <input
                      type="url"
                      value={facebookUrl}
                      onChange={(e) => setFacebookUrl(e.target.value)}
                      placeholder="https://facebook.com/..."
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Teks Hak Cipta (Copyright)</label>
                  <input
                    type="text"
                    value={copyrightText}
                    onChange={(e) => setCopyrightText(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: WORKSHOP & KONTAK
            ========================================================================= */}
        {activeTab === "workshop_contact" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <Building2 className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">
                    Lokasi Fisik Workshop Padang &amp; WhatsApp
                  </h2>
                  <p className="text-xs text-[#75676B]">
                    Alamat studio bersifat 100% dinamis dan bebas diubah kapan saja sesuai alamat fisik toko Anda.
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Alamat Fisik Workshop Lengkap</label>
                  <textarea
                    rows={2}
                    value={fullAddress}
                    onChange={(e) => setFullAddress(e.target.value)}
                    placeholder="Contoh: Jl. Alai Parak Kopi No. 14, Padang Utara, Kota Padang"
                    className="w-full p-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Kota Wilayah</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Nomor WhatsApp Utama</label>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="6281234567890"
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-[#2E2427]">Jam Operasional Workshop</label>
                    <input
                      type="text"
                      value={workshopHours}
                      onChange={(e) => setWorkshopHours(e.target.value)}
                      placeholder="Senin - Sabtu: 09.00 - 17.00 WIB"
                      className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>
                </div>

                {/* Google Maps Navigasi & Embed Iframe */}
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Tautan Langsung Google Maps</label>
                  <input
                    type="url"
                    value={googleMapsUrl}
                    onChange={(e) => setGoogleMapsUrl(e.target.value)}
                    placeholder="https://maps.app.goo.gl/..."
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                  <p className="text-[11px] text-[#8C8084]">
                    Tautan yang dibuka ketika pembeli menekan tombol &quot;Buka di Google Maps&quot;.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">URL Iframe Embed Google Maps</label>
                  <input
                    type="text"
                    value={googleMapsEmbedUrl}
                    onChange={(e) => setGoogleMapsEmbedUrl(sanitizeEmbedUrl(e.target.value))}
                    placeholder="https://www.google.com/maps/embed?pb=..."
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                  <p className="text-[11px] text-[#8C8084]">
                    Tempelkan URL atau kode &lt;iframe&gt; dari Google Maps Share &gt; Embed Map.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: ATURAN PRE-ORDER & REKENING
            ========================================================================= */}
        {activeTab === "po_rules_bank" && (
          <div className="space-y-6">
            {/* Aturan DP & Estimasi PO */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <CreditCard className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">
                    Skema Down Payment (DP) &amp; Estimasi PO
                  </h2>
                  <p className="text-xs text-[#75676B]">
                    Persentase DP wajib (minimal 20%) dan waktu standar pengerjaan produk kriya.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">Default DP Pre-Order (%)</label>
                  <input
                    type="number"
                    min="10"
                    max="100"
                    value={defaultDpPercent}
                    onChange={(e) => setDefaultDpPercent(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">PO Rajutan (Hari)</label>
                  <input
                    type="number"
                    min="1"
                    value={crochetPoDays}
                    onChange={(e) => setCrochetPoDays(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">PO Aksesoris (Hari)</label>
                  <input
                    type="number"
                    min="1"
                    value={accessoriesPoDays}
                    onChange={(e) => setAccessoriesPoDays(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#2E2427]">PO Souvenir (Hari)</label>
                  <input
                    type="number"
                    min="1"
                    value={souvenirPoDays}
                    onChange={(e) => setSouvenirPoDays(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                </div>
              </div>
            </div>

            {/* Rekening Bank Transfer */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-[#F3E8EB] pb-3">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-[#B84A5E]" />
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">
                      Rekening Bank Pembayaran DP &amp; Lunas
                    </h2>
                    <p className="text-xs text-[#75676B]">
                      Nomor rekening tujuan transfer yang otomatis dicantumkan di pesan draf WhatsApp.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddBankAccount}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F7] hover:bg-[#FBF0F2] text-[#B84A5E] text-xs font-semibold border border-[#F3D9DE] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Rekening</span>
                </button>
              </div>

              <div className="space-y-3">
                {bankAccounts.map((account, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] flex flex-col sm:flex-row items-center gap-3 text-xs"
                  >
                    <div className="w-full sm:w-1/3 space-y-1">
                      <label className="font-semibold text-[#2E2427]">Nama Bank</label>
                      <input
                        type="text"
                        value={account.bankName}
                        onChange={(e) => handleUpdateBankAccount(idx, "bankName", e.target.value)}
                        placeholder="Contoh: Bank BCA"
                        className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                      />
                    </div>

                    <div className="w-full sm:w-1/3 space-y-1">
                      <label className="font-semibold text-[#2E2427]">Nomor Rekening</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={account.accountNumber}
                          onChange={(e) => handleUpdateBankAccount(idx, "accountNumber", e.target.value)}
                          placeholder="Contoh: 1234567890"
                          className="w-full h-9 pl-3 pr-8 rounded-xl bg-white border border-[#E0D4D8] font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => handleCopyAccount(account, idx)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8C8084] hover:text-[#B84A5E]"
                          title="Salin nomor"
                        >
                          {copiedAccountIndex === idx ? (
                            <Check className="w-3.5 h-3.5 text-[#3C6E47]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="w-full sm:w-1/3 space-y-1">
                      <label className="font-semibold text-[#2E2427]">Atas Nama Pemilik</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={account.accountHolder}
                          onChange={(e) => handleUpdateBankAccount(idx, "accountHolder", e.target.value)}
                          placeholder="Shafina Craft"
                          className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8]"
                        />
                        {bankAccounts.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveBankAccount(idx)}
                            className="p-2 rounded-xl text-[#8F2939] hover:bg-[#FDF4F5] transition-colors shrink-0"
                            title="Hapus rekening"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            BAR AKSI SIMPAN MELAYANG DI BAWAH (STICKY BOTTOM BAR)
            ========================================================================= */}
        <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#EFE6E9] shadow-lg flex items-center justify-between gap-4">
          <div className="text-xs text-[#6E6266] hidden sm:block">
            Tekan <strong>Simpan Perubahan</strong> untuk menerapkan ke halaman publik Shafina Craft.
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Simpan Semua Pengaturan</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
