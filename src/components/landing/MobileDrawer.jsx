import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, MapPin, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsappUrl } from "../../lib/utils/whatsapp";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

const NAV_LINKS = [
  { to: "/", label: "Beranda" },
  { to: "/katalog", label: "Katalog" },
  { to: "/galeri", label: "Galeri" },
  { to: "/ketentuan", label: "Ketentuan" },
  { to: "/tentang", label: "Tentang" },
];

// Langkah 1: Menu drawer khusus ponsel (< 768px) yang mudah dijangkau jempol
export default function MobileDrawer({ isOpen, onClose, onOpenCustomModal, whatsappNumber = "", settings = null }) {
  const location = useLocation();
  const dialogRef = useDialogA11y(isOpen, onClose);

  // Langkah 1.1: Tautan WhatsApp & info workshop hanya tampil bila data resmi dari Pengaturan Usaha tersedia
  const generalWhatsappUrl = buildWhatsappUrl(
    whatsappNumber,
    "Halo Shafina Craft, saya ingin berkonsultasi seputar pesanan kriya dan rajutan handmade."
  );
  const workshopAddress = settings?.full_address?.trim() || "";
  const workshopHours = settings?.workshop_hours?.trim() || "";
  const brandName = settings?.brand_name || "Shafina Craft";

  function isLinkActive(path) {
    return path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="mobile-drawer" className="fixed inset-0 z-50 md:hidden">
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
            aria-label="Menu navigasi"
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-0 bottom-0 right-0 w-[300px] max-w-[85vw] bg-white shadow-xl flex flex-col justify-between p-5 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE6E9]">
                <span className="font-serif-heading text-lg font-bold text-[#2E2427]">{brandName}</span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup menu"
                  className="w-11 h-11 -mr-2 text-[#5E5256] hover:text-[#2E2427] hover:bg-[#FAF6F7] rounded-xl flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Navigasi utama" className="mt-4 flex flex-col">
                {NAV_LINKS.map((link) => {
                  const isActive = isLinkActive(link.to);
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={`min-h-12 px-3 rounded-xl text-base font-semibold flex items-center transition-colors ${
                        isActive ? "text-[#9A3849] bg-[#FBF0F2]" : "text-[#2E2427] hover:bg-[#FAF6F7]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 pt-5 border-t border-[#EFE6E9] space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCustomModal?.();
                  }}
                  className="w-full flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl text-sm font-semibold text-[#9A3849] bg-[#FBF0F2] border border-[#F3D9DE] hover:bg-[#F4E1E5] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Konsultasi Desain Custom</span>
                </button>

                {generalWhatsappUrl && (
                  <a
                    href={generalWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849]"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                    <span>Chat WhatsApp Admin</span>
                  </a>
                )}
              </div>
            </div>

            {/* Info workshop (dibaca dari Pengaturan Usaha, bukan teks tetap) */}
            {(workshopAddress || workshopHours) && (
              <div className="pt-6 border-t border-[#EFE6E9] text-sm text-[#5E5256] space-y-2">
                {workshopAddress && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{workshopAddress}</span>
                  </div>
                )}
                {workshopHours && (
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{workshopHours}</span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
