import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

/**
 * Cangkang Dialog Admin (AdminDialog)
 * - Semantik dialog lengkap (role="dialog", aria-modal, judul), Escape, fokus terkunci & dikembalikan.
 * - Tampil sebagai bottom sheet di ponsel dan kartu tengah di layar lebar.
 * - Melindungi isian: bila `isDirty` = true, ketukan di luar dialog / Escape / tombol tutup
 *   meminta konfirmasi dulu, sehingga form yang setengah diisi tidak hilang tanpa sengaja.
 * - `footer` dirender menempel di bawah (sticky), jadi tombol Simpan selalu terlihat.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {boolean} [props.isDirty]
 * @param {boolean} [props.isBusy] - Saat menyimpan/mengunggah, dialog tidak bisa ditutup
 * @param {import("react").ReactNode} [props.footer]
 * @param {"md" | "lg"} [props.size]
 */
export default function AdminDialog({
  isOpen,
  onClose,
  title,
  description,
  isDirty = false,
  isBusy = false,
  footer,
  size = "lg",
  children,
}) {
  const titleId = useId();
  const [isConfirmingDiscard, setIsConfirmingDiscard] = useState(false);

  // Langkah 1: Satu pintu penutupan dialog yang menghormati isian belum tersimpan
  function requestClose() {
    if (isBusy) return;
    if (isDirty) {
      setIsConfirmingDiscard(true);
      return;
    }
    onClose();
  }

  function confirmDiscard() {
    setIsConfirmingDiscard(false);
    onClose();
  }

  const dialogRef = useDialogA11y(isOpen, requestClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="admin-dialog" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#2E2427]/50"
            onClick={requestClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`relative z-10 w-full ${size === "md" ? "sm:max-w-md" : "sm:max-w-xl"} bg-white rounded-t-3xl sm:rounded-3xl shadow-xl flex flex-col max-h-[92vh]`}
          >
            {/* Header */}
            <div className="px-5 py-3 border-b border-[#EFE6E9] flex items-start justify-between gap-3 shrink-0">
              <div className="pt-1.5">
                <h2 id={titleId} className="font-serif-heading text-xl font-semibold text-[#2E2427] leading-tight">
                  {title}
                </h2>
                {description && <p className="mt-1 text-sm text-[#5E5256]">{description}</p>}
              </div>
              <button
                type="button"
                onClick={requestClose}
                disabled={isBusy}
                aria-label="Tutup"
                className="w-11 h-11 -mr-2 rounded-xl text-[#5E5256] hover:text-[#2E2427] hover:bg-[#FAF6F7] flex items-center justify-center disabled:opacity-40 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Isi yang bisa digulir */}
            <div className="flex-1 overflow-y-auto px-5 py-4 text-sm md:text-[15px] text-[#2E2427]">{children}</div>

            {/* Footer menempel di bawah */}
            {footer && <div className="shrink-0 px-5 py-3 border-t border-[#EFE6E9] bg-white sm:rounded-b-3xl">{footer}</div>}

            {/* Konfirmasi buang perubahan */}
            {isConfirmingDiscard && (
              <div className="absolute inset-0 z-20 bg-white/95 rounded-t-3xl sm:rounded-3xl flex items-center justify-center p-6">
                <div role="alertdialog" aria-label="Buang perubahan" className="max-w-xs text-center">
                  <p className="font-serif-heading text-lg font-semibold text-[#2E2427]">Buang perubahan?</p>
                  <p className="mt-1 text-sm text-[#5E5256]">Isian yang belum disimpan akan hilang.</p>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setIsConfirmingDiscard(false)}
                      className="min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
                    >
                      Lanjut mengisi
                    </button>
                    <button
                      type="button"
                      onClick={confirmDiscard}
                      className="min-h-11 px-4 rounded-xl border border-[#E3D5DA] text-sm font-semibold text-[#9A3849] hover:bg-[#FBF0F2] cursor-pointer"
                    >
                      Ya, buang
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
