import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Komponen Pembantu ScrollToTop
 * Menjamin setiap kali rute berpindah di React Router, peramban otomatis kembali ke koordinat paling atas (0, 0),
 * atau menggulir ke elemen sasaran jika URL memuat hash spesifik.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Jika ada anchor hash, gulir ke elemen target setelah DOM selesai di-render
    if (hash) {
      const targetElement = document.getElementById(hash.replace("#", ""));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // Default: Gulir instan ke paling atas halaman
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
}
