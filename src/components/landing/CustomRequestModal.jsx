import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, Sparkles, Loader2, AlertCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { uploadImageToStorage } from "../../lib/supabase/storage";

// Langkah 1: Komponen modal konsultasi desain kustom bebas (Mode 3: pembeli membawa foto referensi sendiri)
export default function CustomRequestModal({ isOpen, onClose, whatsappNumber = "6281234567890" }) {
  const [customerName, setCustomerName] = useState("");
  const [category, setCategory] = useState("crochet");
  const [details, setDetails] = useState("");
  const [shippingRegion, setShippingRegion] = useState("padang");
  const [padangDeliveryMethod, setPadangDeliveryMethod] = useState("delivery");

  // State unggah foto referensi
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fileInputRef = useRef(null);

  // Langkah 2: Tangani pemilihan file foto dari galeri/kamera HP
  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Format file tidak didukung. Harap pilih file gambar (JPG, PNG, atau WebP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("Ukuran gambar terlalu besar. Maksimal ukuran foto adalah 10 MB.");
      return;
    }

    setErrorMessage("");
    setSelectedFile(file);

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  }

  function handleRemoveFile() {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // Langkah 3: Eksekusi submit dan generator pesan WhatsApp
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    if (!customerName.trim()) {
      setErrorMessage("Silakan isi nama lengkap Anda.");
      return;
    }

    if (!details.trim()) {
      setErrorMessage("Silakan tuliskan detail atau deskripsi pesanan kustom yang Anda inginkan.");
      return;
    }

    setIsSubmitting(true);

    try {
      let uploadedImageUrl = "";

      // Langkah 3.1: Jika pembeli memilih foto referensi, kompres dan unggah ke Supabase Storage
      if (selectedFile) {
        const uploadResult = await uploadImageToStorage(selectedFile, "custom-references", "references");
        uploadedImageUrl = uploadResult.publicUrl;
      }

      // Langkah 3.2: Format pesan WhatsApp ramah dan terstruktur
      const categoryLabel =
        category === "crochet" ? "Rajutan Handmade" : category === "accessories" ? "Aksesoris" : "Souvenir";

      let message = `Halo Admin Shafina Craft, saya ingin berkonsultasi seputar pesanan kustom kriya:\n\n`;
      message += `Detail Konsultasi:\n`;
      message += `- Nama Pemesan: ${customerName.trim()}\n`;
      message += `- Kategori Kriya: ${categoryLabel}\n`;
      message += `- Rincian Permintaan / Ukuran / Warna: ${details.trim()}\n`;

      if (uploadedImageUrl) {
        message += `- Tautan Foto Referensi: ${uploadedImageUrl}\n`;
        message += `  (File foto asli juga saya kirimkan di ruang chat ini)\n`;
      }

      message += `\nMetode Pengiriman:\n`;
      if (shippingRegion === "padang") {
        if (padangDeliveryMethod === "pickup") {
          message += `- Wilayah: Kota Padang (Ambil Langsung ke Workshop Alai Parak Kopi)\n`;
        } else {
          message += `- Wilayah: Kota Padang (Diantar ke Alamat - Gratis Ongkir)\n`;
        }
      } else {
        message += `- Wilayah: Luar Kota Padang (Via Jasa Ekspedisi - Rincian alamat lengkap dikirim di chat)\n`;
      }

      message += `\nMohon informasi estimasi biaya pengerjaan dan durasi pembuatannya. Terima kasih!`;

      const cleanPhone = (whatsappNumber || "6281234567890").replace(/\D/g, "");
      const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

      // Buka obrolan WhatsApp di tab baru
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      // Bersihkan form dan tutup modal
      handleRemoveFile();
      setCustomerName("");
      setDetails("");
      setIsSubmitting(false);
      onClose();
    } catch (error) {
      console.error("[CustomRequestModal] Kendala saat proses konsultasi:", error);
      setErrorMessage("Gagal memproses konsultasi foto. Silakan coba kembali atau kirim foto langsung via chat WhatsApp.");
      setIsSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-modal-title"
        >
          {/* Backdrop Gelap Transparan */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#2E2427]/50 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Kontainer Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="relative w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-[#EFE6E9] overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Header Modal */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#EFE6E9] flex items-center justify-between bg-[#FFF9F5]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h2 id="custom-modal-title" className="text-base sm:text-lg font-bold text-[#2E2427] leading-none">
                    Konsultasi Desain Custom
                  </h2>
                  <p className="text-xs text-[#6E6266] mt-0.5">Bawa foto model impian Anda sendiri</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Formulir"
                className="p-2 text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FBF0F2] rounded-xl transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Isi Formulir Scrollable */}
            <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] text-xs text-[#B84A5E] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

          {/* Nama Pemesan */}
          <div>
            <label className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider mb-1.5">
              Nama Lengkap Anda *
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Contoh: Nadiya Zhafirah"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] focus:outline-hidden focus:border-[#B84A5E] text-sm text-[#2E2427] bg-[#FFF9F5]/40"
            />
          </div>

          {/* Kategori Kriya */}
          <div>
            <label className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider mb-1.5">
              Kategori Produk
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] focus:outline-hidden focus:border-[#B84A5E] text-sm text-[#2E2427] bg-[#FFF9F5]/40"
            >
              <option value="crochet">Rajutan Handmade (Tas, Boneka, Topi)</option>
              <option value="accessories">Aksesoris (Bros, Gelang, Kalung Manik)</option>
              <option value="souvenir">Souvenir Acara (Pouch, Gantungan Kunci)</option>
            </select>
          </div>

          {/* Unggah Foto Referensi Model */}
          <div>
            <label className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider mb-1.5">
              Foto Referensi Desain (Opsional)
            </label>

            {previewUrl ? (
              <div className="relative rounded-2xl border border-[#EFE6E9] p-2 bg-[#FFF9F5] flex items-center gap-3">
                <img
                  src={previewUrl}
                  alt="Pratinjau foto referensi model pesanan kriya"
                  className="w-16 h-16 rounded-xl object-cover border border-[#EFE6E9]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#2E2427] truncate">{selectedFile?.name}</p>
                  <p className="text-[11px] text-[#6E6266] mt-0.5">
                    {(selectedFile?.size / 1024).toFixed(0)} KB &bull; Siap dikompresi WebP
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="p-2 text-[#6E6266] hover:text-[#B84A5E] hover:bg-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#EFE6E9] hover:border-[#B84A5E] rounded-2xl p-4 sm:p-5 text-center cursor-pointer transition-colors bg-[#FFF9F5]/50 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#EFE6E9] text-[#B84A5E] flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-[#2E2427]">Pilih foto dari galeri atau kamera HP</p>
                <p className="text-[11px] text-[#6E6266] mt-0.5">Foto Pinterest, Instagram, atau sketsa (JPG, PNG)</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Rincian Permintaan / Ukuran / Warna */}
          <div>
            <label className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider mb-1.5">
              Rincian Permintaan &amp; Catatan Khusus *
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Contoh: Ingin warna benang lilac pastel, ukuran panjang tali 100cm, ditambah bordir inisial 'NZ'."
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#EFE6E9] focus:outline-hidden focus:border-[#B84A5E] text-sm text-[#2E2427] bg-[#FFF9F5]/40 resize-none"
            />
          </div>

          {/* Wilayah Pengiriman */}
          <div>
            <label className="block text-xs font-bold text-[#2E2427] uppercase tracking-wider mb-2">
              Tujuan Pengiriman
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  shippingRegion === "padang"
                    ? "border-[#B84A5E] bg-[#FBF0F2]/40"
                    : "border-[#EFE6E9] hover:border-[#F3D9DE]"
                }`}
              >
                <input
                  type="radio"
                  name="shippingRegion"
                  value="padang"
                  checked={shippingRegion === "padang"}
                  onChange={() => setShippingRegion("padang")}
                  className="mt-0.5 accent-[#B84A5E]"
                />
                <div>
                  <span className="block text-xs font-bold text-[#2E2427]">Sekitaran Kota Padang</span>
                  <span className="block text-[11px] text-[#B84A5E] font-semibold">Gratis Ongkir</span>
                </div>
              </label>

              <label
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                  shippingRegion === "outside_padang"
                    ? "border-[#B84A5E] bg-[#FBF0F2]/40"
                    : "border-[#EFE6E9] hover:border-[#F3D9DE]"
                }`}
              >
                <input
                  type="radio"
                  name="shippingRegion"
                  value="outside_padang"
                  checked={shippingRegion === "outside_padang"}
                  onChange={() => setShippingRegion("outside_padang")}
                  className="mt-0.5 accent-[#B84A5E]"
                />
                <div>
                  <span className="block text-xs font-bold text-[#2E2427]">Luar Kota Padang</span>
                  <span className="block text-[11px] text-[#6E6266]">Via Ekspedisi JNE/J&amp;T</span>
                </div>
              </label>
            </div>

            {/* Sub-Pilihan Pengiriman Padang */}
            {shippingRegion === "padang" && (
              <div className="mt-2.5 p-3 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] space-y-2">
                <span className="block text-[11px] font-bold text-[#6E6266] uppercase">Metode Penerimaan:</span>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="flex items-center gap-2 text-xs text-[#2E2427] cursor-pointer">
                    <input
                      type="radio"
                      name="padangMethod"
                      value="delivery"
                      checked={padangDeliveryMethod === "delivery"}
                      onChange={() => setPadangDeliveryMethod("delivery")}
                      className="accent-[#B84A5E]"
                    />
                    <span>Diantar ke Alamat (Gratis Ongkir)</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#2E2427] cursor-pointer">
                    <input
                      type="radio"
                      name="padangMethod"
                      value="pickup"
                      checked={padangDeliveryMethod === "pickup"}
                      onChange={() => setPadangDeliveryMethod("pickup")}
                      className="accent-[#B84A5E]"
                    />
                    <span>Ambil di Workshop Padang</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Footer Aksi */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl border border-[#EFE6E9] text-xs font-semibold text-[#6E6266] hover:bg-[#FBF0F2] transition-colors cursor-pointer min-h-[44px]"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] active:scale-[0.98] transition-all shadow-xs cursor-pointer min-h-[44px] disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Mengunggah Foto...</span>
                </>
              ) : (
                <>
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Kirim Konsultasi ke WhatsApp</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
    )}
  </AnimatePresence>
  );
}
