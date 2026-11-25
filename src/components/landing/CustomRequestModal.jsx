import { useState, useRef, useEffect, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, Loader2, AlertCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { uploadImageToStorage } from "../../lib/supabase/storage";
import { getCategories } from "../../lib/supabase/categories";
import { buildWhatsappUrl, normalizeWhatsappNumber, WHATSAPP_UNAVAILABLE_MESSAGE } from "../../lib/utils/whatsapp";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

const OTHER_CATEGORY_VALUE = "lainnya";

// Langkah 1: Modal konsultasi desain custom bebas (Mode 3: pembeli membawa foto referensi sendiri)
export default function CustomRequestModal({ isOpen, onClose, whatsappNumber = "", settings = null }) {
  const formId = useId();
  const dialogRef = useDialogA11y(isOpen, onClose);

  const [categories, setCategories] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [category, setCategory] = useState(OTHER_CATEGORY_VALUE);
  const [details, setDetails] = useState("");
  const [shippingRegion, setShippingRegion] = useState("padang");
  const [padangDeliveryMethod, setPadangDeliveryMethod] = useState("delivery");
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fileInputRef = useRef(null);
  const workshopAddress = settings?.full_address?.trim() || "";

  // Langkah 1.1: Ambil kategori aktif dari database saat modal pertama kali dibuka (tanpa daftar tetap di kode)
  useEffect(() => {
    if (!isOpen || categories.length > 0) return undefined;
    let ignore = false;
    getCategories({ activeOnly: true }).then((data) => {
      if (!ignore && Array.isArray(data)) setCategories(data);
    });
    return () => {
      ignore = true;
    };
  }, [isOpen, categories.length]);

  // Langkah 2: Tangani pemilihan foto dari galeri/kamera HP
  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Format file tidak didukung. Pilih file gambar (JPG, PNG, atau WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("Ukuran foto terlalu besar. Maksimal 10 MB.");
      return;
    }

    setErrorMessage("");
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleRemoveFile() {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  // Langkah 3: Susun pesan WhatsApp
  function buildConsultationMessage(uploadedImageUrl) {
    const categoryName =
      categories.find((item) => item.id === category)?.name || "Belum yakin / lainnya";

    let message = "Halo Admin Shafina Craft, saya ingin berkonsultasi seputar pesanan custom:\n\n";
    message += "Detail Konsultasi:\n";
    message += `- Nama Pemesan: ${customerName.trim()}\n`;
    message += `- Jenis Karya: ${categoryName}\n`;
    message += `- Rincian Permintaan / Ukuran / Warna: ${details.trim()}\n`;
    if (uploadedImageUrl) {
      message += `- Tautan Foto Referensi: ${uploadedImageUrl}\n`;
      message += "  (File foto asli juga saya kirimkan di ruang chat ini)\n";
    }
    message += "\nPengiriman:\n";
    if (shippingRegion !== "padang") {
      message += "- Luar Kota Padang (via ekspedisi, ongkir ditanggung pembeli)\n";
    } else if (padangDeliveryMethod === "pickup") {
      message += `- Kota Padang, ambil sendiri di workshop${workshopAddress ? ` (${workshopAddress})` : ""}\n`;
    } else {
      message += "- Kota Padang, diantar ke alamat (gratis ongkir)\n";
    }
    message += "\nMohon informasi estimasi biaya dan durasi pembuatannya. Terima kasih!";
    return message;
  }

  // Langkah 4: Submit. Tab WhatsApp dibuka SEGERA saat tombol ditekan (sebelum unggah foto),
  // supaya tidak diblokir peramban Instagram/iOS yang hanya mengizinkan tab baru dari ketukan langsung.
  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    if (!customerName.trim()) {
      setErrorMessage("Mohon isi nama Anda.");
      return;
    }
    if (!details.trim()) {
      setErrorMessage("Mohon tuliskan rincian pesanan custom yang Anda inginkan.");
      return;
    }
    if (!normalizeWhatsappNumber(whatsappNumber)) {
      console.error("[CustomRequestModal.handleSubmit] Nomor WhatsApp toko belum tersedia.");
      setErrorMessage(WHATSAPP_UNAVAILABLE_MESSAGE);
      return;
    }

    // Langkah 4.1: Siapkan tab kosong selagi masih dalam ketukan pengguna
    const pendingWindow = window.open("", "_blank");
    if (pendingWindow) pendingWindow.opener = null;
    setIsSubmitting(true);

    try {
      // Langkah 4.2: Kompres & unggah foto referensi bila ada
      let uploadedImageUrl = "";
      if (selectedFile) {
        const uploadResult = await uploadImageToStorage(selectedFile, "custom-references", "references");
        uploadedImageUrl = uploadResult.publicUrl;
      }

      // Langkah 4.3: Arahkan tab yang sudah disiapkan ke WhatsApp (atau tab ini bila tab baru diblokir)
      const whatsappUrl = buildWhatsappUrl(whatsappNumber, buildConsultationMessage(uploadedImageUrl));
      if (pendingWindow) {
        pendingWindow.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl;
      }

      handleRemoveFile();
      setCustomerName("");
      setDetails("");
      onClose();
    } catch (error) {
      pendingWindow?.close();
      console.error("[CustomRequestModal.handleSubmit] Kendala saat mengunggah foto referensi:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
        errorStack: error?.stack,
      });
      setErrorMessage("Maaf, foto belum berhasil diunggah. Coba lagi, atau kirim fotonya langsung lewat chat WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const fieldClass =
    "w-full min-h-11 px-3.5 py-2.5 rounded-xl border border-[#E3D5DA] focus:outline-none focus:border-[#B84A5E] text-sm md:text-[15px] text-[#2E2427] bg-white placeholder:text-[#6E6266]";
  const labelClass = "block text-sm font-semibold text-[#2E2427] mb-1.5";
  const radioCardClass =
    "flex items-start gap-3 p-3 rounded-xl border border-[#E3D5DA] cursor-pointer has-[:checked]:border-[#B84A5E] has-[:checked]:bg-[#FBF0F2]";

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="custom-request-modal" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#2E2427]/50"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${formId}-title`}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-xl overflow-hidden z-10 max-h-[92vh] flex flex-col"
          >
            <div className="px-5 py-3 border-b border-[#EFE6E9] flex items-center justify-between gap-3">
              <div>
                <h2 id={`${formId}-title`} className="font-serif-heading text-xl md:text-[22px] font-semibold text-[#2E2427] leading-tight">
                  Konsultasi Desain Custom
                </h2>
                <p className="text-xs md:text-sm text-[#5E5256]">Bawa foto model impian Anda sendiri</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup formulir konsultasi"
                className="w-11 h-11 -mr-2 text-[#5E5256] hover:text-[#2E2427] hover:bg-[#FAF6F7] rounded-xl flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6 overflow-y-auto space-y-4">
              {errorMessage && (
                <p role="alert" className="p-3 rounded-xl bg-[#FBF0F2] text-sm text-[#9A3849] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </p>
              )}

              <div>
                <label htmlFor={`${formId}-name`} className={labelClass}>
                  Nama Anda
                </label>
                <input
                  id={`${formId}-name`}
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Contoh: Rina"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor={`${formId}-category`} className={labelClass}>
                  Jenis karya
                </label>
                <select
                  id={`${formId}-category`}
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className={fieldClass}
                >
                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                  <option value={OTHER_CATEGORY_VALUE}>Belum yakin / lainnya</option>
                </select>
              </div>

              <div>
                <span className={labelClass}>
                  Foto referensi <span className="font-normal text-[#5E5256]">(opsional)</span>
                </span>
                {previewUrl ? (
                  <div className="rounded-2xl border border-[#E3D5DA] p-2 flex items-center gap-3">
                    <img src={previewUrl} alt="Pratinjau foto referensi" className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#2E2427] truncate">{selectedFile?.name}</p>
                      <p className="text-xs text-[#5E5256] mt-0.5">{(selectedFile?.size / 1024).toFixed(0)} KB</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      aria-label="Hapus foto referensi"
                      className="w-11 h-11 text-[#5E5256] hover:text-[#9A3849] rounded-xl flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor={`${formId}-file`}
                    className="block border-2 border-dashed border-[#E3D5DA] hover:border-[#B84A5E] focus-within:border-[#B84A5E] rounded-2xl p-5 text-center cursor-pointer transition-colors"
                  >
                    <Upload className="w-6 h-6 text-[#B84A5E] mx-auto mb-2" aria-hidden="true" />
                    <span className="block text-sm font-semibold text-[#2E2427]">Pilih foto dari galeri atau kamera</span>
                    <span className="block text-xs md:text-sm text-[#5E5256] mt-0.5">
                      Foto Pinterest, Instagram, atau sketsa
                    </span>
                  </label>
                )}
                <input
                  id={`${formId}-file`}
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </div>

              <div>
                <label htmlFor={`${formId}-details`} className={labelClass}>
                  Rincian permintaan
                </label>
                <textarea
                  id={`${formId}-details`}
                  rows={3}
                  value={details}
                  onChange={(event) => setDetails(event.target.value)}
                  placeholder="Contoh: warna lilac pastel, tali 100 cm, inisial NZ"
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <fieldset>
                <legend className={labelClass}>Pengiriman</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <label className={radioCardClass}>
                    <input
                      type="radio"
                      name={`${formId}-region`}
                      checked={shippingRegion === "padang"}
                      onChange={() => setShippingRegion("padang")}
                      className="mt-1 accent-[#B84A5E] w-4 h-4"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-[#2E2427]">Kota Padang</span>
                      <span className="block text-xs md:text-sm text-[#256B29]">Gratis ongkir</span>
                    </span>
                  </label>
                  <label className={radioCardClass}>
                    <input
                      type="radio"
                      name={`${formId}-region`}
                      checked={shippingRegion === "outside_padang"}
                      onChange={() => setShippingRegion("outside_padang")}
                      className="mt-1 accent-[#B84A5E] w-4 h-4"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-[#2E2427]">Luar Kota Padang</span>
                      <span className="block text-xs md:text-sm text-[#5E5256]">Ekspedisi, ongkir ditanggung pembeli</span>
                    </span>
                  </label>
                </div>

                {shippingRegion === "padang" && (
                  <div className="mt-1 flex flex-col sm:flex-row sm:gap-4">
                    {[
                      { id: "delivery", label: "Diantar ke alamat" },
                      { id: "pickup", label: "Ambil di workshop" },
                    ].map((option) => (
                      <label key={option.id} className="flex items-center gap-2 min-h-11 text-sm text-[#2E2427] cursor-pointer">
                        <input
                          type="radio"
                          name={`${formId}-padang-method`}
                          checked={padangDeliveryMethod === option.id}
                          onChange={() => setPadangDeliveryMethod(option.id)}
                          className="accent-[#B84A5E] w-4 h-4"
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </fieldset>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="min-h-12 px-4 rounded-xl border border-[#E3D5DA] text-sm font-semibold text-[#2E2427] hover:bg-[#FAF6F7] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl text-sm lg:text-base font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] active:scale-[0.98] transition-[background-color,transform] cursor-pointer disabled:bg-[#EFE6E9] disabled:text-[#5E5256] disabled:cursor-wait"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                      <span>Mengunggah foto...</span>
                    </>
                  ) : (
                    <>
                      <FaWhatsapp className="w-5 h-5" />
                      <span>Kirim ke WhatsApp</span>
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
