import { supabase } from "./client";

// Langkah 1: Memeriksa apakah email pengguna termasuk dalam daftar whitelist pengelola toko
export function isEmailAllowed(email) {
  try {
    if (!email) return false;

    const rawAllowed = import.meta.env.VITE_ALLOWED_ADMIN_EMAILS || "";
    const allowedList = rawAllowed
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    // Langkah 1.1: Jika whitelist kosong di mode pengembangan (development), izinkan akses untuk kemudahan setup awal
    if (allowedList.length === 0 && import.meta.env.DEV) {
      console.warn(
        "[auth] Whitelist VITE_ALLOWED_ADMIN_EMAILS belum diisi. Mengizinkan login di mode pengembangan (DEV)."
      );
      return true;
    }

    return allowedList.includes(email.trim().toLowerCase());
  } catch (error) {
    console.error("[isEmailAllowed] Terjadi kendala saat memeriksa whitelist email:", {
      errorMessage: error?.message,
      emailInput: email,
    });
    return false;
  }
}

// Langkah 2: Masuk menggunakan Google OAuth 2.0 Single Sign-On
export async function signInWithGoogle() {
  try {
    const redirectUrl = `${window.location.origin}/admin`;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectUrl,
        queryParams: {
          // "select_account": pemilik cukup memilih akun, tanpa layar persetujuan berulang setiap login
          prompt: "select_account",
        },
      },
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[signInWithGoogle] Gagal melakukan autentikasi dengan Google:", {
      errorCode: error?.code,
      errorMessage: error?.message,
      errorStack: error?.stack,
    });
    throw new Error(
      "Maaf, terjadi kendala saat menghubungkan ke akun Google. Silakan coba kembali beberapa saat lagi.",
      { cause: error }
    );
  }
}

// Langkah 3: Masuk menggunakan Email dan Kata Sandi konvensional (Metode Fallback)
export async function signInWithPassword(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[signInWithPassword] Gagal login email & password:", {
      errorCode: error?.code,
      errorStatus: error?.status,
      errorMessage: error?.message,
      email,
    });
    // Langkah 3.1: Bedakan kredensial salah dari gangguan koneksi/server agar pemilik tidak meragukan sandinya
    const isCredentialError = error?.code === "invalid_credentials" || error?.status === 400;
    throw new Error(
      isCredentialError
        ? "Email atau kata sandi yang Anda masukkan belum sesuai. Silakan periksa kembali."
        : "Koneksi ke server sedang bermasalah. Periksa internet Anda, lalu coba lagi.",
      { cause: error }
    );
  }
}

// Langkah 4: Mengakhiri sesi login pengelola toko (Sign Out)
export async function signOutAdmin() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[signOutAdmin] Terjadi kendala saat keluar sesi:", {
      errorMessage: error?.message,
    });
    throw new Error("Gagal mengakhiri sesi login. Silakan coba kembali.", { cause: error });
  }
}

// Langkah 5: Mendapatkan data sesi login aktif saat ini
export async function getCurrentSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  } catch (error) {
    console.error("[getCurrentSession] Gagal mengambil sesi aktif:", error);
    return null;
  }
}
