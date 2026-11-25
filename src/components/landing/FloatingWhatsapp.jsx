import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { buildWhatsappUrl } from "../../lib/utils/whatsapp";

// Langkah 1: Tombol melayang WhatsApp (FAB) dengan denyut mengambang lembut 3.5 detik
export default function FloatingWhatsapp({ whatsappNumber = "" }) {
  const [isHiddenByHero, setIsHiddenByHero] = useState(false);
  const whatsappUrl = buildWhatsappUrl(
    whatsappNumber,
    "Halo Shafina Craft, saya ingin berkonsultasi seputar pemesanan kriya dan rajutan handmade."
  );

  // Langkah 1.1: Sembunyikan FAB selama tombol aksi hero (#hero-actions) terlihat, agar tidak menutupinya di ponsel
  useEffect(() => {
    const heroActions = document.getElementById("hero-actions");
    if (!heroActions || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsHiddenByHero(entry.isIntersecting), {
      threshold: 0.1,
    });
    observer.observe(heroActions);
    return () => observer.disconnect();
  }, []);

  // Langkah 1.2: Jangan tampilkan tombol sebelum nomor resmi toko tersedia (tidak ada nomor cadangan palsu)
  if (!whatsappUrl) return null;

  return (
    <aside aria-label="Aksi cepat WhatsApp" className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <AnimatePresence>
        {!isHiddenByHero && (
          <motion.a
            key="whatsapp-fab"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp Shafina Craft"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-[#0B3D1F] shadow-[0_12px_24px_-8px_rgba(37,211,102,0.55)] animate-float-pulse hover:[animation-play-state:paused] motion-reduce:animate-none focus-visible:outline-[#1C9E4D]"
          >
            <FaWhatsapp className="w-7 h-7" />
            <span className="hidden sm:inline-block pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#2E2427] text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Chat WhatsApp Kami
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </aside>
  );
}
