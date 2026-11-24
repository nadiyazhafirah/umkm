import { useState } from "react";
import { X, Loader2, Save } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ImageUploader from "./ImageUploader";
import { addCategory, updateCategory } from "../../lib/supabase/categories";

/**
 * Modal Tambah & Edit Kategori Kriya Shafina Craft
 * Mendukung pengaturan estimasi PO bawaan, foto sampul etalase, serta urutan tampilan.
 */
export default function CategoryModal({ isOpen, onClose, onSuccess, categoryToEdit = null }) {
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
          <CategoryModalContent
            key={categoryToEdit?.id || "new-category"}
            onClose={onClose}
            onSuccess={onSuccess}
            categoryToEdit={categoryToEdit}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CategoryModalContent({ onClose, onSuccess, categoryToEdit }) {
  const isEditing = Boolean(categoryToEdit);

  // Langkah 1: Inisialisasi formulir state
  const [categoryId, setCategoryId] = useState(categoryToEdit?.id || "");
  const [name, setName] = useState(categoryToEdit?.name || categoryToEdit?.label || "");
  const [description, setDescription] = useState(categoryToEdit?.description || "");
  const [defaultPoDays, setDefaultPoDays] = useState(categoryToEdit?.defaultPoDays || 14);
  const [defaultPoText, setDefaultPoText] = useState(
    categoryToEdit?.defaultPoText || `${categoryToEdit?.defaultPoDays || 14} Hari`
  );
  const [coverImageUrl, setCoverImageUrl] = useState(categoryToEdit?.coverImageUrl || "");
  const [displayOrder, setDisplayOrder] = useState(categoryToEdit?.displayOrder || 1);
  const [isActive, setIsActive] = useState(categoryToEdit?.isActive !== false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Langkah 2: Helper slug generator untuk ID kategori baru
  function handleNameChange(newName) {
    setName(newName);
    if (!isEditing && !categoryId) {
      const generatedSlug = newName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setCategoryId(generatedSlug);
    }
  }

  // Langkah 3: Handler simpan kategori ke Supabase
  async function handleSubmit(e) {
    e.preventDefault();

    if (!categoryId.trim()) {
      setErrorMessage("Mohon tentukan ID unik kategori (huruf kecil tanpa spasi).");
      return;
    }

    if (!name.trim()) {
      setErrorMessage("Mohon masukkan nama kategori.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const payload = {
        id: categoryId.trim().toLowerCase(),
        name: name.trim(),
        description: description.trim() || null,
        defaultPoDays: Number(defaultPoDays) || 14,
        defaultPoText: defaultPoText.trim() || `${Number(defaultPoDays) || 14} Hari`,
        coverImageUrl: coverImageUrl.trim() || null,
        displayOrder: Number(displayOrder) || 1,
        isActive,
      };

      if (isEditing) {
        await updateCategory(categoryToEdit.id, payload);
      } else {
        await addCategory(payload);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("[CategoryModal] Kendala saat menyimpan kategori:", error);
      setErrorMessage(error?.message || "Gagal menyimpan data kategori. Silakan coba kembali.");
    } finally {
      setIsSubmitting(false);
    }
  }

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
            {isEditing ? "Edit Kategori Produk" : "Tambah Kategori Baru"}
          </h2>
          <p className="text-xs text-[#8C8084] mt-0.5">
            Atur nama, estimasi standar pengerjaan PO, dan sampul kategori.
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
        {/* Banner Pesan Error */}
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

        {/* Upload Foto Sampul Kategori */}
        <div>
          <label className="block font-medium text-[#2E2427] mb-1.5">
            Foto Sampul Kategori (WebP Otomatis)
          </label>
          <ImageUploader
            currentImageUrl={coverImageUrl}
            bucketName="products"
            folder="categories"
            onUploadSuccess={({ publicUrl }) => {
              setCoverImageUrl(publicUrl);
            }}
            onRemove={() => {
              setCoverImageUrl("");
            }}
          />
        </div>

        {/* Baris ID Slug & Nama Kategori */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="category-id" className="block font-medium text-[#2E2427] mb-1.5">
              ID Slug Unik <span className="text-[#B84A5E]">*</span>
            </label>
            <input
              id="category-id"
              type="text"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
              placeholder="contoh: crochet, hampers"
              disabled={isEditing}
              required
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors disabled:bg-[#FAF6F7] disabled:text-[#8C8084]"
            />
            <p className="text-[11px] text-[#8C8084] mt-1">
              Digunakan pada URL katalog (tidak dapat diubah setelah dibuat).
            </p>
          </div>

          <div>
            <label htmlFor="category-name" className="block font-medium text-[#2E2427] mb-1.5">
              Nama Kategori <span className="text-[#B84A5E]">*</span>
            </label>
            <input
              id="category-name"
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Contoh: Rajutan Tangan"
              required
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>
        </div>

        {/* Deskripsi Kategori */}
        <div>
          <label htmlFor="category-desc" className="block font-medium text-[#2E2427] mb-1.5">
            Deskripsi Singkat Kategori
          </label>
          <textarea
            id="category-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="Contoh: Koleksi tas rajut, amigurumi, dan dompet handmade berkualitas."
            className="w-full p-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors resize-none"
          />
        </div>

        {/* Baris Estimasi Standar PO & Label Teks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="default-po-days" className="block font-medium text-[#2E2427] mb-1.5">
              Estimasi Standar PO (Hari)
            </label>
            <input
              id="default-po-days"
              type="number"
              min={1}
              max={180}
              value={defaultPoDays}
              onChange={(e) => {
                const val = Number(e.target.value);
                setDefaultPoDays(val);
                if (val >= 30) {
                  setDefaultPoText("1 Bulan");
                } else if (val >= 14) {
                  setDefaultPoText("1-2 Minggu");
                } else {
                  setDefaultPoText(`${val} Hari`);
                }
              }}
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="default-po-text" className="block font-medium text-[#2E2427] mb-1.5">
              Label Durasi PO
            </label>
            <input
              id="default-po-text"
              type="text"
              value={defaultPoText}
              onChange={(e) => setDefaultPoText(e.target.value)}
              placeholder="Contoh: 1 Bulan, 1-2 Minggu"
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>
        </div>

        {/* Baris Urutan Tampilan & Status Aktif */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <div>
            <label htmlFor="display-order" className="block font-medium text-[#2E2427] mb-1.5">
              Urutan Tampilan (Display Order)
            </label>
            <input
              id="display-order"
              type="number"
              min={1}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>

          <div className="flex items-center pt-6">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 rounded border-[#E0D4D8] text-[#B84A5E] focus:ring-[#B84A5E]/20"
              />
              <span className="text-xs font-medium text-[#2E2427]">
                Tampilkan Kategori di Publik
              </span>
            </label>
          </div>
        </div>

        {/* Footer Tombol Aksi */}
        <div className="pt-4 border-t border-[#EFE6E9] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl text-xs font-medium text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors disabled:opacity-50"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs font-semibold shadow-xs transition-colors disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>{isEditing ? "Perbarui Kategori" : "Simpan Kategori"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
