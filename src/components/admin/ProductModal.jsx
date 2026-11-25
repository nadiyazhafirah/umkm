import { useState, useEffect } from "react";
import { X, Loader2, Save, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ImageUploader from "./ImageUploader";
import { addProduct, updateProduct } from "../../lib/supabase/products";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";
import { PRODUCT_CATEGORIES } from "../../constants/categories";

/**
 * Modal Tambah & Edit Produk Kriya Studio
 * Menggunakan pola pemisahan dialog container dan content form ber-key untuk inisialisasi state murni tanpa efek samping.
 * Mendukung pemilihan Subkategori cerdas dan deteksi relasi multi-induk otomatis.
 */
export default function ProductModal({
  isOpen,
  onClose,
  onSuccess,
  productToEdit = null,
  availableCategories = null,
  availableSubcategories = null,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 selection:bg-[#B84A5E] selection:text-white"
          onClick={onClose}
        >
          <ProductModalContent
            key={productToEdit?.id || "new-product"}
            onClose={onClose}
            onSuccess={onSuccess}
            productToEdit={productToEdit}
            availableCategories={availableCategories}
            availableSubcategories={availableSubcategories}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProductModalContent({
  onClose,
  onSuccess,
  productToEdit,
  availableCategories,
  availableSubcategories,
}) {
  const isEditing = Boolean(productToEdit);

  // Langkah 1: Inisialisasi daftar kategori & subkategori
  const [categoriesList, setCategoriesList] = useState(
    Array.isArray(availableCategories) && availableCategories.length > 0 ? availableCategories : []
  );
  const [subcategoriesList, setSubcategoriesList] = useState(
    Array.isArray(availableSubcategories) && availableSubcategories.length > 0 ? availableSubcategories : []
  );

  const validCategories =
    categoriesList.length > 0
      ? categoriesList.filter((c) => c.id !== "all")
      : PRODUCT_CATEGORIES.filter((c) => c.id !== "all");

  const [name, setName] = useState(productToEdit?.name || "");
  const [category, setCategory] = useState(
    productToEdit?.category || (validCategories.length > 0 ? validCategories[0].id : "crochet")
  );
  const [subcategory, setSubcategory] = useState(productToEdit?.subcategory || "");

  const [price, setPrice] = useState(productToEdit?.price != null ? String(productToEdit.price) : "");
  const [isStartingPrice, setIsStartingPrice] = useState(Boolean(productToEdit?.is_starting_price));
  const [hidePrice, setHidePrice] = useState(Boolean(productToEdit?.hide_price));
  const [status, setStatus] = useState(productToEdit?.status || "ready");
  const [imageUrl, setImageUrl] = useState(productToEdit?.image_url || "");
  const [storagePath, setStoragePath] = useState(productToEdit?.storage_path || "");
  const [description, setDescription] = useState(productToEdit?.description || "");
  const [isFeatured, setIsFeatured] = useState(Boolean(productToEdit?.is_featured));
  // Penanda portofolio galeri: hanya karya pesanan nyata yang ditampilkan sebagai "Galeri Pesanan"
  const [isPortfolio, setIsPortfolio] = useState(Boolean(productToEdit?.is_portfolio));
  const [portfolioCaption, setPortfolioCaption] = useState(productToEdit?.portfolio_caption || "");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Langkah 1.1: Ambil data kategori & subkategori terkini secara langsung dari Supabase
  useEffect(() => {
    let ignore = false;
    async function fetchTaxonomies() {
      try {
        const [cats, subs] = await Promise.all([
          getCategories({ activeOnly: false }),
          getSubcategories({ activeOnly: false }),
        ]);
        if (!ignore) {
          if (Array.isArray(cats) && cats.length > 0) {
            setCategoriesList(cats);
            if (!productToEdit && !cats.some((c) => c.id === category)) {
              // Durasi PO dihitung otomatis saat simpan (subkategori -> kategori), jadi cukup set kategori di sini
              setCategory(cats[0].id);
            }
          }
          if (Array.isArray(subs)) {
            setSubcategoriesList(subs);
          }
        }
      } catch (err) {
        console.warn("[ProductModal] Kendala saat memuat taksonomi:", err?.message);
      }
    }
    fetchTaxonomies();
    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 2: Handler saat kategori diganti
  function handleCategoryChange(newCategory) {
    setCategory(newCategory);
  }

  // Langkah 3: Handler simpan data produk ke Supabase
  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMessage("Mohon masukkan nama produk.");
      return;
    }

    // Langkah 3.1: Harga wajib (> 0) hanya bila tidak disembunyikan; harga 0 akan tampil sebagai "konsultasi"
    const numericPrice = Number(price);
    if (!hidePrice && (String(price).trim() === "" || isNaN(numericPrice) || numericPrice <= 0)) {
      setErrorMessage("Mohon isi harga produk (lebih dari 0), atau centang \"Sembunyikan harga\" untuk produk konsultasi.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      // Hitung durasi PO otomatis dari subkategori (atau kategori fallback)
      const selectedSub = subcategoriesList.find((s) => s.id === subcategory);
      const matchedCat = validCategories.find((c) => c.id === category);
      const computedPoDays = selectedSub?.poDurationDays || matchedCat?.defaultPoDays || (category === "crochet" ? 30 : 14);

      const payload = {
        name: name.trim(),
        category,
        subcategory: subcategory.trim() || null,
        price: hidePrice ? (isNaN(numericPrice) || numericPrice < 0 ? 0 : numericPrice) : numericPrice,
        is_starting_price: isStartingPrice,
        hide_price: hidePrice,
        status,
        po_duration_days: computedPoDays,
        image_url: imageUrl.trim() || null,
        storage_path: storagePath.trim() || null,
        description: description.trim() || null,
        is_featured: isFeatured,
        is_portfolio: isPortfolio,
        portfolio_caption: isPortfolio ? portfolioCaption.trim() || null : null,
      };

      if (isEditing) {
        await updateProduct(productToEdit.id, payload);
      } else {
        await addProduct(payload);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("[ProductModal] Kendala saat menyimpan produk:", error);
      setErrorMessage(error?.message || "Gagal menyimpan data produk. Silakan coba kembali.");
    } finally {
      setIsSubmitting(false);
    }
  }

  // Kelompokkan subkategori: yang cocok dengan kategori terpilih vs lainnya
  const matchingSubcategories = subcategoriesList.filter(
    (s) =>
      !Array.isArray(s.categoryIds) ||
      s.categoryIds.length === 0 ||
      s.categoryIds.includes(category)
  );

  const otherSubcategories = subcategoriesList.filter(
    (s) =>
      Array.isArray(s.categoryIds) &&
      s.categoryIds.length > 0 &&
      !s.categoryIds.includes(category)
  );

  // Deteksi relasi multi-induk pada subkategori terpilih
  const selectedSubObj = subcategoriesList.find((s) => s.id === subcategory);
  const extraCategoryIds = (selectedSubObj?.categoryIds || []).filter((cid) => cid !== category);
  const extraCategoryNames = extraCategoryIds.map((cid) => {
    const match = validCategories.find((c) => c.id === cid);
    return match?.label || match?.name || cid;
  });

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 16 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 16 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="w-full max-w-lg bg-white rounded-2xl border border-[#EFE6E9] shadow-xl overflow-hidden flex flex-col max-h-[90vh] my-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header Modal */}
      <div className="px-5 py-4 border-b border-[#EFE6E9] flex items-center justify-between bg-white shrink-0">
        <div>
          <h2 className="text-base font-semibold text-[#2E2427] leading-tight">
            {isEditing ? "Edit Produk Kriya" : "Tambah Produk Baru"}
          </h2>
          <p className="text-xs text-[#8C8084] mt-0.5">
            Isi informasi produk untuk katalog etalase Shafina Craft.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#8C8084] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
          aria-label="Tutup formulir modal"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Form Body Scrollable */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
        {/* Banner Error jika ada */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] leading-relaxed"
            >
              {errorMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Upload Foto Produk */}
        <div>
          <label className="block font-medium text-[#2E2427] mb-1.5">
            Foto Produk (WebP Otomatis)
          </label>
          <ImageUploader
            currentImageUrl={imageUrl}
            currentStoragePath={storagePath}
            bucketName="products"
            folder="items"
            onUploadSuccess={({ publicUrl, storagePath: sPath }) => {
              setImageUrl(publicUrl);
              setStoragePath(sPath);
            }}
            onRemove={() => {
              setImageUrl("");
              setStoragePath("");
            }}
          />
        </div>

        {/* Nama Produk */}
        <div>
          <label htmlFor="product-name" className="block font-medium text-[#2E2427] mb-1.5">
            Nama Produk <span className="text-[#B84A5E]">*</span>
          </label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Tas Rajut Bunga Daisy Pastel"
            required
            className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
          />
        </div>

        {/* Baris Kategori & Status Stok */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Pilihan Kategori */}
          <div>
            <label htmlFor="product-category" className="block font-medium text-[#2E2427] mb-1.5">
              Kategori Kriya
            </label>
            <select
              id="product-category"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            >
              {validCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label} ({cat.defaultPoText})
                </option>
              ))}
            </select>
          </div>

          {/* Status Stok */}
          <div>
            <label htmlFor="product-status" className="block font-medium text-[#2E2427] mb-1.5">
              Status Ketersediaan
            </label>
            <select
              id="product-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            >
              <option value="ready">Ready Stock (Siap Kirim)</option>
              <option value="po">Pre-Order (PO)</option>
            </select>
          </div>
        </div>

        {/* Subkategori & Deteksi Multi-Induk Otomatis */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="product-subcategory" className="block font-medium text-[#2E2427]">
              Subkategori Kriya
            </label>
            <span className="text-[11px] text-[#8C8084]">
              {subcategoriesList.length > 0 ? `${subcategoriesList.length} Tersedia` : "Opsional"}
            </span>
          </div>
          <select
            id="product-subcategory"
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
            className="w-full h-10 px-3 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
          >
            <option value="">-- Tanpa Subkategori --</option>
            {matchingSubcategories.length > 0 && (
              <optgroup label="Sesuai Kategori Ini">
                {matchingSubcategories.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
              </optgroup>
            )}
            {otherSubcategories.length > 0 && (
              <optgroup label="Subkategori Lainnya">
                {otherSubcategories.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
              </optgroup>
            )}
          </select>

          {/* Notifikasi Cerdas Kategori Silang (Cross-Category) */}
          {extraCategoryNames.length > 0 && (
            <div className="p-2.5 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] text-[11px] text-[#B84A5E] flex items-start gap-2 mt-2 leading-relaxed">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                <strong>Kategori Silang Otomatis:</strong> Subkategori ini juga terhubung ke kategori{" "}
                <strong>{extraCategoryNames.join(", ")}</strong>. Produk ini otomatis akan muncul saat pembeli memilih kategori tersebut di katalog!
              </span>
            </div>
          )}
        </div>

        {/* Baris Harga & Checkbox "Mulai Dari" */}
        <div className="space-y-2">
          <label htmlFor="product-price" className="block font-medium text-[#2E2427]">
            Harga Produk (Rp) <span className="text-[#B84A5E]">*</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-xs text-[#8C8084] font-medium">
              Rp
            </span>
            <input
              id="product-price"
              type="number"
              min="0"
              step="500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={hidePrice ? "Opsional saat harga disembunyikan" : "25000"}
              // Harga hanya wajib bila tidak disembunyikan (mode Konsultasi Harga, AGENTS.md aturan 4)
              required={!hidePrice}
              aria-required={!hidePrice}
              className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5 pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#6E6266]">
              <input
                type="checkbox"
                checked={isStartingPrice}
                onChange={(e) => setIsStartingPrice(e.target.checked)}
                className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
              />
              <span>Tampilkan sebagai harga <strong>"Mulai dari Rp..."</strong></span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#6E6266]">
              <input
                type="checkbox"
                checked={hidePrice}
                onChange={(e) => setHidePrice(e.target.checked)}
                className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
              />
              <span>Sembunyikan nominal harga di web (arahkan pembeli ke <strong>Konsultasi WhatsApp</strong>)</span>
            </label>
          </div>
        </div>

          {/* Info Cerdas Estimasi Durasi PO dari Subkategori */}
          <div className="p-3 rounded-xl bg-[#FAF6F7] border border-[#F3D9DE] flex items-center justify-between gap-2 mt-2">
            <div className="flex items-center gap-1.5 text-xs text-[#2E2427]">
              <span className="text-[#8C8084]">Estimasi PO Otomatis:</span>
              <strong className="text-[#B84A5E]">
                {selectedSubObj
                  ? `${selectedSubObj.name} (~${selectedSubObj.poDurationDays || 14} Hari)`
                  : `Kategori ${validCategories.find((c) => c.id === category)?.name || validCategories.find((c) => c.id === category)?.label || "Kriya"} (~${validCategories.find((c) => c.id === category)?.defaultPoDays || (category === "crochet" ? 30 : 14)} Hari)`}
              </strong>
            </div>
            <span className="text-[10px] text-[#6E6266] bg-white px-2 py-0.5 rounded-md border border-[#E0D4D8]">
              {selectedSubObj ? "Dari Subkategori" : "Default Kategori"}
            </span>
          </div>

        {/* Deskripsi Produk */}
        <div>
          <label htmlFor="product-desc" className="block font-medium text-[#2E2427] mb-1.5">
            Deskripsi &amp; Detail Material
          </label>
          <textarea
            id="product-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Jelaskan jenis benang wol katun, ukuran kriya, pilihan warna, atau detail jahitan tangan..."
            className="w-full p-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors leading-relaxed"
          />
        </div>

        {/* Kurasi Produk Unggulan */}
        <div className="pt-1">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#2E2427]">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
            />
            <span className="font-medium">Tandai sebagai Produk Terfavorit / Unggulan</span>
          </label>
        </div>

        {/* Penanda Portofolio Galeri */}
        <div className="pt-1 space-y-2">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#2E2427]">
            <input
              type="checkbox"
              checked={isPortfolio}
              onChange={(e) => setIsPortfolio(e.target.checked)}
              className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
            />
            <span className="font-medium">Tampilkan di Galeri sebagai karya pesanan pelanggan</span>
          </label>
          {isPortfolio && (
            <input
              type="text"
              value={portfolioCaption}
              onChange={(e) => setPortfolioCaption(e.target.value)}
              maxLength={120}
              placeholder="Keterangan singkat, misal: Souvenir aqiqah 80 pcs, warna sage"
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#8A7C80] focus:outline-hidden focus:border-[#B84A5E]"
            />
          )}
        </div>

        {/* Tombol Aksi Modal */}
        <div className="pt-3 border-t border-[#EFE6E9] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl text-xs font-medium text-[#6E6266] hover:bg-[#FAF6F7] transition-colors disabled:opacity-50"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs font-medium transition-colors shadow-xs disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{isEditing ? "Perbarui Produk" : "Simpan Produk"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
