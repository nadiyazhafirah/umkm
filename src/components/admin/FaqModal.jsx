import { useMemo, useState } from "react";
import { Loader2, Save } from "lucide-react";
import AdminDialog from "./AdminDialog";
import { addFaq, updateFaq } from "../../lib/supabase/faqs";

const FIELD_CLASS =
  "w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15";
const LABEL_CLASS = "block font-semibold text-[#2E2427] mb-1.5";

/**
 * Modal Tambah & Edit FAQ (FaqModal)
 * Nomor urut tidak diketik di sini: FAQ baru otomatis ditaruh paling akhir,
 * lalu posisinya diatur dengan tombol naik/turun di halaman FAQ.
 *
 * @param {number} [props.nextDisplayOrder] - Urutan untuk FAQ baru (paling akhir)
 */
export default function FaqModal({ isOpen, onClose, onSuccess, faqToEdit = null, nextDisplayOrder = 1 }) {
  return isOpen ? (
    <FaqModalContent
      key={faqToEdit?.id || "new-faq"}
      onClose={onClose}
      onSuccess={onSuccess}
      faqToEdit={faqToEdit}
      nextDisplayOrder={nextDisplayOrder}
    />
  ) : null;
}

function FaqModalContent({ onClose, onSuccess, faqToEdit, nextDisplayOrder }) {
  const isEditing = Boolean(faqToEdit);
  const initialValues = useMemo(
    () => ({
      question: faqToEdit?.question || "",
      answer: faqToEdit?.answer || "",
      isActive: faqToEdit ? faqToEdit.is_active !== false : true,
    }),
    [faqToEdit]
  );
  const [form, setForm] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialValues);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // Langkah 1: Simpan FAQ
  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.question.trim()) {
      setErrorMessage("Mohon isi pertanyaan.");
      return;
    }
    if (!form.answer.trim()) {
      setErrorMessage("Mohon isi jawaban.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const payload = {
        question: form.question.trim(),
        answer: form.answer.trim(),
        is_active: form.isActive,
        ...(isEditing ? {} : { display_order: nextDisplayOrder }),
      };
      if (isEditing) await updateFaq(faqToEdit.id, payload);
      else await addFaq(payload);

      onSuccess?.(isEditing ? "Perubahan FAQ tersimpan." : "FAQ baru ditambahkan di urutan paling akhir.");
      onClose();
    } catch (error) {
      console.error("[FaqModal.handleSubmit] Gagal menyimpan FAQ:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
      });
      setErrorMessage(error?.message || "FAQ belum berhasil disimpan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AdminDialog
      isOpen
      onClose={onClose}
      title={isEditing ? "Edit FAQ" : "Tambah FAQ"}
      isDirty={isDirty}
      isBusy={isSubmitting}
      footer={
        <div className="flex justify-end">
          <button
            type="submit"
            form="faq-form"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <Save className="w-4 h-4" />}
            <span>{isSubmitting ? "Menyimpan..." : "Simpan FAQ"}</span>
          </button>
        </div>
      }
    >
      <form id="faq-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && (
          <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-[#8F2939] text-sm">
            {errorMessage}
          </p>
        )}

        <div>
          <label htmlFor="faq-question" className={LABEL_CLASS}>
            Pertanyaan
          </label>
          <input
            id="faq-question"
            type="text"
            value={form.question}
            onChange={(event) => updateField("question", event.target.value)}
            placeholder="Contoh: Berapa DP untuk pesanan custom?"
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="faq-answer" className={LABEL_CLASS}>
            Jawaban
          </label>
          <textarea
            id="faq-answer"
            rows={5}
            value={form.answer}
            onChange={(event) => updateField("answer", event.target.value)}
            placeholder="Tulis jawaban singkat dan ramah."
            className={`${FIELD_CLASS} py-3 leading-relaxed`}
          />
        </div>

        <label className="flex items-start gap-3 min-h-11 py-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => updateField("isActive", event.target.checked)}
            className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
          />
          <span>Tampilkan di situs</span>
        </label>
      </form>
    </AdminDialog>
  );
}
