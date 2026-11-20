/**
 * Modul Penanganan Error Terpusat (Centralized Error Handler)
 * 
 * Modul ini mempraktikkan pemisahan tegas antara:
 * 1. Pesan aman, ramah, dan solutif untuk antarmuka pengguna (User-Facing).
 * 2. Pencatatan log teknis lengkap untuk konsol pengembang (Developer-Facing).
 * 
 * @param {string} context - Nama modul/fungsi lokasi terjadinya kendala
 * @param {unknown} error - Objek error mentah yang ditangkap di blok catch
 * @param {string} [fallbackMessage] - Pesan alternatif ramah pengguna
 * @returns {{ userMessage: string, developerDetails?: unknown }} Objek respon error terstandarisasi
 */
export function handleAppError(context, error, fallbackMessage) {
  // Langkah 1 (Developer-Facing): Catat rincian teknis lengkap ke konsol pengembang
  console.error(`[${context}] Terjadi kendala teknis:`, {
    rawError: error,
    errorMessage: error?.message,
    errorCode: error?.code,
    errorStack: error?.stack,
    timestamp: new Date().toISOString()
  });

  // Langkah 2 (User-Facing): Siapkan pesan santun, tenang, dan bebas istilah teknis
  let safeUserMessage =
    fallbackMessage ||
    "Maaf, terjadi kendala saat memproses permintaan Anda. Silakan coba beberapa saat lagi atau hubungi kami via WhatsApp.";

  // Langkah 2.1: Deteksi masalah koneksi internet secara spesifik namun tetap ramah
  if (error instanceof Error) {
    const errorMsgLower = (error.message || "").toLowerCase();
    if (errorMsgLower.includes("network") || errorMsgLower.includes("offline") || errorMsgLower.includes("fetch")) {
      safeUserMessage =
        "Koneksi internet Anda terputus atau tidak stabil. Mohon periksa jaringan Anda dan coba beberapa saat lagi.";
    }
  }

  // Langkah 3: Kembalikan objek respon (detail teknis hanya disertakan saat mode pengembangan/DEV)
  return {
    userMessage: safeUserMessage,
    developerDetails: import.meta.env.DEV ? error : undefined
  };
}
