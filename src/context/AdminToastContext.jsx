import { createContext, useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

// Langkah 1: Context notifikasi singkat (toast) khusus dashboard admin
// eslint-disable-next-line react-refresh/only-export-components
export const AdminToastContext = createContext(null);

const TOAST_DURATION_MS = 6000;

/**
 * @typedef {Object} AdminToastOptions
 * @property {string} message - Kalimat singkat untuk pemilik toko
 * @property {"success" | "error"} [tone] - Warna & ikon toast
 * @property {string} [actionLabel] - Label tombol aksi, misal "Urungkan"
 * @property {() => void} [onAction] - Fungsi yang dijalankan saat tombol aksi ditekan
 */

// Langkah 2: Provider toast. Satu toast tampil di satu waktu, di atas navigasi bawah ponsel.
export function AdminToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const hideToast = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  /** @param {AdminToastOptions} options */
  const showToast = useCallback((options) => {
    window.clearTimeout(timerRef.current);
    setToast({ id: Date.now(), tone: "success", ...options });
    timerRef.current = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
  }, []);

  function handleAction() {
    const action = toast?.onAction;
    hideToast();
    action?.();
  }

  return (
    <AdminToastContext.Provider value={{ showToast, hideToast }}>
      {children}

      {/* Wadah toast: bottom 88px di ponsel (di atas navigasi bawah), 24px di layar lebar */}
      <div aria-live="polite" className="fixed inset-x-0 bottom-[88px] md:bottom-6 z-[60] flex justify-center px-4 pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              role={toast.tone === "error" ? "alert" : "status"}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`pointer-events-auto w-full max-w-md flex items-center gap-3 pl-4 pr-1.5 py-1.5 rounded-2xl shadow-lg text-sm ${
                toast.tone === "error" ? "bg-[#5C1F2A] text-white" : "bg-[#2E2427] text-white"
              }`}
            >
              {toast.tone === "error" ? (
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <p className="flex-1 py-2 leading-snug">{toast.message}</p>
              {toast.actionLabel && (
                <button
                  type="button"
                  onClick={handleAction}
                  className="min-h-11 px-3 rounded-xl font-semibold text-[#F9D5DC] hover:bg-white/10 cursor-pointer"
                >
                  {toast.actionLabel}
                </button>
              )}
              <button
                type="button"
                onClick={hideToast}
                aria-label="Tutup notifikasi"
                className="w-11 h-11 rounded-xl flex items-center justify-center hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AdminToastContext.Provider>
  );
}
