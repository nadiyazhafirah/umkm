import { createClient } from "@supabase/supabase-js";

// Langkah 1: Mengambil URL dan Public Anon Key Supabase dari variabel lingkungan Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Langkah 2: Validasi keberadaan kredensial sebelum inisialisasi dilakukan
if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "[supabaseClient] Kredensial VITE_SUPABASE_URL atau VITE_SUPABASE_ANON_KEY belum dikonfigurasi di file .env"
  );
}

// Langkah 3: Inisialisasi klien Supabase tunggal (singleton) dengan persistensi sesi otomatis
export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "", {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
