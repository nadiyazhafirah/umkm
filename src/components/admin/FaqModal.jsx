import { useState } from "react";
import { X, Loader2, Save } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { addFaq, updateFaq } from "../../lib/supabase/faqs";

/**
 * Modal Tambah & Edit Pertanyaan FAQ
 * Menggunakan pola pemisahan dialog container dan content form ber-key untuk inisialisasi state murni tanpa efek samping.
 */
export default function FaqModal({ isOpen, onClose, onSuccess, faqToEdit = null }) {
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
          <FaqModalContent
            key={faqToEdit?.id || "new-faq"}
            onClose={onClose}
            onSuccess={onSuccess}
            faqToEdit={faqToEdit}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FaqModalContent({ onClose, onSuccess, faqToEdit }) {
  const isEditing = Boolean(faqToEdit);

  // Langkah 1: Inisialisasi state langsung dari props
  const [question, setQuestion] = useState(faqToEdit?.question || "");
  const [answer, setAnswer] = useState(faqToEdit?.answer || "");
  const [displayOrder, setDisplayOrder] = useState(
    faqToEdit?.display_order != null ? faqToEdit.display_order : 1
  );
  const [isActive, setIsActive] = useState(faqToEdit?.is_active !== false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Langkah 2: Handler simpan data FAQ
  async function handleSubmit(e) {
    e.preventDefault();

    if (!question.trim()) {
      setErrorMessage("Mohon masukkan teks pertanyaan FAQ.");
      return;
    }

    if (!answer.trim()) {
      setErrorMessage("Mohon masukkan teks jawaban edukatif FAQ.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const payload = {
        question: question.trim(),
        answer: answer.trim(),
        display_order: Number(displayOrder) || 1,
        is_active: isActive,
      };

      if (isEditing) {
        await updateFaq(faqToEdit.id, payload);
      } else {
        await addFaq(payload);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("[FaqModal] Gagal menyimpan FAQ:", error);
      setErrorMessage(error?.message || "Gagal menyimpan pertanyaan FAQ.");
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
            {isEditing ? "Edit Pertanyaan FAQ" : "Tambah Pertanyaan FAQ"}
          </h2>
          <p className="text-xs text-[#8C8084] mt-0.5">
            Pertanyaan umum seputar pemesanan kriya, DP, ongkir, dan durasi PO.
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

        {/* Input Pertanyaan */}
        <div>
          <label htmlFor="faq-question" className="block font-medium text-[#2E2427] mb-1.5">
            Teks Pertanyaan <span className="text-[#B84A5E]">*</span>
          </label>
          <input
            id="faq-question"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Contoh: Berapa lama estimasi waktu pengerjaan rajutan custom?"
            required
            className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors"
          />
        </div>

        {/* Input Jawaban */}
        <div>
          <label htmlFor="faq-answer" className="block font-medium text-[#2E2427] mb-1.5">
            Teks Jawaban Edukatif &amp; Jelas <span className="text-[#B84A5E]">*</span>
          </label>
          <textarea
            id="faq-answer"
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Jelaskan secara transparan durasi pengerjaan, skema DP 20%, gratis ongkir Padang, atau alur konsultasi kustom..."
            required
            className="w-full p-3 rounded-xl bg-white border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors leading-relaxed"
          />
        </div>

        {/* Nomor Urut Tampil */}
        <div className="flex items-center gap-3">
          <div className="w-32">
            <label htmlFor="faq-order" className="block font-medium text-[#2E2427] mb-1.5">
              Nomor Urut Tampil
            </label>
            <input
              id="faq-order"
              type="number"
              min="1"
              max="99"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
            />
          </div>
          <p className="text-[11px] text-[#8C8084] mt-5">
            Nomor urut menentukan posisi pertanyaan pada accordion landing page publik (1 paling atas).
          </p>
        </div>

        {/* Status Aktif Publik */}
        <div className="pt-2 border-t border-[#EFE6E9]">
          <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[#2E2427]">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded text-[#B84A5E] focus:ring-[#B84A5E]"
            />
            <span className="font-medium">Tampilkan pertanyaan ini di accordion landing page publik</span>
          </label>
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
                <span>{isEditing ? "Perbarui FAQ" : "Simpan FAQ"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
