/**
 * Penerjemah Error Database ke Pesan Ramah Pengguna (AGENTS.md aturan 10)
 *
 * Pesan mentah dari Supabase/PostgreSQL (misal "duplicate key value violates unique constraint")
 * TIDAK boleh tampil ke pengguna. Fungsi ini mencatat detail teknis lengkap di konsol untuk developer,
 * lalu mengembalikan Error baru berisi kalimat aman yang mudah dipahami pemilik toko.
 */

/**
 * @typedef {Object} FriendlyErrorOptions
 * @property {string} sourceTag - Nama fungsi/modul asal error untuk log developer, misal "addCategory"
 * @property {string} fallbackMessage - Pesan umum bila kode error tidak dikenali
 * @property {string} [duplicateMessage] - Pesan khusus untuk data ganda (kode 23505)
 * @property {string} [inUseMessage] - Pesan khusus untuk data yang masih dipakai data lain (kode 23503)
 * @property {Object} [payload] - Data masukan yang dikirim, untuk membantu debugging
 */

// Langkah 1: Tentukan kalimat ramah berdasarkan kode error PostgreSQL / PostgREST
function pickFriendlyMessage(error, options) {
  const code = String(error?.code || "");
  const message = String(error?.message || "").toLowerCase();

  if (code === "23505") {
    return options.duplicateMessage || "Data dengan nama atau kode yang sama sudah ada. Coba gunakan nama lain.";
  }
  if (code === "23503") {
    return options.inUseMessage || "Data ini masih dipakai oleh data lain, sehingga belum bisa diubah atau dihapus.";
  }
  if (code === "42501" || code === "PGRST301" || message.includes("row-level security") || message.includes("jwt")) {
    return "Sesi login Anda mungkin sudah berakhir. Silakan keluar lalu masuk kembali, kemudian coba lagi.";
  }
  if (error?.name === "TypeError" || message.includes("failed to fetch") || message.includes("network")) {
    return "Koneksi internet sedang bermasalah. Periksa jaringan Anda, lalu coba lagi.";
  }
  return options.fallbackMessage;
}

// Langkah 2: Catat detail teknis untuk developer, lalu kembalikan Error dengan pesan aman untuk pengguna
export function toFriendlyDbError(error, options) {
  console.error(`[${options.sourceTag}] Kendala database:`, {
    errorCode: error?.code,
    errorMessage: error?.message,
    errorDetails: error?.details,
    errorHint: error?.hint,
    errorStack: error?.stack,
    inputPayload: options.payload,
  });
  return new Error(pickFriendlyMessage(error, options), { cause: error });
}
