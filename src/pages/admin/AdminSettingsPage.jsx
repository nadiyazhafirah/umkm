import { useState, useEffect } from "react";
import {
  Save,
  Loader2,
  Building2,
  Phone,
  CreditCard,
  Clock,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Images,
  Copy,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ImageUploader from "../../components/admin/ImageUploader";
import { getBusinessSettings, updateBusinessSettings } from "../../lib/supabase/settings";

// Langkah 1: Komponen halaman pengaturan usaha kriya & rekening bank di dashboard pengelola
export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // State profil studio
  const [brandName, setBrandName] = useState("Shafina Craft");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");

  // State kontak & lokasi workshop Padang
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [city, setCity] = useState("Kota Padang");
  const [googleMapsUrl, setGoogleMapsUrl] = useState("");
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState("");
  const [workshopHours, setWorkshopHours] = useState("");

  // State aturan bisnis & durasi PO
  const [defaultDpPercent, setDefaultDpPercent] = useState(20);
  const [crochetPoDays, setCrochetPoDays] = useState(30);
  const [accessoriesPoDays, setAccessoriesPoDays] = useState(14);
  const [souvenirPoDays, setSouvenirPoDays] = useState(14);
  const [freeShippingCoverage, setFreeShippingCoverage] = useState("Wilayah Kota Padang");

  // State rekening bank penerima transfer DP & pelunasan
  const [bankAccounts, setBankAccounts] = useState([
    { bankName: "Bank BCA", accountNumber: "1234567890", accountHolder: "Shafina Craft" },
  ]);
  const [copiedAccountIndex, setCopiedAccountIndex] = useState(null);

  // State media sosial
  const [instagramUrl, setInstagramUrl] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");

  // State slide foto hero (banner utama)
  const [heroSlides, setHeroSlides] = useState([]);

  // Langkah 2: Ambil data pengaturan dari database Supabase secara asinkron
  useEffect(() => {
    let ignore = false;

    async function loadSettings() {
      try {
        const data = await getBusinessSettings();

        if (!ignore && data) {
          setBrandName(data.brand_name || "Shafina Craft");
          setTagline(data.tagline || "");
          setDescription(data.description || "");
          setWhatsappNumber(data.whatsapp_number || "6281234567890");
          setFullAddress(data.full_address || "");
          setCity(data.city || "Kota Padang");
          setGoogleMapsUrl(data.google_maps_url || "");
          setGoogleMapsEmbedUrl(data.google_maps_embed_url || "");
          setWorkshopHours(data.workshop_hours || "Senin - Sabtu: 09.00 - 17.00 WIB");

          setDefaultDpPercent(data.default_dp_percent != null ? data.default_dp_percent : 20);
          setCrochetPoDays(data.default_po_duration_crochet_days || 30);
          setAccessoriesPoDays(data.default_po_duration_accessories_days || 14);
          setSouvenirPoDays(data.default_po_duration_souvenir_days || 14);
          setFreeShippingCoverage(data.free_shipping_coverage || "Wilayah Kota Padang");

          if (Array.isArray(data.bank_accounts) && data.bank_accounts.length > 0) {
            setBankAccounts(data.bank_accounts);
          }

          if (Array.isArray(data.hero_slides)) {
            setHeroSlides(data.hero_slides);
          }

          setInstagramUrl(data.instagram_url || "");
          setTiktokUrl(data.tiktok_url || "");
        }
        if (!ignore) {
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[AdminSettingsPage] Gagal memuat pengaturan usaha:", error);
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

  // Langkah 3: Manajemen penambahan rekening bank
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

  // Langkah 3.1: Salin nomor rekening ke clipboard dengan feedback status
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

  // Langkah 3.1: Pembersih cerdas URL embed Google Maps
  function sanitizeEmbedUrl(rawUrl) {
    if (!rawUrl) return "";
    const match = rawUrl.match(/src=["']([^"']+)["']/i);
    return match ? match[1] : rawUrl.trim();
  }

  function handleEmbedUrlChange(value) {
    const cleanUrl = sanitizeEmbedUrl(value);
    setGoogleMapsEmbedUrl(cleanUrl);
  }

  // Langkah 3.2: Manajemen slide foto Hero Section
  function handleAddHeroSlide() {
    setHeroSlides((prev) => [
      ...prev,
      {
        id: "slide-" + Date.now(),
        imageUrl: "",
        title: "",
        topBadge: "100% Jahitan Tangan",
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

  // Langkah 4: Simpan perubahan ke Supabase
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setIsSaving(true);
      setSuccessMessage("");
      setErrorMessage("");

      const payload = {
        brand_name: brandName.trim(),
        tagline: tagline.trim(),
        description: description.trim(),
        whatsapp_number: whatsappNumber.trim().replace(/\D/g, ""),
        full_address: fullAddress.trim(),
        city: city.trim(),
        google_maps_url: googleMapsUrl.trim(),
        google_maps_embed_url: sanitizeEmbedUrl(googleMapsEmbedUrl),
        workshop_hours: workshopHours.trim(),
        default_dp_percent: Number(defaultDpPercent) || 20,
        default_po_duration_crochet_days: Number(crochetPoDays) || 30,
        default_po_duration_accessories_days: Number(accessoriesPoDays) || 14,
        default_po_duration_souvenir_days: Number(souvenirPoDays) || 14,
        free_shipping_coverage: freeShippingCoverage.trim(),
        bank_accounts: bankAccounts,
        hero_slides: heroSlides,
        instagram_url: instagramUrl.trim(),
        tiktok_url: tiktokUrl.trim(),
      };

      await updateBusinessSettings(payload);
      setSuccessMessage("Pengaturan usaha berhasil diperbarui dan disimpan ke database.");

      // Sembunyikan pesan sukses setelah 4 detik
      setTimeout(() => {
        setSuccessMessage("");
      }, 4000);
    } catch (error) {
      console.error("[AdminSettingsPage] Gagal menyimpan pengaturan:", error);
      setErrorMessage("Gagal menyimpan pengaturan usaha. Silakan coba kembali.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-[#EFE6E9]">
        <Loader2 className="w-7 h-7 animate-spin text-[#B84A5E] mx-auto mb-2" />
        <p className="text-xs text-[#75676B]">Memuat pengaturan usaha Shafina Craft...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2E2427] leading-tight">
            Pengaturan Usaha &amp; Kontak
          </h1>
          <p className="text-xs sm:text-sm text-[#75676B] mt-0.5">
            Konfigurasi profil brand, nomor WhatsApp pesanan, alamat workshop Padang, dan rekening transfer DP.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs sm:text-sm font-medium transition-colors shadow-xs disabled:opacity-50"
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

      {/* Banner Notifikasi Sukses / Error */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-[#2E7D32] text-xs flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </motion.div>
        )}

        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] text-xs flex items-center gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          SEKSI 1: IDENTITAS BRAND STUDIO
          ========================================================================= */}
      <div className="bg-white rounded-2xl p-5 border border-[#EFE6E9] shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#EFE6E9]">
          <Building2 className="w-4 h-4 text-[#B84A5E]" />
          <h2 className="text-sm font-semibold text-[#2E2427]">Profil Usaha Kriya</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">Nama Brand Usaha</label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              required
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">Tagline / Slogan</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Kriya & Rajutan Handmade Cantik Khas Padang"
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>
        </div>

        <div className="text-xs">
          <label className="block font-medium text-[#2E2427] mb-1.5">Deskripsi Profil Usaha</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] leading-relaxed"
          />
        </div>
      </div>

      {/* =========================================================================
          SEKSI 2: KONTAK & WORKSHOP KOTA PADANG
          ========================================================================= */}
      <div className="bg-white rounded-2xl p-5 border border-[#EFE6E9] shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#EFE6E9]">
          <Phone className="w-4 h-4 text-[#B84A5E]" />
          <h2 className="text-sm font-semibold text-[#2E2427]">Kontak WhatsApp &amp; Alamat Workshop</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">
              Nomor WhatsApp Pesanan (Format Internasional: 628...)
            </label>
            <input
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="6281234567890"
              required
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">Jam Operasional Workshop</label>
            <input
              type="text"
              value={workshopHours}
              onChange={(e) => setWorkshopHours(e.target.value)}
              placeholder="Senin - Sabtu: 09.00 - 17.00 WIB"
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>
        </div>

        <div className="text-xs space-y-4">
          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">
              Alamat Fisik Workshop di Padang
            </label>
            <input
              type="text"
              value={fullAddress}
              onChange={(e) => setFullAddress(e.target.value)}
              placeholder="Jl. Alai Parak Kopi No. 14, Padang Utara, Kota Padang"
              required
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-[#2E2427] mb-1.5">
                Tautan Navigasi Google Maps (Aplikasi HP)
              </label>
              <input
                type="url"
                value={googleMapsUrl}
                onChange={(e) => setGoogleMapsUrl(e.target.value)}
                placeholder="https://maps.app.goo.gl/PZNRqv3ecp9t2XKB7"
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
              />
              <p className="text-[11px] text-[#6E6266] mt-1 leading-normal">
                Dari Google Maps &gt; Bagikan &gt; Salin tautan. Membuka aplikasi Google Maps di HP pembeli untuk rute navigasi/GPS.
              </p>
            </div>

            <div>
              <label className="block font-medium text-[#2E2427] mb-1.5">
                URL Iframe Embed Google Maps (Tampilan Web)
              </label>
              <input
                type="text"
                value={googleMapsEmbedUrl}
                onChange={(e) => handleEmbedUrlChange(e.target.value)}
                placeholder="https://www.google.com/maps/embed?pb=..."
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
              />
              <p className="text-[11px] text-[#6E6266] mt-1 leading-normal">
                Dari Google Maps &gt; Bagikan &gt; Sematkan peta. Anda dapat menempelkan seluruh kode &lt;iframe...&gt;, sistem akan otomatis mengambil tautan petanya.
              </p>
            </div>
          </div>

          {/* Pratinjau Peta Interaktif Langsung (Live Preview) */}
          {googleMapsEmbedUrl && (
            <div className="mt-3 p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#2E2427]">
                <span>Pratinjau Peta Workshop (Live Preview):</span>
                <span className="text-xs text-[#137333] font-medium">Peta Valid &amp; Siap Ditampilkan</span>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#EFE6E9] h-48 sm:h-56 bg-white">
                <iframe
                  src={sanitizeEmbedUrl(googleMapsEmbedUrl)}
                  title="Pratinjau Peta Lokasi Workshop Shafina Craft"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          SEKSI 3: KETENTUAN PRE-ORDER & ONGKIR
          ========================================================================= */}
      <div className="bg-white rounded-2xl p-5 border border-[#EFE6E9] shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#EFE6E9]">
          <Clock className="w-4 h-4 text-[#B84A5E]" />
          <h2 className="text-sm font-semibold text-[#2E2427]">Aturan Bisnis PO &amp; Pengiriman</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">Minimal DP PO (%)</label>
            <input
              type="number"
              min="10"
              max="50"
              value={defaultDpPercent}
              onChange={(e) => setDefaultDpPercent(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">PO Rajutan (Hari)</label>
            <input
              type="number"
              min="7"
              max="90"
              value={crochetPoDays}
              onChange={(e) => setCrochetPoDays(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">PO Aksesoris (Hari)</label>
            <input
              type="number"
              min="3"
              max="60"
              value={accessoriesPoDays}
              onChange={(e) => setAccessoriesPoDays(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#2E2427] mb-1.5">PO Souvenir (Hari)</label>
            <input
              type="number"
              min="3"
              max="60"
              value={souvenirPoDays}
              onChange={(e) => setSouvenirPoDays(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>
        </div>

        <div className="text-xs">
          <label className="block font-medium text-[#2E2427] mb-1.5">Cakupan Gratis Ongkir</label>
          <input
            type="text"
            value={freeShippingCoverage}
            onChange={(e) => setFreeShippingCoverage(e.target.value)}
            className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
          />
        </div>
      </div>

      {/* =========================================================================
          SEKSI 4: REKENING BANK & E-WALLET TRANSFER DP
          ========================================================================= */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EFE6E9]">
          <div>
            <div className="flex items-center gap-2.5">
              <CreditCard className="w-4 h-4 text-[#B84A5E]" />
              <h2 className="text-sm font-semibold text-[#2E2427]">
                Rekening Bank &amp; E-Wallet Transfer DP
              </h2>
            </div>
            <p className="text-[11px] text-[#6E6266] mt-0.5">
              Rekening resmi tujuan transfer uang muka komitmen (DP 20%) dan pelunasan dari pembeli kriya/rajutan.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddBankAccount}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6F7] hover:bg-[#F3E8EB] text-[#B84A5E] text-xs font-medium border border-[#F3D9DE] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Rekening</span>
          </button>
        </div>

        {/* Daftar Kartu Rekening Terstruktur dengan Label dan Aksi */}
        <div className="space-y-3.5">
          {bankAccounts.map((account, index) => {
            const isCopied = copiedAccountIndex === index;
            const isPrimary = index === 0;

            return (
              <div
                key={index}
                className="p-4 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] shadow-2xs space-y-3 transition-colors"
              >
                {/* Header Kartu Rekening: Label Indikator + Kelompok Aksi */}
                <div className="flex items-center justify-between pb-2.5 border-b border-[#EFE6E9]/80">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#2E2427]">
                      Rekening #{index + 1}
                    </span>
                    {isPrimary && (
                      <span className="px-2 py-0.5 rounded-md bg-[#FBF0F2] border border-[#F3D9DE] text-[10px] font-semibold text-[#B84A5E]">
                        Rekening Utama
                      </span>
                    )}
                  </div>

                  {/* Kelompok Aksi: Salin Nomor & Hapus */}
                  <div className="flex items-center gap-1.5">
                    {/* Aksi 1: Salin Nomor Rekening */}
                    <button
                      type="button"
                      onClick={() => handleCopyAccount(account, index)}
                      disabled={!account.accountNumber}
                      title={account.accountNumber ? "Salin nomor rekening ke clipboard" : "Masukkan nomor rekening terlebih dahulu"}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E0D4D8] hover:bg-[#FAF6F7] text-[#2E2427] text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#137333]" />
                          <span className="text-[#137333] font-semibold text-[11px]">Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#6E6266]" />
                          <span className="text-[11px] text-[#6E6266]">Salin No.</span>
                        </>
                      )}
                    </button>

                    {/* Aksi 2: Hapus Rekening */}
                    <button
                      type="button"
                      onClick={() => handleRemoveBankAccount(index)}
                      disabled={bankAccounts.length <= 1}
                      title={bankAccounts.length <= 1 ? "Minimal harus ada 1 rekening aktif" : "Hapus rekening ini"}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E0D4D8] hover:bg-[#FDF4F5] hover:border-[#F5D5D8] text-[#B84A5E] text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Hapus</span>
                    </button>
                  </div>
                </div>

                {/* Grid Input dengan Label Eksplisit */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label
                      htmlFor={`bank-name-${index}`}
                      className="block font-medium text-[#2E2427] mb-1"
                    >
                      Nama Bank / Dompet Digital <span className="text-[#B84A5E]">*</span>
                    </label>
                    <input
                      id={`bank-name-${index}`}
                      type="text"
                      value={account.bankName}
                      onChange={(e) => handleUpdateBankAccount(index, "bankName", e.target.value)}
                      placeholder="Contoh: Bank BCA, BRI, Mandiri, DANA"
                      className="w-full h-9 px-3 rounded-lg bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`account-number-${index}`}
                      className="block font-medium text-[#2E2427] mb-1"
                    >
                      Nomor Rekening / No. HP <span className="text-[#B84A5E]">*</span>
                    </label>
                    <input
                      id={`account-number-${index}`}
                      type="text"
                      value={account.accountNumber}
                      onChange={(e) => handleUpdateBankAccount(index, "accountNumber", e.target.value)}
                      placeholder="Contoh: 1234567890"
                      className="w-full h-9 px-3 rounded-lg bg-white border border-[#E0D4D8] text-xs text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`account-holder-${index}`}
                      className="block font-medium text-[#2E2427] mb-1"
                    >
                      Atas Nama Pemilik (A/N) <span className="text-[#B84A5E]">*</span>
                    </label>
                    <input
                      id={`account-holder-${index}`}
                      type="text"
                      value={account.accountHolder}
                      onChange={(e) => handleUpdateBankAccount(index, "accountHolder", e.target.value)}
                      placeholder="Contoh: Shafina Craft / Nadiya"
                      className="w-full h-9 px-3 rounded-lg bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          SEKSI 5: SLIDE FOTO HERO (BANNER UTAMA)
          ========================================================================= */}
      <div className="bg-white rounded-2xl p-5 border border-[#EFE6E9] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EFE6E9]">
          <div className="flex items-center gap-2.5">
            <Images className="w-4 h-4 text-[#B84A5E]" />
            <div>
              <h2 className="text-sm font-semibold text-[#2E2427]">Slide Foto Hero (Halaman Utama)</h2>
              <p className="text-[11px] text-[#6E6266]">
                Kelola foto rajutan yang bergeser otomatis di banner depan serta badge dinamisnya.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddHeroSlide}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6F7] hover:bg-[#F3E8EB] text-[#B84A5E] text-xs font-medium border border-[#F3D9DE] transition-colors cursor-pointer min-h-[36px]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Slide Foto</span>
          </button>
        </div>

        {heroSlides.length === 0 ? (
          <div className="p-4 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] text-center text-xs text-[#6E6266]">
            <p className="font-medium text-[#2E2427] mb-0.5">Belum ada slide foto kustom yang ditambahkan.</p>
            <p className="text-[11px]">
              Halaman depan saat ini menampilkan 3 slide rajutan default studio. Klik tombol &quot;Tambah Slide Foto&quot; di atas untuk mengunggah foto Anda sendiri.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {heroSlides.map((slide, index) => (
              <div
                key={slide.id || index}
                className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#EFE6E9]">
                  <span className="text-xs font-bold text-[#2E2427]">
                    Slide #{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveHeroSlide(index)}
                    className="inline-flex items-center gap-1 text-[11px] text-[#8F2939] hover:text-[#B84A5E] px-2 py-1 rounded-md hover:bg-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Slide</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
                  {/* Pengunggah Foto WebP */}
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-medium text-[#2E2427] mb-1">
                      Foto Slide (Kamera / Galeri HP)
                    </label>
                    <ImageUploader
                      currentImageUrl={slide.imageUrl}
                      bucketName="products"
                      folder="hero"
                      onUploadSuccess={({ publicUrl }) =>
                        handleUpdateHeroSlide(index, "imageUrl", publicUrl)
                      }
                      onRemove={() => handleUpdateHeroSlide(index, "imageUrl", "")}
                    />
                  </div>

                  {/* Pengaturan Teks & Badge Dinamis */}
                  <div className="sm:col-span-7 space-y-2.5 text-xs">
                    <div>
                      <label className="block font-medium text-[#2E2427] mb-1">
                        Judul Karya / Foto
                      </label>
                      <input
                        type="text"
                        value={slide.title || ""}
                        onChange={(e) => handleUpdateHeroSlide(index, "title", e.target.value)}
                        placeholder="Contoh: Tas Rajut Bunga Daisy Pastel"
                        className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block font-medium text-[#2E2427] mb-1">
                          Badge Kiri Atas
                        </label>
                        <input
                          type="text"
                          value={slide.topBadge || ""}
                          onChange={(e) => handleUpdateHeroSlide(index, "topBadge", e.target.value)}
                          placeholder="100% Jahitan Tangan"
                          className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
                        />
                      </div>

                      <div>
                        <label className="block font-medium text-[#2E2427] mb-1">
                          Badge Kanan Bawah
                        </label>
                        <input
                          type="text"
                          value={slide.bottomBadge || ""}
                          onChange={(e) => handleUpdateHeroSlide(index, "bottomBadge", e.target.value)}
                          placeholder="Gratis Ongkir Padang"
                          className="w-full h-9 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* =========================================================================
          TOMBOL SIMPAN AKHIR
          ========================================================================= */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white text-sm font-medium transition-colors shadow-xs disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Menyimpan Pengaturan...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan Pengaturan</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
