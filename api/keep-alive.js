/**
 * Fungsi Serverless Vercel: Keep-Alive Database Supabase
 *
 * Supabase paket gratis menjeda (pause) proyek yang tidak menerima aktivitas
 * database selama 7 hari. Vercel Cron (lihat `crons` di vercel.json) memanggil
 * rute ini sekali sehari agar database selalu menerima query ringan dan tetap aktif.
 *
 * Variabel lingkungan yang dibaca (diatur di Vercel Dashboard):
 * - VITE_SUPABASE_URL      : URL proyek Supabase (sama dengan aplikasi utama)
 * - VITE_SUPABASE_ANON_KEY : Anon key publik Supabase (sama dengan aplikasi utama)
 * - CRON_SECRET            : (Opsional, disarankan) Kunci rahasia agar hanya Vercel Cron yang bisa memanggil rute ini
 */

// Langkah 1: Fungsi handler yang dipanggil Vercel setiap ada request ke /api/keep-alive
export default async function handler(request, response) {
  // Langkah 1.1: Jika CRON_SECRET diisi, tolak request yang tidak membawa kunci rahasia yang benar.
  // Vercel Cron otomatis mengirim header "Authorization: Bearer <CRON_SECRET>".
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && request.headers.authorization !== `Bearer ${cronSecret}`) {
    return response.status(401).json({ ok: false, message: "Akses ditolak." });
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

  try {
    // Langkah 2: Pastikan kredensial Supabase sudah tersedia di environment Vercel
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variable.");
    }

    // Langkah 3: Kirim query paling ringan (ambil 1 id pengaturan usaha) lewat REST API Supabase.
    // Tabel business_settings boleh dibaca publik (RLS "Public Read Business Settings").
    const queryUrl = `${supabaseUrl}/rest/v1/business_settings?select=id&limit=1`;
    const supabaseResponse = await fetch(queryUrl, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
    });

    // Langkah 4: Anggap gagal bila Supabase membalas status selain 2xx
    if (!supabaseResponse.ok) {
      const responseBody = await supabaseResponse.text();
      const statusError = new Error(`Supabase responded with status ${supabaseResponse.status}.`);
      statusError.code = supabaseResponse.status;
      statusError.details = responseBody;
      throw statusError;
    }

    // Langkah 5: Berhasil, kembalikan ringkasan singkat beserta waktu ping
    return response.status(200).json({ ok: true, pingedAt: new Date().toISOString() });
  } catch (error) {
    // Langkah 6 (Untuk Developer): Catat detail teknis lengkap di log Vercel
    console.error("[api/keep-alive] Gagal melakukan ping ke database Supabase:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      errorDetails: error?.details,
      errorStack: error?.stack,
      hasSupabaseUrl: Boolean(supabaseUrl),
      hasSupabaseAnonKey: Boolean(supabaseAnonKey),
    });

    // Langkah 7 (Untuk Pemanggil): Balas dengan pesan aman tanpa detail internal
    return response.status(500).json({ ok: false, message: "Ping database gagal. Periksa log Vercel." });
  }
}
