import { useState, useEffect, useRef } from "react";
import {
  Save,
  Loader2,
  Building2,
  CreditCard,
  Plus,
  Trash2,
  AlertCircle,
  Images,
  LayoutTemplate,
  PanelTop,
  Megaphone,
  Share2,
} from "lucide-react";
import ImageUploader from "../../components/admin/ImageUploader";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import ProductPhotoPicker from "../../components/admin/ProductPhotoPicker";
import { copyImageToFolder } from "../../lib/supabase/storage";
import { getBusinessSettingsForAdmin, updateBusinessSettings } from "../../lib/supabase/settings";
import { getCategories, updateCategory } from "../../lib/supabase/categories";
import { useAdminToast } from "../../context/useAdminToast";
import { useImageCleanup } from "../../lib/hooks/useImageCleanup";
import { normalizeWhatsappNumber, formatWhatsappDisplay, buildWhatsappUrl } from "../../lib/utils/whatsapp";

// Nama ramah untuk kolom yang mungkin belum ada di database (dilaporkan bila penyimpanan melewatinya)
const FIELD_LABELS = {
  facebook_url: "Tautan Facebook",
  announcement_text: "Teks banner pengumuman",
  is_announcement_active: "Status banner pengumuman",
  copyright_text: "Teks hak cipta",
  footer_description: "Deskripsi footer",
  hero_headline: "Judul utama Beranda",
  hero_subtitle: "Subjudul Beranda",
  hero_cta_primary: "Tombol utama Beranda",
  hero_cta_secondary: "Tombol kedua Beranda",
  catalog_mode: "Mode katalog",
};

