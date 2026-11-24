import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, MapPin, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

// Langkah 1: Komponen menu drawer khusus perangkat seluler (< 768px) yang mudah dijangkau jempol
export default function MobileDrawer({ isOpen, onClose, onOpenCustomModal, whatsappNumber = "6281234567890" }) {
  const cleanPhone = (whatsappNumber || "6281234567890").replace(/\D/g, "");
  const generalWhatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Halo Shafina Craft, saya ingin berkonsultasi seputar pesanan kriya dan rajutan handmade."
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu Navigasi Mobile">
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

          {/* Kontainer Panel Drawer Geser dari Kanan */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed top-0 bottom-0 right-0 w-[290px] max-w-[85vw] bg-white shadow-xl flex flex-col justify-between p-5 sm:p-6 overflow-y-auto"
          >
            <div>
              {/* Header Drawer & Tombol Tutup */}
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE6E9]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E]">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2a5 5 0 0 1 5 5c0 3-5 7-5 7s-5-4-5-7a5 5 0 0 1 5-5z" />
                      <path d="M12 22a5 5 0 0 1-5-5c0-3 5-7 5-7s5 4 5 7a5 5 0 0 1-5 5z" />
                    </svg>
                  </div>
                  <span className="text-sm font-bold text-[#2E2427]">Shafina Craft</span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup Menu"
                  className="p-2 text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FBF0F2] rounded-xl transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Daftar Tautan Navigasi Terstruktur */}
              <div className="mt-5 space-y-4">
                <div>
                  <p className="px-3 text-[11px] font-semibold text-[#8C8084] uppercase tracking-wider mb-1.5">
                    Menu Navigasi
                  </p>
                  <nav className="flex flex-col gap-0.5">
                    <Link
                      to="/"
                      onClick={onClose}
                      className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#2E2427] hover:bg-[#FBF0F2] hover:text-[#B84A5E] active:bg-[#F4E1E5] transition-colors min-h-[44px] flex items-center"
                    >
                      Beranda
                    </Link>
                    <Link
                      to="/katalog"
                      onClick={onClose}
                      className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#2E2427] hover:bg-[#FBF0F2] hover:text-[#B84A5E] active:bg-[#F4E1E5] transition-colors min-h-[44px] flex items-center"
                    >
                      Katalog
                    </Link>
                    <Link
                      to="/galeri"
                      onClick={onClose}
                      className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#2E2427] hover:bg-[#FBF0F2] hover:text-[#B84A5E] active:bg-[#F4E1E5] transition-colors min-h-[44px] flex items-center"
                    >
                      Galeri
                    </Link>
                    <Link
                      to="/ketentuan"
                      onClick={onClose}
                      className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#2E2427] hover:bg-[#FBF0F2] hover:text-[#B84A5E] active:bg-[#F4E1E5] transition-colors min-h-[44px] flex items-center"
                    >
                      Ketentuan
                    </Link>
                    <Link
                      to="/tentang"
                      onClick={onClose}
                      className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#2E2427] hover:bg-[#FBF0F2] hover:text-[#B84A5E] active:bg-[#F4E1E5] transition-colors min-h-[44px] flex items-center"
                    >
                      Tentang
                    </Link>
                  </nav>
                </div>
              </div>

              {/* Tombol Aksi Cepat Konsultasi Desain Custom */}
              <div className="mt-6 pt-5 border-t border-[#EFE6E9] space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCustomModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#B84A5E] bg-[#FBF0F2] border border-[#F3D9DE] hover:bg-[#F4E1E5] active:scale-[0.98] transition-all cursor-pointer min-h-[44px]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Konsultasi Desain Custom</span>
                </button>

                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] active:scale-[0.98] transition-all cursor-pointer min-h-[44px]"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Chat WhatsApp Admin</span>
                </a>
              </div>
            </div>

            {/* Informasi Ringkas Workshop Padang di Bagian Bawah */}
            <div className="pt-6 border-t border-[#EFE6E9] text-xs text-[#6E6266] space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
                <span>Alai Parak Kopi, Padang Utara, Kota Padang</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#B84A5E] shrink-0" />
                <span>Senin - Sabtu: 09.00 - 17.00 WIB</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
