import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, Upload, Trash2, Loader2, CheckCircle2, MessageSquareQuote } from "lucide-react";
import { submitCustomerReview } from "../../lib/supabase/testimonials";
import { uploadImageToStorage } from "../../lib/supabase/storage";

/**
 * Modal Formulir Input Ulasan Mandiri Pembeli (CustomerReviewModal)
 * Memungkinkan pelanggan menulis ulasan langsung dari Beranda publik.
 * Ulasan disimpan dengan status is_active = false untuk dimoderasi oleh admin di dashboard.
 */
export default function CustomerReviewModal({ isOpen, onClose, products = [] }) {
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
          <CustomerReviewModalContent
            onClose={onClose}
            products={products}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CustomerReviewModalContent({ onClose, products = [] }) {
  // Langkah 1: State form data ulasan pembeli
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("Kota Padang");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedProductOption, setSelectedProductOption] = useState("");
  const [customProductName, setCustomProductName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const fileInputRef = useRef(null);

  // Filter daftar nama produk unik dari katalog etalase aktif
  const productOptions = Array.from(
    new Set(products.map((p) => p.name).filter(Boolean))
  );

  // Langkah 2: Handler pemilihan foto ulasan pembeli
  function handlePhotoSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Mohon pilih file gambar yang valid (JPG, PNG, atau WebP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("Ukuran foto maksimal adalah 10 MB.");
      return;
    }

    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setErrorMessage("");
  }

  function handleRemovePhoto() {
    setPhotoFile(null);
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
      setPhotoPreview(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // Langkah 3: Handler pengiriman ulasan customer
  async function handleSubmit(e) {
    e.preventDefault();

    if (!customerName.trim()) {
      setErrorMessage("Mohon masukkan nama Anda.");
      return;
    }

    if (!reviewText.trim()) {
      setErrorMessage("Mohon tuliskan cerita pengalaman Anda.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      // Tentukan nama produk yang dipilih dari dropdown atau input manual
      let resolvedProductName = null;
      if (selectedProductOption === "custom") {
        resolvedProductName = customProductName.trim() || null;
      } else if (selectedProductOption) {
        resolvedProductName = selectedProductOption;
      }

      let avatarUrl = null;
      let avatarStoragePath = null;

      // Unggah foto jika ada, dengan konversi otomatis ke WebP
      if (photoFile) {
        try {
          const uploadResult = await uploadImageToStorage(photoFile, "testimonials", "customer-reviews");
          avatarUrl = uploadResult.publicUrl;
          avatarStoragePath = uploadResult.storagePath;
        } catch (uploadError) {
          console.warn("[CustomerReviewModal] Upload foto ulasan gagal, melanjutkan tanpa foto:", uploadError);
        }
      }

      // Simpan ke database Supabase dengan status is_active = false (menunggu moderasi admin)
      await submitCustomerReview({
        customer_name: customerName,
        customer_city: customerCity,
        rating,
        review_text: reviewText,
        product_name: resolvedProductName,
        avatar_url: avatarUrl,
        avatar_storage_path: avatarStoragePath,
      });

      setIsSuccess(true);
    } catch (error) {
      console.error("[CustomerReviewModal] Gagal mengirim ulasan:", error);
      setErrorMessage(
        error?.message || "Maaf, terjadi kendala saat mengirim ulasan. Silakan coba beberapa saat lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 10 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#EFE6E9] my-6"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header Modal */}
      <div className="flex items-center justify-between p-5 sm:p-6 border-b border-[#EFE6E9]/70 bg-[#FFF9F5]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E] shadow-2xs">
            <MessageSquareQuote className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-[#2E2427]">
              Bagikan Pengalaman Anda
            </h3>
            <p className="text-xs text-[#6E6266]">
              Cerita jujur Anda sangat berharga bagi pengrajin Shafina Craft
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup Formulir"
          className="w-8 h-8 rounded-full bg-white border border-[#EFE6E9] hover:bg-[#FBF0F2] text-[#6E6266] flex items-center justify-center transition-colors cursor-pointer active:scale-95 shadow-2xs"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Konten Modal: Tampilan Sukses atau Formulir */}
      {isSuccess ? (
        <div className="p-6 sm:p-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#EBF7EE] text-[#137333] flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-sm mx-auto">
            <h4 className="font-serif-heading text-xl font-bold text-[#2E2427]">
              Terima Kasih atas Cerita Anda!
            </h4>
            <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">
              Ulasan Anda telah kami terima dengan baik. Demi menjaga keaslian dan kenyamanan bersama, ulasan akan tampil di Beranda setelah diverifikasi oleh tim pengrajin kami.
            </p>
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer active:scale-95"
            >
              Tutup Formulir
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-[#FDE8E8] border border-[#F8B4B4] text-xs text-[#9B1C1C]">
              {errorMessage}
            </div>
          )}

          {/* Baris 1: Rating Bintang Interaktif */}
          <div className="space-y-1.5 text-center sm:text-left bg-[#FFF9F5] p-4 rounded-2xl border border-[#F3D9DE]">
            <label className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider">
              Tingkat Kepuasan Anda *
            </label>
            <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isFilled = starValue <= (hoverRating || rating);
                return (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    aria-label={`Beri rating ${starValue} bintang`}
                    className="p-1 transition-transform hover:scale-110 cursor-pointer active:scale-95"
                  >
                    <Star
                      className={`w-7 h-7 sm:w-8 sm:h-8 ${
                        isFilled
                          ? "fill-[#B84A5E] text-[#B84A5E]"
                          : "text-[#EFE6E9] fill-transparent"
                      } transition-colors`}
                    />
                  </button>
                );
              })}
              <span className="text-xs font-bold text-[#B84A5E] ml-2">
                {rating} dari 5 Bintang
              </span>
            </div>
          </div>

          {/* Baris 2: Nama Lengkap & Asal Kota */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label htmlFor="customer-name" className="block text-xs font-bold text-[#2E2427]">
                Nama Lengkap *
              </label>
              <input
                id="customer-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Annisa Putri"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] text-xs sm:text-sm text-[#2E2427] bg-[#FFF9F5]/40 focus:bg-white focus:outline-none focus:border-[#B84A5E] transition-all"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="customer-city" className="block text-xs font-bold text-[#2E2427]">
                Kota Asal
              </label>
              <input
                id="customer-city"
                type="text"
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
                placeholder="Kota Padang"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] text-xs sm:text-sm text-[#2E2427] bg-[#FFF9F5]/40 focus:bg-white focus:outline-none focus:border-[#B84A5E] transition-all"
              />
            </div>
          </div>

          {/* Baris 3: Produk yang Dipesan (Dropdown Dinamis + Pilihan Tulis Sendiri) */}
          <div className="space-y-2">
            <label htmlFor="product-select" className="block text-xs font-bold text-[#2E2427]">
              Produk / Karya yang Dipesan
            </label>
            <select
              id="product-select"
              value={selectedProductOption}
              onChange={(e) => setSelectedProductOption(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] text-xs sm:text-sm text-[#2E2427] bg-[#FFF9F5]/40 focus:bg-white focus:outline-none focus:border-[#B84A5E] transition-all"
            >
              <option value="">-- Pilih Karya dari Katalog (Opsional) --</option>
              {productOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
              <option value="custom">Lainnya / Tulis Nama Produk Sendiri...</option>
            </select>

            {/* Input teks tambahan jika memilih opsi custom/lainnya */}
            {selectedProductOption === "custom" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-1"
              >
                <input
                  type="text"
                  value={customProductName}
                  onChange={(e) => setCustomProductName(e.target.value)}
                  placeholder="Ketikkan nama pesanan rajutan atau souvenir kustom Anda..."
                  className="w-full px-3.5 py-2 rounded-xl border border-[#B84A5E]/40 text-xs sm:text-sm text-[#2E2427] bg-white focus:outline-none focus:border-[#B84A5E] transition-all"
                />
              </motion.div>
            )}
          </div>

          {/* Baris 4: Isi Cerita / Ulasan */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="review-text" className="block text-xs font-bold text-[#2E2427]">
                Cerita &amp; Ulasan Pengalaman Anda *
              </label>
              <span className="text-[11px] text-[#6E6266] tabular-nums">
                {reviewText.length}/500
              </span>
            </div>
            <textarea
              id="review-text"
              rows={4}
              required
              maxLength={500}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Ceritakan kepuasan Anda mengenai kerapian simpul rajutan, kelembutan benang, atau pelayanan kami..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] text-xs sm:text-sm text-[#2E2427] bg-[#FFF9F5]/40 focus:bg-white focus:outline-none focus:border-[#B84A5E] transition-all resize-none"
            />
          </div>

          {/* Baris 5: Unggah Foto Hasil Rajutan / Pembeli (Opsional) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#2E2427]">
              Foto Hasil Karya / Bersama Produk (Opsional)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoSelect}
              className="hidden"
            />

            {photoPreview ? (
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FFF9F5] border border-[#F3D9DE]">
                <img
                  src={photoPreview}
                  alt="Pratinjau Foto Ulasan"
                  className="w-14 h-14 rounded-xl object-cover border border-[#EFE6E9]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#2E2427] truncate">
                    {photoFile?.name}
                  </p>
                  <p className="text-[11px] text-[#6E6266]">
                    Foto siap diunggah (otomatis dikompresi ke WebP)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="p-2 text-[#9B1C1C] hover:bg-[#FDE8E8] rounded-xl transition-colors cursor-pointer"
                  title="Hapus Foto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 border-dashed border-[#EFE6E9] hover:border-[#B84A5E] hover:bg-[#FFF9F5]/50 text-xs font-semibold text-[#6E6266] hover:text-[#B84A5E] transition-all cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Pilih Foto dari Galeri Smartphone / Laptop</span>
              </button>
            )}
          </div>

          {/* Tombol Aksi Kirim */}
          <div className="pt-3 border-t border-[#EFE6E9]/70 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl border border-[#EFE6E9] hover:bg-[#FFF9F5] text-xs font-semibold text-[#6E6266] transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Mengirimkan Ulasan...</span>
                </>
              ) : (
                <span>Kirimkan Ulasan</span>
              )}
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}