// Format jam simpan terakhir dalam bahasa Indonesia, misal "25 Nov 2026, 14.05"
function formatSavedAt(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

/**
 * Halaman Pengaturan Usaha & Tampilan Landing Page Shafina Craft
 * Terbagi menjadi 4 Tab Menu terorganisir:
 * 1. Tampilan Beranda & Seksi (Hero, Headline, Slideshow, Judul Seksi)
 * 2. Navbar & Footer (Logo, Slogan, Banner Promo, Medsos termasuk Facebook, Copyright)
 * 3. Workshop & Kontak (Alamat Fisik Padang Dinamis, Google Maps, WhatsApp, Jam Operasional)
 * 4. Aturan PO & Rekening (DP minimal 20%, Durasi standar PO, Rekening Bank)
 */
export default function AdminSettingsPage() {
  // Notifikasi simpan memakai toast yang sama dengan halaman Produk, Kategori, Ulasan, dan FAQ
  const { showToast } = useAdminToast();
  // Foto slide yang terakhir tersimpan di server, dipakai untuk menghapus file slide lama setelah simpan
  const { trackUpload, commitImages } = useImageCleanup();
  const savedSlideUrlsRef = useRef([]);
  // Nomor slide yang sedang memilih foto dari katalog (null = dialog tertutup)
  const [photoPickerSlideIndex, setPhotoPickerSlideIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("home_sections");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState("idle"); // "idle" | "saved" | "failed"

  // Durasi PO per kategori dibaca langsung dari tabel categories (kategori buatan admin)
  const [categories, setCategories] = useState([]);
  const [categoryPoDays, setCategoryPoDays] = useState({}); // { [categoryId]: "30" }
  const [categoriesError, setCategoriesError] = useState("");
  // Status muat & simpan yang jujur: admin selalu tahu apakah data sudah sampai ke server
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [lastSavedAt, setLastSavedAt] = useState("");
  const [droppedFieldsWarning, setDroppedFieldsWarning] = useState("");

  // =========================================================================
  // TAB 1: TAMPILAN BERANDA & SEKSI
  // =========================================================================
  const [heroHeadline, setHeroHeadline] = useState(
    "Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita"
  );
  const [heroSubtitle, setHeroSubtitle] = useState(
    "Shafina Craft menghadirkan karya kriya dan rajutan handmade berkualitas tinggi khas Kota Padang. Tersedia koleksi siap kirim dengan harga pasti serta layanan pesanan custom warna benang, bordir inisial nama, hingga souvenir acara istimewa dengan komitmen DP 20% yang transparan."
  );
  const [heroCtaPrimary, setHeroCtaPrimary] = useState("Jelajahi Koleksi");
  const [heroCtaSecondary, setHeroCtaSecondary] = useState("Konsultasi Desain Custom");
  const [heroSlides, setHeroSlides] = useState([]);

  // Judul & Subjudul Tiap Seksi Beranda
  const [featuredTitle, setFeaturedTitle] = useState("Koleksi Pilihan Terfavorit");
  const [featuredSubtitle, setFeaturedSubtitle] = useState(
    "Jelajahi karya rajutan dan aksesoris kriya paling digemari. Tersedia pilihan siap kirim berharga pasti maupun kustomisasi warna dan nama."
  );
  const [testimonialsTitle, setTestimonialsTitle] = useState("Cerita & Kepuasan Pelanggan");
  const [testimonialsSubtitle, setTestimonialsSubtitle] = useState(
    "Ulasan jujur dari para pecinta kriya rajutan dan pemesan souvenir kustom Shafina Craft."
  );
  const [howToOrderTitle, setHowToOrderTitle] = useState("Cara Pemesanan & Alur Kustomisasi");
  const [howToOrderSubtitle, setHowToOrderSubtitle] = useState(
    "Pilih jalur pemesanan yang paling sesuai dengan kebutuhan Anda: beli cepat karya siap kirim atau pesan rajutan custom sesuai imajinasi Anda."
  );
  const [faqTitle, setFaqTitle] = useState("Pertanyaan yang Sering Diajukan");
  const [faqSubtitle, setFaqSubtitle] = useState(
    "Jawaban cepat seputar komitmen DP minimal 20%, estimasi waktu pembuatan rajutan rapi, serta fasilitas gratis ongkir wilayah Padang."
  );
  const [studioSectionTitle, setStudioSectionTitle] = useState("Kunjungi Studio Kami di Kota Padang");
  const [studioSectionSubtitle, setStudioSectionSubtitle] = useState(
    "Melihat langsung sampel serat benang rajut, berdiskusi mengenai souvenir pernikahan, atau mengambil pesanan secara mandiri tanpa biaya kirim."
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
  const [instagramUrl, setInstagramUrl] = useState("");
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");

  // =========================================================================
  // TAB 3: WORKSHOP & KONTAK
  // =========================================================================
  const [fullAddress, setFullAddress] = useState("");
  const [city, setCity] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [altWhatsappNumber, setAltWhatsappNumber] = useState("");
  const [googleMapsUrl, setGoogleMapsUrl] = useState("");
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState("");
  const [workshopHours, setWorkshopHours] = useState("");

  // =========================================================================
  // TAB 4: ATURAN PRE-ORDER & REKENING
  // =========================================================================
  const [freeShippingCoverage, setFreeShippingCoverage] = useState("Sekitaran Kota Padang");
  const [catalogMode, setCatalogMode] = useState("hybrid");

  // Rekening Bank
  const [bankAccounts, setBankAccounts] = useState([]);
  // Perubahan belum disimpan & penghapusan yang menunggu konfirmasi
  const [isDirty, setIsDirty] = useState(false);
  const [pendingRemoval, setPendingRemoval] = useState(null); // { type: "slide" | "bank", index, label }

  // Langkah 0: Peringatan peramban bila admin menutup/memuat ulang tab sebelum menyimpan
  useEffect(() => {
    if (!isDirty) return undefined;
    function handleBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  // Langkah 1: Ambil data konfigurasi dari database Supabase (satu-satunya sumber data)
  useEffect(() => {
    let ignore = false;

    async function loadSettings() {
      try {
        setLoadError("");
        const data = await getBusinessSettingsForAdmin();

        if (!ignore && data) {
          if (data.updated_at) setLastSavedAt(data.updated_at);
          // Tab 1: Hero & Seksi
          if (data.hero_headline) setHeroHeadline(data.hero_headline);
          if (data.hero_subtitle) setHeroSubtitle(data.hero_subtitle);
          if (data.hero_cta_primary) setHeroCtaPrimary(data.hero_cta_primary);
          if (data.hero_cta_secondary) setHeroCtaSecondary(data.hero_cta_secondary);
          if (Array.isArray(data.hero_slides)) {
            setHeroSlides(data.hero_slides);
            savedSlideUrlsRef.current = data.hero_slides.map((slide) => slide.imageUrl).filter(Boolean);
          }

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
          if (data.navbar_subtitle) setNavbarSubtitle(data.navbar_subtitle);
          if (data.is_announcement_active !== undefined) setIsAnnouncementActive(data.is_announcement_active);
          if (data.announcement_text) setAnnouncementText(data.announcement_text);

          if (data.footer_description || data.description)
            setFooterDescription(data.footer_description || data.description);
          if (data.copyright_text) setCopyrightText(data.copyright_text);
          if (data.instagram_url !== undefined) setInstagramUrl(data.instagram_url || "");
          if (data.tiktok_url !== undefined) setTiktokUrl(data.tiktok_url || "");
          if (data.facebook_url !== undefined) setFacebookUrl(data.facebook_url || "");

          // Tab 3: Workshop & Kontak
          if (data.full_address !== undefined) setFullAddress(data.full_address || "");
          if (data.city !== undefined) setCity(data.city || "");
          if (data.whatsapp_number !== undefined) setWhatsappNumber(data.whatsapp_number || "");
          if (data.alt_whatsapp_number !== undefined) setAltWhatsappNumber(data.alt_whatsapp_number || "");
          if (data.google_maps_url !== undefined) setGoogleMapsUrl(data.google_maps_url || "");
          if (data.google_maps_embed_url !== undefined) setGoogleMapsEmbedUrl(data.google_maps_embed_url || "");
          if (data.workshop_hours !== undefined) setWorkshopHours(data.workshop_hours || "");

          // Tab 4: Aturan PO & Rekening
          if (data.free_shipping_coverage) setFreeShippingCoverage(data.free_shipping_coverage);
          if (data.catalog_mode) setCatalogMode(data.catalog_mode);

          if (Array.isArray(data.bank_accounts)) {
            setBankAccounts(data.bank_accounts);
          }
        }

        if (!ignore) setIsLoading(false);
      } catch (error) {
        if (!ignore) {
          console.error("[AdminSettingsPage.loadSettings] Kendala saat memuat pengaturan:", {
            errorMessage: error?.message,
            errorCause: error?.cause?.message,
            errorStack: error?.stack,
          });
          // Form TIDAK ditampilkan bila data gagal dimuat, agar nilai bawaan tidak menimpa data server
          setLoadError(error?.message || "Maaf, pengaturan toko belum berhasil dimuat.");
          setIsLoading(false);
        }
      }
    }

    loadSettings();

    // Langkah 1.1: Ambil daftar kategori untuk isian durasi PO per kategori
    getCategories()
      .then((list) => {
        if (ignore) return;
        const safeList = Array.isArray(list) ? list : [];
        setCategories(safeList);
        setCategoryPoDays(Object.fromEntries(safeList.map((cat) => [cat.id, String(cat.defaultPoDays)])));
        setCategoriesError("");
      })
      .catch((error) => {
        console.error("[AdminSettingsPage] Gagal memuat kategori untuk durasi PO:", { errorMessage: error?.message });
        if (!ignore) setCategoriesError("Daftar kategori belum berhasil dimuat. Muat ulang halaman untuk mencoba lagi.");
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Langkah 1.1: Validasi nomor WhatsApp secara langsung (dipakai untuk pratinjau & blokir simpan)
  const normalizedWhatsapp = normalizeWhatsappNumber(whatsappNumber);
  const whatsappTestUrl = buildWhatsappUrl(normalizedWhatsapp, "Tes dari halaman Pengaturan Shafina Craft.");

  // Manajemen Rekening Bank
  function handleAddBankAccount() {
    setBankAccounts((prev) => [
      ...prev,
      // Nama bank dikosongkan agar tidak ada rekening contoh yang tersimpan tanpa sengaja
      { bankName: "", accountNumber: "", accountHolder: brandName || "" },
    ]);
    setIsDirty(true);
  }

  function handleUpdateBankAccount(index, field, value) {
    setBankAccounts((prev) =>
      prev.map((acc, i) => (i === index ? { ...acc, [field]: value } : acc))
    );
  }

  function handleRemoveBankAccount(index) {
    setBankAccounts((prev) => prev.filter((_, i) => i !== index));
    setIsDirty(true);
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
        topBadge: "",
      },
    ]);
    setIsDirty(true);
  }

  function handleUpdateHeroSlide(index, field, value) {
    setHeroSlides((prev) =>
      prev.map((slide, i) => (i === index ? { ...slide, [field]: value } : slide))
    );
  }

  function handleRemoveHeroSlide(index) {
    setHeroSlides((prev) => prev.filter((_, i) => i !== index));
    setIsDirty(true);
  }

  // Langkah 1.5: Konfirmasi sebelum menghapus slide/rekening (penghapusan baru berlaku setelah Simpan)
  function handleConfirmRemoval() {
    if (!pendingRemoval) return;
    if (pendingRemoval.type === "slide") handleRemoveHeroSlide(pendingRemoval.index);
    else handleRemoveBankAccount(pendingRemoval.index);
    setPendingRemoval(null);
  }

  // Langkah 1.55: Pakai foto produk dari katalog untuk slide.
  // Foto DISALIN ke folder hero-slides/ agar slide punya file sendiri: menghapus produk tidak
  // merusak slide, dan menghapus slide tidak menghapus foto produk. Error dilempar ke dialog pemilih.
  async function handlePickCatalogPhoto(product) {
    const slideIndex = photoPickerSlideIndex;
    if (slideIndex == null) return;
    const { publicUrl } = await copyImageToFolder(product.image_url, "hero-slides");
    trackUpload(publicUrl);
    setHeroSlides((prev) =>
      prev.map((slide, i) =>
        i === slideIndex ? { ...slide, imageUrl: publicUrl, title: slide.title || product.name || "" } : slide
      )
    );
    // Pemilihan terjadi di dialog (di luar <form>), jadi tandai perubahan secara manual
    setIsDirty(true);
  }

  // Langkah 1.6: Tampilkan masalah isian lewat toast merah, lalu buka tab tempat isian itu berada
  function rejectSave(tabId, message) {
    setActiveTab(tabId);
    setSaveStatus("failed");
    showToast({ tone: "error", message });
  }

  // Langkah 2: Handler Simpan Pengaturan Keseluruhan
  async function handleSubmit(e) {
    if (e) e.preventDefault();

    setSaveStatus("idle");
    setDroppedFieldsWarning("");

    // Langkah 2.1: Nomor WhatsApp wajib valid. Nomor kosong/salah akan menyembunyikan atau
    // merusak SEMUA tombol WhatsApp di situs publik, jadi penyimpanan diblokir.
    if (!normalizedWhatsapp) {
      rejectSave(
        "workshop_contact",
        "Nomor WhatsApp belum valid. Tulis nomor seperti 0812-3456-7890 atau 6281234567890."
      );
      return;
    }

    // Langkah 2.1.0: Durasi PO setiap kategori minimal 1 hari
    const changedCategories = categories.filter(
      (cat) => Number(categoryPoDays[cat.id]) !== Number(cat.defaultPoDays)
    );
    const invalidCategory = changedCategories.find((cat) => !(Math.round(Number(categoryPoDays[cat.id])) >= 1));
    if (invalidCategory) {
      rejectSave("po_rules_bank", `Lama pengerjaan PO "${invalidCategory.name}" minimal 1 hari.`);
      return;
    }

    // Langkah 2.1.1: Tautan Google Maps harus benar agar tombol "Buka Google Maps" & peta berfungsi
    const trimmedMapsUrl = googleMapsUrl.trim();
    const trimmedEmbedUrl = sanitizeEmbedUrl(googleMapsEmbedUrl);
    if (trimmedMapsUrl && !/^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(trimmedMapsUrl)) {
      rejectSave("workshop_contact", "Tautan Google Maps belum benar. Salin tautan dari tombol Bagikan di aplikasi Google Maps (diawali https://maps.app.goo.gl/).");
      return;
    }
    if (trimmedEmbedUrl && !/^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(trimmedEmbedUrl)) {
      rejectSave("workshop_contact", 'Kode peta belum benar. Di Google Maps pilih Bagikan > "Sematkan peta", lalu salin kodenya ke sini.');
      return;
    }

    try {
      setIsSaving(true);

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
        whatsapp_number: normalizedWhatsapp,
        alt_whatsapp_number: normalizeWhatsappNumber(altWhatsappNumber),
        google_maps_url: googleMapsUrl.trim(),
        google_maps_embed_url: trimmedEmbedUrl,
        workshop_hours: workshopHours.trim(),

        // Tab 4: Aturan PO & Rekening
        default_dp_percent: 20,
        free_shipping_coverage: freeShippingCoverage.trim(),
        catalog_mode: catalogMode,
        bank_accounts: bankAccounts,
      };

      // Langkah 2.2: Simpan ke server. Fungsi ini melempar error bila gagal (tidak pernah pura-pura berhasil).
      const { savedSettings, droppedFields } = await updateBusinessSettings(payload);
      setWhatsappNumber(normalizedWhatsapp);
      setLastSavedAt(savedSettings?.updated_at || new Date().toISOString());

      // Langkah 2.2.0: Hapus file foto slide yang sudah tidak dipakai (slide dihapus atau fotonya diganti)
      const finalSlideUrls = heroSlides.map((slide) => slide.imageUrl).filter(Boolean);
      await commitImages({ previousUrls: savedSlideUrlsRef.current, finalUrls: finalSlideUrls });
      savedSlideUrlsRef.current = finalSlideUrls;

      // Langkah 2.2.1: Simpan durasi PO kategori yang berubah ke tabel categories
      if (changedCategories.length > 0) {
        try {
          await Promise.all(
            changedCategories.map((cat) => {
              const days = Math.round(Number(categoryPoDays[cat.id]));
              return updateCategory(cat.id, { defaultPoDays: days, defaultPoText: `${days} Hari` });
            })
          );
          setCategories((prev) =>
            prev.map((cat) =>
              changedCategories.some((changed) => changed.id === cat.id)
                ? { ...cat, defaultPoDays: Math.round(Number(categoryPoDays[cat.id])) }
                : cat
            )
          );
        } catch (categoryError) {
          console.error("[AdminSettingsPage.handleSubmit] Gagal menyimpan durasi PO kategori:", {
            errorMessage: categoryError?.message,
            changedCategoryIds: changedCategories.map((cat) => cat.id),
          });
          setSaveStatus("failed");
          showToast({
            tone: "error",
            message: "Pengaturan tersimpan, tetapi lama pengerjaan PO kategori belum tersimpan. Coba simpan lagi.",
          });
          return;
        }
      }

      setSaveStatus("saved");
      setIsDirty(false);
      showToast({ message: "Pengaturan tersimpan. Perubahan sudah tampil di situs." });

      // Langkah 2.3: Laporkan kolom yang dilewati karena database belum dimigrasi
      if (droppedFields.length > 0) {
        const names = droppedFields.map((field) => FIELD_LABELS[field] || field).join(", ");
        setDroppedFieldsWarning(
          `Sebagian isian belum bisa disimpan karena database belum diperbarui: ${names}. Hubungi pengembang untuk menjalankan pembaruan database.`
        );
      }
    } catch (error) {
      console.error("[AdminSettingsPage.handleSubmit] Gagal menyimpan pengaturan:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
        errorStack: error?.stack,
      });
      setSaveStatus("failed");
      showToast({ tone: "error", message: error?.message || "Pengaturan belum tersimpan ke server. Silakan coba lagi." });
    } finally {
      setIsSaving(false);
    }
  }

  // Langkah 3: Daftar seksi Beranda yang judul & deskripsinya bisa diubah (urutan sesuai Beranda)
  const homeSectionFields = [
    {
      key: "featured",
      heading: "Koleksi Pilihan",
      hint: "Deretan produk Terfavorit tepat di bawah foto utama.",
      title: featuredTitle,
      setTitle: setFeaturedTitle,
      description: featuredSubtitle,
      setDescription: setFeaturedSubtitle,
    },
    {
      key: "testimonials",
      heading: "Ulasan Pelanggan",
      hint: "Slider ulasan pembeli yang sudah Anda setujui.",
      title: testimonialsTitle,
      setTitle: setTestimonialsTitle,
      description: testimonialsSubtitle,
      setDescription: setTestimonialsSubtitle,
    },
    {
      key: "how-to-order",
      heading: "Cara Pemesanan",
      hint: "Penjelasan pesan Ready Stock dan pesanan custom (PO).",
      title: howToOrderTitle,
      setTitle: setHowToOrderTitle,
      description: howToOrderSubtitle,
      setDescription: setHowToOrderSubtitle,
    },
    {
      key: "faq",
      heading: "Tanya Jawab (FAQ)",
      hint: "Tiga pertanyaan teratas dari menu FAQ.",
      title: faqTitle,
      setTitle: setFaqTitle,
      description: faqSubtitle,
      setDescription: setFaqSubtitle,
    },
    {
      key: "studio",
      heading: "Workshop",
      hint: "Alamat, jam buka, dan ajakan berkunjung ke workshop.",
      title: studioSectionTitle,
      setTitle: setStudioSectionTitle,
      description: studioSectionSubtitle,
      setDescription: setStudioSectionSubtitle,
    },
  ];

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-[#EFE6E9] p-12 flex flex-col items-center justify-center text-center">
        <Loader2 className="w-7 h-7 text-[#B84A5E] animate-spin mb-3" />
        <p className="text-sm text-[#5E5256]">Memuat pengaturan toko...</p>
      </div>
    );
  }

  // Data gagal dimuat: jangan tampilkan form berisi nilai bawaan yang bisa menimpa data server
  if (loadError) {
    return (
      <div role="alert" className="bg-white rounded-2xl border border-[#F5D5D8] p-8 text-center max-w-md mx-auto">
        <AlertCircle className="w-7 h-7 text-[#9A3849] mx-auto mb-3" aria-hidden="true" />
        <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">{loadError}</p>
        <button
          type="button"
          onClick={() => {
            setIsLoading(true);
            setReloadKey((prev) => prev + 1);
          }}
          className="mt-4 inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
        >
          Coba Lagi
        </button>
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

      {/* Pesan sukses/gagal tampil sebagai toast (sama seperti halaman admin lain).
          Peringatan kolom database yang belum ada tetap berupa banner karena perlu tindakan pengembang. */}
      {droppedFieldsWarning && (
        <div role="status" className="p-4 rounded-xl bg-[#FFF8E6] border border-[#F2DFAE] text-[#6B4E00] text-sm flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{droppedFieldsWarning}</span>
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

      {/* onChange pada form menangkap semua ketikan untuk menandai perubahan belum disimpan */}
      <form onSubmit={handleSubmit} onChange={() => setIsDirty(true)} className="space-y-6">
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
                  <label htmlFor="settings-field-1" className="font-semibold text-[#2E2427]">Judul utama Beranda</label>
                  <input id="settings-field-1"
                    type="text"
                    value={heroHeadline}
                    onChange={(e) => setHeroHeadline(e.target.value)}
                    className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] font-serif focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="settings-field-2" className="font-semibold text-[#2E2427]">Kalimat pengantar</label>
                  <textarea id="settings-field-2"
                    rows={3}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    className="w-full p-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:bg-white leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-3" className="font-semibold text-[#2E2427]">Teks tombol pertama (ke Katalog)</label>
                    <input id="settings-field-3"
                      type="text"
                      value={heroCtaPrimary}
                      onChange={(e) => setHeroCtaPrimary(e.target.value)}
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-4" className="font-semibold text-[#2E2427]">Teks tombol kedua (Konsultasi custom)</label>
                    <input id="settings-field-4"
                      type="text"
                      value={heroCtaSecondary}
                      onChange={(e) => setHeroCtaSecondary(e.target.value)}
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:bg-white"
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
                    <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">Foto slide Beranda</h2>
                    <p className="text-sm text-[#5E5256]">Foto di bagian paling atas Beranda, berganti otomatis. Pilih dari katalog atau unggah baru.</p>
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
                  <p className="text-xs text-[#5E5256]">
                    Belum ada slide. Bagian foto di Beranda disembunyikan sampai Anda menambah slide.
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
                        <span className="text-sm font-bold text-[#2E2427]">Slide {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => setPendingRemoval({ type: "slide", index: idx, label: slide.title || `Slide ${idx + 1}` })}
                          aria-label={`Hapus slide ${idx + 1}`}
                          className="w-11 h-11 rounded-xl text-[#8F2939] hover:bg-[#FDF4F5] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1.5">
                          <p className="text-sm font-semibold text-[#2E2427]">Foto slide</p>
                          {/* key berganti saat foto dipilih dari katalog, agar pratinjau ikut berganti */}
                          <ImageUploader
                            key={slide.imageUrl || "empty"}
                            currentImageUrl={slide.imageUrl}
                            bucketName="products"
                            folder="hero-slides"
                            label="Unggah foto dari galeri"
                            onUploadSuccess={({ publicUrl }) => {
                              trackUpload(publicUrl);
                              handleUpdateHeroSlide(idx, "imageUrl", publicUrl);
                            }}
                            onRemove={() => {
                              handleUpdateHeroSlide(idx, "imageUrl", "");
                              setIsDirty(true);
                            }}
                            extraActions={
                              <button
                                type="button"
                                onClick={() => setPhotoPickerSlideIndex(idx)}
                                className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl border border-[#E0D4D8] bg-white text-sm font-medium text-[#2E2427] hover:bg-[#FAF6F7] cursor-pointer"
                              >
                                <Images className="w-4 h-4" aria-hidden="true" />
                                <span>{slide.imageUrl ? "Ganti dari Katalog" : "Pilih dari Katalog"}</span>
                              </button>
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="space-y-1">
                            <label htmlFor={`slide-title-${idx}`} className="font-semibold text-[#2E2427]">Keterangan foto</label>
                            <input id={`slide-title-${idx}`}
                              type="text"
                              value={slide.title || ""}
                              onChange={(e) => handleUpdateHeroSlide(idx, "title", e.target.value)}
                              placeholder="Misal: Tas Rajut Bunga Daisy"
                              className="w-full min-h-11 px-3 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label htmlFor={`slide-badge-${idx}`} className="font-semibold text-[#2E2427]">Label kecil di pojok foto (opsional)</label>
                            <input id={`slide-badge-${idx}`}
                              type="text"
                              value={slide.topBadge || ""}
                              onChange={(e) => handleUpdateHeroSlide(idx, "topBadge", e.target.value)}
                              placeholder="Misal: 100% Buatan Tangan"
                              className="w-full min-h-11 px-3 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427]"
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
                  <p className="text-sm text-[#5E5256]">
                    Teks ini tampil sebagai judul dan kalimat pembuka di setiap bagian Beranda.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {homeSectionFields.map((section) => (
                  <fieldset key={section.key} className="p-3.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] space-y-3">
                    <legend className="sr-only">{section.heading}</legend>
                    <div>
                      <p className="text-sm font-bold text-[#9A3849]">{section.heading}</p>
                      <p className="text-xs md:text-sm text-[#5E5256]">{section.hint}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label htmlFor={`home-section-${section.key}-title`} className="block text-sm font-semibold text-[#2E2427]">
                          Judul seksi
                        </label>
                        <input
                          id={`home-section-${section.key}-title`}
                          type="text"
                          value={section.title}
                          onChange={(e) => section.setTitle(e.target.value)}
                          className="w-full min-h-11 px-3 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8] text-[#2E2427]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor={`home-section-${section.key}-description`} className="block text-sm font-semibold text-[#2E2427]">
                          Deskripsi singkat
                        </label>
                        <textarea
                          id={`home-section-${section.key}-description`}
                          rows={3}
                          value={section.description}
                          onChange={(e) => section.setDescription(e.target.value)}
                          className="w-full px-3 py-2.5 text-base md:text-sm leading-relaxed rounded-xl bg-white border border-[#E0D4D8] text-[#2E2427]"
                        />
                      </div>
                    </div>
                  </fieldset>
                ))}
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
                    <label htmlFor="settings-field-7" className="font-semibold text-[#2E2427]">Nama Brand Studio</label>
                    <input id="settings-field-7"
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-8" className="font-semibold text-[#2E2427]">Subtitle Slogan Navbar</label>
                    <input id="settings-field-8"
                      type="text"
                      value={navbarSubtitle}
                      onChange={(e) => setNavbarSubtitle(e.target.value)}
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:bg-white"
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
                      <label htmlFor="settings-field-9" className="font-semibold text-[#2E2427]">Teks Pengumuman</label>
                      <input id="settings-field-9"
                        type="text"
                        value={announcementText}
                        onChange={(e) => setAnnouncementText(e.target.value)}
                        placeholder="Contoh: Gratis Ongkos Kirim untuk Seluruh Wilayah Kota Padang!"
                        className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8] text-[#2E2427]"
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
                  <label htmlFor="settings-field-10" className="font-semibold text-[#2E2427]">Deskripsi Singkat Studio di Footer</label>
                  <textarea id="settings-field-10"
                    rows={2}
                    value={footerDescription}
                    onChange={(e) => setFooterDescription(e.target.value)}
                    className="w-full p-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-11" className="font-semibold text-[#2E2427]">Link Instagram Resmi</label>
                    <input id="settings-field-11"
                      type="url"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder="https://instagram.com/..."
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-12" className="font-semibold text-[#2E2427]">Link TikTok Resmi</label>
                    <input id="settings-field-12"
                      type="url"
                      value={tiktokUrl}
                      onChange={(e) => setTiktokUrl(e.target.value)}
                      placeholder="https://tiktok.com/@..."
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-13" className="font-semibold text-[#2E2427]">Link Facebook Resmi</label>
                    <input id="settings-field-13"
                      type="url"
                      value={facebookUrl}
                      onChange={(e) => setFacebookUrl(e.target.value)}
                      placeholder="https://facebook.com/..."
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="settings-field-14" className="font-semibold text-[#2E2427]">Teks Hak Cipta (Copyright)</label>
                  <input id="settings-field-14"
                    type="text"
                    value={copyrightText}
                    onChange={(e) => setCopyrightText(e.target.value)}
                    className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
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
                  <label htmlFor="settings-field-15" className="font-semibold text-[#2E2427]">Alamat Fisik Workshop Lengkap</label>
                  <textarea id="settings-field-15"
                    rows={2}
                    value={fullAddress}
                    onChange={(e) => setFullAddress(e.target.value)}
                    placeholder="Contoh: Jl. Alai Parak Kopi No. 14, Padang Utara, Kota Padang"
                    className="w-full p-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-16" className="font-semibold text-[#2E2427]">Kota Wilayah</label>
                    <input id="settings-field-16"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="settings-whatsapp" className="font-semibold text-[#2E2427]">
                      Nomor WhatsApp Utama
                    </label>
                    <input
                      id="settings-whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      onBlur={() => {
                        // Rapikan otomatis ke format 62... saat kolom ditinggalkan (bila nomornya valid)
                        if (normalizedWhatsapp) setWhatsappNumber(normalizedWhatsapp);
                      }}
                      placeholder="Contoh: 0812-3456-7890"
                      aria-invalid={whatsappNumber.trim() !== "" && !normalizedWhatsapp}
                      aria-describedby="settings-whatsapp-hint"
                      className={`w-full h-11 px-3.5 rounded-xl bg-[#FAF6F7] border text-base md:text-sm text-[#2E2427] ${
                        whatsappNumber.trim() !== "" && !normalizedWhatsapp ? "border-[#B84A5E]" : "border-[#E0D4D8]"
                      }`}
                    />
                    <div id="settings-whatsapp-hint" aria-live="polite" className="text-xs md:text-sm leading-relaxed">
                      {normalizedWhatsapp ? (
                        <p className="text-[#256B29]">
                          Pembeli akan chat ke: <strong className="tabular-nums">{formatWhatsappDisplay(normalizedWhatsapp)}</strong>{" "}
                          <a
                            href={whatsappTestUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center min-h-11 font-semibold text-[#9A3849] underline underline-offset-4"
                          >
                            Tes chat WhatsApp
                          </a>
                        </p>
                      ) : whatsappNumber.trim() ? (
                        <p className="text-[#9A3849]">
                          Nomor belum valid. Gunakan nomor HP Indonesia, misal 0812-3456-7890.
                        </p>
                      ) : (
                        <p className="text-[#9A3849]">
                          Wajib diisi. Tanpa nomor ini, semua tombol WhatsApp di situs disembunyikan.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="settings-field-17" className="font-semibold text-[#2E2427]">Jam Operasional Workshop</label>
                    <input id="settings-field-17"
                      type="text"
                      value={workshopHours}
                      onChange={(e) => setWorkshopHours(e.target.value)}
                      placeholder="Senin - Sabtu: 09.00 - 17.00 WIB"
                      className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                    />
                  </div>
                </div>

                {/* Google Maps Navigasi & Embed Iframe */}
                <div className="space-y-1.5">
                  <label htmlFor="settings-field-18" className="font-semibold text-[#2E2427]">Tautan Langsung Google Maps</label>
                  <input id="settings-field-18"
                    type="url"
                    value={googleMapsUrl}
                    onChange={(e) => setGoogleMapsUrl(e.target.value)}
                    placeholder="https://maps.app.goo.gl/..."
                    className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                  <p className="text-[11px] text-[#5E5256]">
                    Tautan yang dibuka ketika pembeli menekan tombol &quot;Buka di Google Maps&quot;.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="settings-field-19" className="font-semibold text-[#2E2427]">Kode "Sematkan peta" dari Google Maps</label>
                  <input id="settings-field-19"
                    type="text"
                    value={googleMapsEmbedUrl}
                    onChange={(e) => setGoogleMapsEmbedUrl(sanitizeEmbedUrl(e.target.value))}
                    placeholder="https://www.google.com/maps/embed?pb=..."
                    className="w-full min-h-11 px-3.5 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427]"
                  />
                  <p className="text-[11px] text-[#5E5256]">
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
            {/* Mode katalog global (AGENTS.md aturan 4) */}
            <fieldset className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9]">
              <legend className="sr-only">Mode katalog</legend>
              <h2 className="font-serif-heading text-lg font-semibold text-[#2E2427]">Mode katalog</h2>
              <p className="mt-1 text-sm text-[#5E5256]">Mengatur cara harga tampil di seluruh katalog.</p>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2">
                {[
                  { id: "hybrid", label: "Campuran", hint: "Harga tampil, kecuali produk yang disembunyikan harganya." },
                  { id: "ecommerce", label: "Toko", hint: "Semua produk berharga tampil dengan tombol pesan & keranjang." },
                  { id: "gallery", label: "Galeri", hint: "Semua harga disembunyikan; pembeli bertanya lewat WhatsApp." },
                ].map((mode) => (
                  <label
                    key={mode.id}
                    className={`min-h-11 p-3 rounded-xl border cursor-pointer ${
                      catalogMode === mode.id ? "border-[#B84A5E] bg-[#FBF0F2]" : "border-[#E3D5DA]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="catalog-mode"
                      value={mode.id}
                      checked={catalogMode === mode.id}
                      onChange={() => setCatalogMode(mode.id)}
                      className="sr-only"
                    />
                    <span className={`block text-sm font-semibold ${catalogMode === mode.id ? "text-[#9A3849]" : "text-[#2E2427]"}`}>
                      {mode.label}
                    </span>
                    <span className="block text-xs md:text-sm text-[#5E5256] mt-0.5">{mode.hint}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Aturan DP & Estimasi PO */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#EFE6E9] shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#F3E8EB] pb-3">
                <CreditCard className="w-5 h-5 text-[#B84A5E]" />
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-[#2E2427]">
                    Skema Down Payment (DP) &amp; Estimasi PO
                  </h2>
                  <p className="text-sm text-[#5E5256]">
                    DP tetap 20%. Lama pengerjaan PO mengikuti kategori yang Anda buat di menu Kategori.
                  </p>
                </div>
              </div>

              {/* DP adalah aturan usaha tetap 20% (AGENTS.md aturan 2), ditampilkan tanpa bisa diubah */}
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#2E2427]">DP Pre-Order</p>
                <p className="min-h-11 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-sm text-[#2E2427] flex items-center">
                  20% (aturan tetap usaha)
                </p>
              </div>

              {/* Durasi PO per kategori: satu isian untuk setiap kategori di tabel categories */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#2E2427]">Lama pengerjaan PO per kategori</p>
                <p className="text-xs md:text-sm text-[#5E5256]">
                  Dipakai untuk produk yang belum punya jenis produk. Jenis produk dengan lama pengerjaan sendiri tetap diutamakan.
                </p>
                {categoriesError ? (
                  <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-sm text-[#8F2939]">
                    {categoriesError}
                  </p>
                ) : categories.length === 0 ? (
                  <p className="p-3 rounded-xl bg-[#FAF6F7] text-sm text-[#5E5256]">
                    Belum ada kategori. Buat kategori dulu di menu Kategori.
                  </p>
                ) : (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {categories.map((cat) => (
                      <li key={cat.id} className="space-y-1.5">
                        <label htmlFor={`category-po-days-${cat.id}`} className="block text-sm font-semibold text-[#2E2427]">
                          {cat.name}
                          {!cat.isActive && <span className="ml-1.5 font-normal text-[#5E5256]">(disembunyikan)</span>}
                        </label>
                        <div className="relative">
                          <input
                            id={`category-po-days-${cat.id}`}
                            type="number"
                            inputMode="numeric"
                            min="1"
                            value={categoryPoDays[cat.id] ?? ""}
                            onChange={(e) => setCategoryPoDays((prev) => ({ ...prev, [cat.id]: e.target.value }))}
                            className="w-full min-h-11 pl-3.5 pr-14 text-base md:text-sm rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] tabular-nums"
                          />
                          <span className="absolute inset-y-0 right-3.5 flex items-center text-sm text-[#5E5256] pointer-events-none">
                            hari
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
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
                      <label htmlFor={`bank-name-${idx}`} className="font-semibold text-[#2E2427]">Nama Bank</label>
                      <input id={`bank-name-${idx}`}
                        type="text"
                        value={account.bankName}
                        onChange={(e) => handleUpdateBankAccount(idx, "bankName", e.target.value)}
                        placeholder="Contoh: Bank BCA"
                        className="w-full min-h-11 px-3 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8]"
                      />
                    </div>

                    <div className="w-full sm:w-1/3 space-y-1">
                      <label htmlFor={`bank-number-${idx}`} className="font-semibold text-[#2E2427]">Nomor Rekening</label>
                      <div className="relative">
                        <input id={`bank-number-${idx}`}
                          type="text"
                          value={account.accountNumber}
                          onChange={(e) => handleUpdateBankAccount(idx, "accountNumber", e.target.value)}
                          placeholder="Contoh: 1234567890"
                          className="w-full min-h-11 px-3 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8] font-mono"
                        />
                      </div>
                    </div>

                    <div className="w-full sm:w-1/3 space-y-1">
                      <label htmlFor={`bank-holder-${idx}`} className="font-semibold text-[#2E2427]">Atas Nama Pemilik</label>
                      <div className="flex items-center gap-2">
                        <input id={`bank-holder-${idx}`}
                          type="text"
                          value={account.accountHolder}
                          onChange={(e) => handleUpdateBankAccount(idx, "accountHolder", e.target.value)}
                          placeholder="Shafina Craft"
                          className="w-full min-h-11 px-3 text-base md:text-sm rounded-xl bg-white border border-[#E0D4D8]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setPendingRemoval({
                              type: "bank",
                              index: idx,
                              label: `${account.bankName || "Rekening"} ${account.accountNumber || ""}`.trim(),
                            })
                          }
                          aria-label={`Hapus rekening ${account.bankName || ""}`}
                          className="w-11 h-11 rounded-xl text-[#8F2939] hover:bg-[#FDF4F5] flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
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
        {/* Di ponsel, bar diangkat di atas navigasi bawah admin agar tombol Simpan tidak tertutup */}
        <div className="sticky bottom-[84px] md:bottom-4 z-40 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#EFE6E9] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Status simpan langsung di bar (terlihat tanpa perlu menggulir ke atas) */}
          <div className="text-sm" aria-live="polite">
            {isSaving ? (
              <span className="text-[#5E5256]">Menyimpan ke server...</span>
            ) : saveStatus === "failed" ? (
              <span className="text-[#8F2939] font-medium">Belum tersimpan. Periksa isian, lalu coba lagi.</span>
            ) : isDirty ? (
              <span className="text-[#6B4E00] font-medium">Ada perubahan yang belum disimpan.</span>
            ) : saveStatus === "saved" ? (
              <span className="text-[#166534] font-medium">
                Tersimpan ke server{lastSavedAt ? `, ${formatSavedAt(lastSavedAt)}` : ""}.
              </span>
            ) : lastSavedAt ? (
              <span className="text-[#5E5256]">Terakhir disimpan: {formatSavedAt(lastSavedAt)}</span>
            ) : (
              <span className="text-[#5E5256]">Belum pernah disimpan ke server.</span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-11 px-6 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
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
        </div>
      </form>

      <ConfirmDialog
        isOpen={Boolean(pendingRemoval)}
        onClose={() => setPendingRemoval(null)}
        onConfirm={handleConfirmRemoval}
        title={pendingRemoval ? `Hapus ${pendingRemoval.type === "slide" ? "slide" : "rekening"} "${pendingRemoval.label}"?` : ""}
        description="Penghapusan baru berlaku di situs setelah Anda menekan Simpan Perubahan."
      />

      <ProductPhotoPicker
        isOpen={photoPickerSlideIndex != null}
        onClose={() => setPhotoPickerSlideIndex(null)}
        onSelect={handlePickCatalogPhoto}
        title={photoPickerSlideIndex != null ? `Foto untuk slide ${photoPickerSlideIndex + 1}` : ""}
      />
    </div>
  );
}
