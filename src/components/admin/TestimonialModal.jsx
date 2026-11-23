import { useState } from "react";
import { X, Loader2, Save, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ImageUploader from "./ImageUploader";
import { addTestimonial, updateTestimonial } from "../../lib/supabase/testimonials";

/**
 * Modal Tambah & Edit Testimoni Pelanggan
 * Menggunakan pola pemisahan dialog container dan content form ber-key untuk inisialisasi state murni tanpa efek samping.
 */
export default function TestimonialModal({
  isOpen,
  onClose,
  onSuccess,
  testimonialToEdit = null,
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
          <TestimonialModalContent
            key={testimonialToEdit?.id || "new-testimonial"}
            onClose={onClose}
            onSuccess={onSuccess}
            testimonialToEdit={testimonialToEdit}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TestimonialModalContent({ onClose, onSuccess, testimonialToEdit }) {
  const isEditing = Boolean(testimonialToEdit);

  // Langkah 1: Inisialisasi state form data ulasan pembeli langsung dari props
  const [customerName, setCustomerName] = useState(testimonialToEdit?.customer_name || "");
  const [customerCity, setCustomerCity] = useState(testimonialToEdit?.customer_city || "Kota Padang");
  const [rating, setRating] = useState(testimonialToEdit?.rating || 5);
  const [reviewText, setReviewText] = useState(testimonialToEdit?.review_text || "");
  const [productName, setProductName] = useState(testimonialToEdit?.product_name || "");
  const [avatarUrl, setAvatarUrl] = useState(testimonialToEdit?.avatar_url || "");
  const [avatarStoragePath, setAvatarStoragePath] = useState(testimonialToEdit?.avatar_storage_path || "");
  const [isActive, setIsActive] = useState(testimonialToEdit?.is_active !== false);
  const [isFeatured, setIsFeatured] = useState(Boolean(testimonialToEdit?.is_featured));

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Langkah 2: Handler submit data testimoni
  async function handleSubmit(e) {
    e.preventDefault();

    if (!customerName.trim()) {
      setErrorMessage("Mohon masukkan nama pembeli.");
      return;
    }

    if (!reviewText.trim()) {
      setErrorMessage("Mohon tuliskan teks ulasan pembeli.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const payload = {
        customer_name: customerName.trim(),
        customer_city: customerCity.trim() || "Kota Padang",
        rating: Math.min(5, Math.max(1, Number(rating) || 5)),
        review_text: reviewText.trim(),
        product_name: productName.trim() || null,
        avatar_url: avatarUrl.trim() || null,
        avatar_storage_path: avatarStoragePath.trim() || null,
        is_active: isActive,
        is_featured: isFeatured,
      };

      if (isEditing) {
        await updateTestimonial(testimonialToEdit.id, payload);
      } else {
        await addTestimonial(payload);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("[TestimonialModal] Gagal menyimpan testimoni:", error);
      setErrorMessage(error?.message || "Gagal menyimpan ulasan pelanggan.");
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
            {isEditing ? "Edit Ulasan Pelanggan" : "Tambah Ulasan Baru"}
          </h2>
          <p className="text-xs text-[#8C8084] mt-0.5">
            Ulasan akan ditampilkan pada carousel testimoni landing page publik.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#8C8084] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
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

        {/* Upload Foto Profil / Bukti Chat */}
        <div>
          <label className="block font-medium text-[#2E2427] mb-1.5">
            Foto Pembeli atau Bukti Chat (Opsional)
          </label>
          <ImageUploader
            currentImageUrl={avatarUrl}
            currentStoragePath={avatarStoragePath}
            bucketName="testimonials"
            folder="avatars"
            onUploadSuccess={({ publicUrl, storagePath }) => {
              setAvatarUrl(publicUrl);
              setAvatarStoragePath(storagePath);
            }}
            onRemove={() => {
              setAvatarUrl("");
              setAvatarStoragePath("");
            }}
          />
        </div>

        {/* Nama Pembeli & Kota */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="customer-name" className="block font-medium text-[#2E2427] mb-1.5">
              Nama Pembeli <span className="text-[#B84A5E]">*</span>
            </label>
            <input
              id="customer-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Contoh: Rina Safitri"
              required
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="customer-city" className="block font-medium text-[#2E2427] mb-1.5">
              Kota / Wilayah
            </label>
            <input
              id="customer-city"
              type="text"
              value={customerCity}
              onChange={(e) => setCustomerCity(e.target.value)}
              placeholder="Kota Padang"
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
            />
          </div>
        </div>

        {/* Skor Kepuasan (Rating Bintang 1-5) */}
        <div>
          <label className="block font-medium text-[#2E2427] mb-1.5">
            Tingkat Kepuasan (Bintang)
          </label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="p-1 rounded-lg hover:bg-[#FAF6F7] transition-colors"
                aria-label={`Beri skor ${star} bintang`}
              >
                <Star
                  className={`w-5 h-5 ${star <= rating
                      ? "fill-amber-400 text-amber-500"
                      : "text-[#D6C5CB]"
                    }`}
                />
              </button>
            ))}
            <span className="text-xs font-semibold text-[#2E2427] ml-2">
              {rating} dari 5 Bintang
            </span>
          </div>
        </div>

        {/* Produk yang Dipesan */}
        <div>
          <label htmlFor="product-name" className="block font-medium text-[#2E2427] mb-1.5">
            Produk yang Dipesan (Opsional)
          </label>
          <input
            id="product-name"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Contoh: Tas Rajut Selempang Lilac"
            className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
          />
        </div>

        {/* Teks Ulasan */}
        <div>
          <label htmlFor="review-text" className="block font-medium text-[#2E2427] mb-1.5">
            Teks Ulasan Pelanggan <span className="text-[#B84A5E]">*</span>
          </label>
          <textarea
            id="review-text"
            rows={3}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Tuliskan ulasan pembeli mengenai kualitas benang, kerapian rajutan tangan, atau kepuasan pengiriman..."
            required
            className="w-full p-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors leading-relaxed"
          />
        </div>

        {/* Pengaturan Status Tampil & Highlight */}
        <div className="space-y-2 pt-1 border-t border-[#EFE6E9]">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#2E2427]">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
            />
            <span>Tampilkan ulasan ini di halaman publik toko</span>
          </label>

          <div>
            <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#2E2427]">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
              />
              <span>Jadikan ulasan unggulan (*Featured Carousel*)</span>
            </label>
          </div>
        </div>

        {/* Tombol Aksi */}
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
                <span>{isEditing ? "Perbarui Ulasan" : "Simpan Ulasan"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
