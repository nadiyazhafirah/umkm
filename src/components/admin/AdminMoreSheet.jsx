import { useId } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, ChevronRight, ExternalLink, LogOut } from "lucide-react";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

const SPRING = { type: "spring", damping: 25, stiffness: 300 };

/**
 * Lembar Bawah "Lainnya" untuk navigasi admin di ponsel (AdminMoreSheet)
 * Menampung menu yang jarang dipakai (Kategori, FAQ, Pengaturan) serta Lihat Etalase & Keluar,
 * sehingga navigasi bawah cukup 4 tab yang lega.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {Array<{path: string, label: string, description?: string, icon: Function}>} props.items
 * @param {string} props.activePath - location.pathname saat ini
 * @param {string} [props.adminEmail]
 * @param {() => void} props.onSignOut
 * @param {boolean} [props.isSigningOut]
 * @param {string} [props.signOutError]
 */
export default function AdminMoreSheet({
  isOpen,
  onClose,
  items,
  activePath,
  adminEmail = "",
  onSignOut,
  isSigningOut = false,
  signOutError = "",
}) {
  const titleId = useId();
  const shouldReduceMotion = useReducedMotion();
  // Escape, fokus terkunci & dikembalikan ke tombol "Lainnya", kunci scroll
  const sheetRef = useDialogA11y(isOpen, onClose);

  const rowClass =
    "w-full flex items-center gap-3 min-h-14 px-3 rounded-2xl text-[15px] font-medium transition-colors duration-150 motion-reduce:transition-none";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          {/* Langkah 1: Latar gelap, ketuk untuk menutup */}
          <motion.div
            className="absolute inset-0 bg-[#2E2427]/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Langkah 2: Lembar naik dari bawah (pegas lembut, instan bila kurangi gerak) */}
          <motion.div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="absolute inset-x-0 bottom-0 bg-white rounded-t-3xl shadow-[0_-12px_40px_-20px_rgba(46,36,39,0.45)] px-3 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] focus:outline-none"
            initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
            transition={shouldReduceMotion ? { duration: 0 } : SPRING}
          >
            <div className="mx-auto mt-1 mb-2 w-10 h-1.5 rounded-full bg-[#E3D5DA]" aria-hidden="true" />
            <div className="flex items-center justify-between px-2">
              <h2 id={titleId} className="font-serif-heading text-lg font-semibold text-[#2E2427]">
                Menu lainnya
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup menu lainnya"
                className="w-11 h-11 -mr-1 rounded-full text-[#4F4347] hover:bg-[#FAF6F7] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Langkah 3: Menu yang jarang dipakai */}
            <nav aria-label="Menu pengelola lainnya" className="mt-1">
              <ul className="space-y-1">
                {items.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = activePath.startsWith(item.path);
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={`${rowClass} ${isActive ? "bg-[#FBF0F2] text-[#9A3849]" : "text-[#2E2427] hover:bg-[#FAF6F7]"}`}
                      >
                        <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isActive ? "bg-white" : "bg-[#FAF6F7]"}`}>
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block">{item.label}</span>
                          {item.description && (
                            <span className="block text-xs text-[#5E5256] font-normal">{item.description}</span>
                          )}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#5E5256]" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Langkah 4: Aksi akun */}
            <div className="mt-2 pt-2 border-t border-[#EFE6E9] space-y-1">
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={`${rowClass} text-[#2E2427] hover:bg-[#FAF6F7]`}
              >
                <span className="w-9 h-9 rounded-xl bg-[#FAF6F7] flex items-center justify-center shrink-0">
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="flex-1">Lihat Etalase</span>
                <span className="text-xs text-[#5E5256]">tab baru</span>
              </Link>
              <button
                type="button"
                onClick={onSignOut}
                disabled={isSigningOut}
                className={`${rowClass} text-[#9A3849] hover:bg-[#FDF4F5] disabled:opacity-60 cursor-pointer`}
              >
                <span className="w-9 h-9 rounded-xl bg-[#FDF4F5] flex items-center justify-center shrink-0">
                  <LogOut className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="flex-1 text-left">{isSigningOut ? "Keluar..." : "Keluar"}</span>
              </button>
              {signOutError && (
                <p role="alert" className="px-3 text-sm text-[#8F2939]">
                  {signOutError}
                </p>
              )}
              {adminEmail && <p className="px-3 pt-1 text-xs text-[#5E5256] truncate">Masuk sebagai {adminEmail}</p>}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
