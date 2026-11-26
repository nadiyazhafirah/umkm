import { Loader2, AlertCircle } from "lucide-react";
import AdminDialog from "./AdminDialog";

/**
 * Dialog Konfirmasi Admin (ConfirmDialog) untuk tindakan berisiko seperti menghapus data.
 * Pesan error ditampilkan DI DALAM dialog, sehingga tidak tersembunyi di belakang lapisan gelap.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {() => void} props.onConfirm
 * @param {string} props.title - Misal: Hapus "Bros Rajut BR-1"?
 * @param {string} props.description - Akibat tindakan, dalam bahasa sederhana
 * @param {string} [props.confirmLabel]
 * @param {boolean} [props.isWorking]
 * @param {string} [props.errorMessage]
 */
export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Ya, hapus",
  isWorking = false,
  errorMessage = "",
}) {
  return (
    <AdminDialog
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="md"
      isBusy={isWorking}
      footer={
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isWorking}
            className="min-h-11 px-4 rounded-xl border border-[#E3D5DA] text-sm font-semibold text-[#2E2427] hover:bg-[#FAF6F7] disabled:opacity-50 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isWorking}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {isWorking && <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />}
            <span>{isWorking ? "Memproses..." : confirmLabel}</span>
          </button>
        </div>
      }
    >
      <p className="text-sm md:text-[15px] text-[#5E5256] leading-relaxed">{description}</p>
      {errorMessage && (
        <p role="alert" className="mt-3 flex items-start gap-2 text-sm text-[#8F2939] bg-[#FDF4F5] rounded-xl px-3 py-2.5">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </p>
      )}
    </AdminDialog>
  );
}
