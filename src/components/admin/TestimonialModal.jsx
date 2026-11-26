import { useMemo, useState } from "react";
import { Loader2, Save, Star } from "lucide-react";
import AdminDialog from "./AdminDialog";
import ImageUploader from "./ImageUploader";
import { addTestimonial, updateTestimonial } from "../../lib/supabase/testimonials";
import { useImageCleanup } from "../../lib/hooks/useImageCleanup";

const FIELD_CLASS =
  "w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15";
const LABEL_CLASS = "block font-semibold text-[#2E2427] mb-1.5";

/**
 * Modal Tambah & Edit Ulasan (TestimonialModal)
 * Kejujuran data (PRODUCT.md prinsip 4): kota TIDAK diisi otomatis, dan teks asli dari pembeli
 * ditampilkan sebagai pembanding saat admin mengedit ulasan kiriman pembeli.
 */
export default function TestimonialModal({ isOpen, onClose, onSuccess, testimonialToEdit = null }) {
  return isOpen ? (
    <TestimonialModalContent
      key={testimonialToEdit?.id || "new-testimonial"}
      onClose={onClose}
      onSuccess={onSuccess}
      testimonialToEdit={testimonialToEdit}
    />
  ) : null;
}

function TestimonialModalContent({ onClose, onSuccess, testimonialToEdit }) {
  const isEditing = Boolean(testimonialToEdit);
  const { trackUpload, commitImages } = useImageCleanup();
  const initialValues = useMemo(
    () => ({
      customerName: testimonialToEdit?.customer_name || "",
      customerCity: testimonialToEdit?.customer_city || "",
      rating: Number(testimonialToEdit?.rating) || 5,
      reviewText: testimonialToEdit?.review_text || "",
      productName: testimonialToEdit?.product_name || "",
      avatarUrl: testimonialToEdit?.avatar_url || "",
      avatarStoragePath: testimonialToEdit?.avatar_storage_path || "",
      isActive: testimonialToEdit ? testimonialToEdit.is_active !== false : true,
      isFeatured: Boolean(testimonialToEdit?.is_featured),
    }),
    [testimonialToEdit]
  );
  const [form, setForm] = useState(initialValues);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialValues);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // Langkah 1: Simpan ulasan
  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.customerName.trim()) {
      setErrorMessage("Mohon isi nama pembeli.");
      return;
    }
    if (!form.reviewText.trim()) {
      setErrorMessage("Mohon isi teks ulasan.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const payload = {
        customer_name: form.customerName.trim(),
        customer_city: form.customerCity.trim() || null,
        rating: Math.min(5, Math.max(1, Number(form.rating) || 5)),
        review_text: form.reviewText.trim(),
        product_name: form.productName.trim() || null,
        avatar_url: form.avatarUrl.trim() || null,
        avatar_storage_path: form.avatarStoragePath.trim() || null,
        is_active: form.isActive,
        // Ulasan yang disembunyikan tidak boleh berstatus unggulan
        is_featured: form.isActive && form.isFeatured,
      };

      if (isEditing) await updateTestimonial(testimonialToEdit.id, payload);
      else await addTestimonial(payload);

      // Hapus foto lama/unggahan yang tidak dipakai lagi dari Storage
      await commitImages({ previousUrls: [initialValues.avatarUrl], finalUrls: [payload.avatar_url] });
      onSuccess?.(isEditing ? "Perubahan ulasan tersimpan." : "Ulasan ditambahkan.");
      onClose();
    } catch (error) {
      console.error("[TestimonialModal.handleSubmit] Gagal menyimpan ulasan:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
      });
      setErrorMessage(error?.message || "Ulasan belum berhasil disimpan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const isOriginalTextChanged = isEditing && form.reviewText.trim() !== (testimonialToEdit.review_text || "").trim();

  return (
    <AdminDialog
      isOpen
      onClose={onClose}
      title={isEditing ? "Ubah Ulasan" : "Tambah Ulasan"}
      isDirty={isDirty}
      isBusy={isSubmitting}
      footer={
        <div className="flex justify-end">
          <button
            type="submit"
            form="testimonial-form"
            disabled={isSubmitting || isUploadingPhoto}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <Save className="w-4 h-4" />}
            <span>{isSubmitting ? "Menyimpan..." : "Simpan Ulasan"}</span>
          </button>
        </div>
      }
    >
      <form id="testimonial-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && (
          <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-[#8F2939] text-sm">
            {errorMessage}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="testimonial-name" className={LABEL_CLASS}>
              Nama pembeli
            </label>
            <input
              id="testimonial-name"
              type="text"
              value={form.customerName}
              onChange={(event) => updateField("customerName", event.target.value)}
              className={FIELD_CLASS}
            />
          </div>
          <div>
            <label htmlFor="testimonial-city" className={LABEL_CLASS}>
              Kota <span className="font-normal text-[#5E5256]">(opsional)</span>
            </label>
            <input
              id="testimonial-city"
              type="text"
              value={form.customerCity}
              onChange={(event) => updateField("customerCity", event.target.value)}
              placeholder="Kosongkan bila tidak tahu"
              className={FIELD_CLASS}
            />
          </div>
        </div>

        <fieldset>
          <legend className={LABEL_CLASS}>Rating</legend>
          <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating bintang">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={form.rating === value}
                aria-label={`${value} bintang`}
                onClick={() => updateField("rating", value)}
                className="w-11 h-11 rounded-xl flex items-center justify-center hover:bg-[#FBF0F2] cursor-pointer"
              >
                <Star className={`w-6 h-6 ${value <= form.rating ? "fill-[#B84A5E] text-[#B84A5E]" : "text-[#C9B8BE]"}`} />
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="testimonial-text" className={LABEL_CLASS}>
            Isi ulasan
          </label>
          <textarea
            id="testimonial-text"
            rows={4}
            value={form.reviewText}
            onChange={(event) => updateField("reviewText", event.target.value)}
            className={`${FIELD_CLASS} py-3 leading-relaxed`}
          />
          {isOriginalTextChanged && (
            <div className="mt-2 rounded-xl bg-[#FAF6F7] p-3 text-sm">
              <p className="font-semibold text-[#4F4347]">Teks asli dari pembeli:</p>
              <p className="mt-1 text-[#5E5256] whitespace-pre-line">{testimonialToEdit.review_text}</p>
              <p className="mt-2 text-xs md:text-sm text-[#5E5256]">
                Ubah seperlunya saja (ejaan atau kata kasar), agar ulasan tetap jujur.
              </p>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="testimonial-product" className={LABEL_CLASS}>
            Produk yang dibeli <span className="font-normal text-[#5E5256]">(opsional)</span>
          </label>
          <input
            id="testimonial-product"
            type="text"
            value={form.productName}
            onChange={(event) => updateField("productName", event.target.value)}
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <span className={LABEL_CLASS}>
            Foto pembeli <span className="font-normal text-[#5E5256]">(opsional)</span>
          </span>
          <ImageUploader
            currentImageUrl={form.avatarUrl}
            bucketName="testimonials"
            folder="avatars"
            onUploadingChange={setIsUploadingPhoto}
            onUploadSuccess={({ publicUrl, storagePath }) => {
              trackUpload(publicUrl);
              setForm((prev) => ({ ...prev, avatarUrl: publicUrl, avatarStoragePath: storagePath }));
            }}
            onRemove={() => setForm((prev) => ({ ...prev, avatarUrl: "", avatarStoragePath: "" }))}
          />
        </div>

        <div className="pt-1 border-t border-[#EFE6E9]">
          <label className="flex items-start gap-3 min-h-11 py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => updateField("isActive", event.target.checked)}
              className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
            />
            <span>Tampilkan di situs (sudah disetujui)</span>
          </label>
          <label className={`flex items-start gap-3 min-h-11 py-2 ${form.isActive ? "cursor-pointer" : "opacity-50"}`}>
            <input
              type="checkbox"
              checked={form.isActive && form.isFeatured}
              disabled={!form.isActive}
              onChange={(event) => updateField("isFeatured", event.target.checked)}
              className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
            />
            <span>Jadikan ulasan unggulan (tampil lebih dulu di Beranda)</span>
          </label>
        </div>
      </form>
    </AdminDialog>
  );
}
