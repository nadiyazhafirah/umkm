import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";

// Langkah 1: Komponen tombol melayang WhatsApp (FAB) dengan animasi denyut mengambang lembut 3.5s
export default function FloatingWhatsapp({ whatsappNumber = "6281234567890" }) {
  const cleanPhone = (whatsappNumber || "6281234567890").replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Halo Shafina Craft, saya ingin berkonsultasi seputar pemesanan kriya dan rajutan handmade."
  )}`;

  return (
    <aside aria-label="Aksi Cepat WhatsApp" className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi langsung via WhatsApp Shafina Craft"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg animate-float-pulse hover:[animation-play-state:paused] focus:outline-hidden focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <FaWhatsapp className="w-7 h-7" />

        {/* Tooltip Petunjuk yang Muncul saat Hover (Layar Desktop) */}
        <span className="hidden sm:inline-block pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-[#2E2427] text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
          Chat WhatsApp Kami
        </span>
      </motion.a>
    </aside>
  );
}
