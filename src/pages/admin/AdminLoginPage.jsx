import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa6";
import { Mail, KeyRound, LogIn, ArrowLeft, AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { signInWithGoogle, signInWithPassword, getCurrentSession, isEmailAllowed } from "../../lib/supabase/auth";

// Langkah 1: Komponen halaman login pengelola toko dengan dukungan autentikasi ganda
export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Langkah 2: State lokal untuk input form, visibilitas password, status loading, dan pesan status
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmittingGoogle, setIsSubmittingGoogle] = useState(false);
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);
  const [customErrorMessage, setCustomErrorMessage] = useState("");

  // Langkah 3: Evaluasi pesan error awal dari redirection ProtectedRoute jika ada
  const locationError =
    location.state?.reason === "unauthorized_email"
      ? "Akun Google Anda berhasil diautentikasi, namun email tersebut belum terdaftar sebagai pengelola resmi Shafina Craft. Silakan hubungi pemilik toko untuk penambahan akses."
      : "";

  const activeErrorMessage = customErrorMessage || locationError;

  // Langkah 3.1: Jika sudah memiliki sesi valid dan whitelist cocok, langsung arahkan ke dashboard
  useEffect(() => {
    async function checkExistingAuth() {
      try {
        const session = await getCurrentSession();
        if (session && session.user && isEmailAllowed(session.user.email)) {
          navigate("/admin", { replace: true });
        }
      } catch (error) {
        console.error("[AdminLoginPage] Gagal memeriksa sesi aktif:", error);
      }
    }

    checkExistingAuth();
  }, [navigate]);

  // Langkah 4: Handler masuk menggunakan Google OAuth 2.0 Single Sign-On
  async function handleGoogleLogin() {
    try {
      setCustomErrorMessage("");
      setIsSubmittingGoogle(true);
      await signInWithGoogle();
      // Browser akan dialihkan secara otomatis ke Google Auth dan kembali ke /admin
    } catch (error) {
      console.error("[AdminLoginPage] Kendala saat inisiasi Google OAuth:", error);
      setCustomErrorMessage(
        error?.message || "Maaf, terjadi kendala saat menghubungkan ke akun Google. Silakan coba kembali."
      );
      setIsSubmittingGoogle(false);
    }
  }

  // Langkah 5: Handler masuk menggunakan Email dan Kata Sandi konvensional (Fallback)
  async function handlePasswordLogin(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setCustomErrorMessage("Mohon lengkapi email dan kata sandi Anda.");
      return;
    }

    try {
      setCustomErrorMessage("");
      setIsSubmittingPassword(true);

      const data = await signInWithPassword(email.trim(), password);

      // Langkah 5.1: Validasi whitelist email setelah login email & kata sandi
      const userEmail = data?.user?.email;
      if (!isEmailAllowed(userEmail)) {
        setCustomErrorMessage(
          "Akun Anda berhasil diautentikasi, namun email belum terdaftar di whitelist pengelola toko."
        );
        setIsSubmittingPassword(false);
        return;
      }

      // Langkah 5.2: Arahkan ke rute tujuan awal atau default ke /admin
      const destination = location.state?.from?.pathname || "/admin";
      navigate(destination, { replace: true });
    } catch (error) {
      console.error("[AdminLoginPage] Kendala saat login dengan kata sandi:", error);
      setCustomErrorMessage(
        error?.message || "Email atau kata sandi yang Anda masukkan belum sesuai. Silakan periksa kembali."
      );
    } finally {
      setIsSubmittingPassword(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-[#E89BA7] selection:text-white">
      {/* Container Utama Berbasis Mobile-First */}
      <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#F0E2E7]">
        {/* Tautan Kembali ke Beranda */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#75676B] hover:text-[#E89BA7] transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Kembali ke Beranda</span>
        </Link>

        {/* Header Bersih Tanpa Badge Dekoratif */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2E2427] leading-tight mb-2">
            Portal Pengelola
          </h1>
          <p className="text-sm text-[#75676B] leading-relaxed">
            Masuk untuk mengelola katalog kriya, ulasan pembeli, FAQ, dan pengaturan usaha Shafina Craft Padang.
          </p>
        </div>

        {/* Banner Pesan Peringatan / Error */}
        {activeErrorMessage && (
          <div className="mb-6 p-3.5 sm:p-4 rounded-2xl bg-[#FFF3EB] border border-[#FFD1BA] text-[#2E2427] text-xs sm:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#E89BA7] shrink-0 mt-0.5" />
            <div className="leading-relaxed">{activeErrorMessage}</div>
          </div>
        )}

        {/* Tombol Utama: Masuk dengan Google */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isSubmittingGoogle || isSubmittingPassword}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-white border border-[#E0D0D5] text-[#2E2427] text-sm font-semibold hover:bg-[#FFF9F5] hover:border-[#E89BA7] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xs disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmittingGoogle ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#E89BA7]" />
            ) : (
              <FaGoogle className="w-4 h-4 text-[#EA4335]" />
            )}
            <span>
              {isSubmittingGoogle ? "Menghubungkan ke Google..." : "Masuk dengan Google"}
            </span>
          </button>

          {/* Divider Pemisah */}
          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-[#F0E2E7] w-full" />
            <span className="bg-white px-3 text-xs text-[#75676B] font-medium uppercase tracking-wider relative">
              atau masuk dengan email
            </span>
          </div>

          {/* Form Login Konvensional (Email & Password Fallback) */}
          <form onSubmit={handlePasswordLogin} className="space-y-4">
            {/* Input Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs sm:text-sm font-semibold text-[#2E2427] mb-1.5"
              >
                Alamat Email Pengelola
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#75676B]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@shafinacraft.com"
                  autoComplete="email"
                  required
                  disabled={isSubmittingGoogle || isSubmittingPassword}
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F0E2E7] text-sm text-[#2E2427] placeholder:text-[#B0A4A8] focus:outline-hidden focus:border-[#E89BA7] focus:ring-2 focus:ring-[#FCEBEF] transition-all disabled:opacity-60"
                />
              </div>
            </div>

            {/* Input Kata Sandi */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs sm:text-sm font-semibold text-[#2E2427] mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#75676B]">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi akun"
                  autoComplete="current-password"
                  required
                  disabled={isSubmittingGoogle || isSubmittingPassword}
                  className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F0E2E7] text-sm text-[#2E2427] placeholder:text-[#B0A4A8] focus:outline-hidden focus:border-[#E89BA7] focus:ring-2 focus:ring-[#FCEBEF] transition-all disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#75676B] hover:text-[#2E2427] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Tombol Submit Form */}
            <button
              type="submit"
              disabled={isSubmittingGoogle || isSubmittingPassword}
              className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#E89BA7] text-white text-sm font-semibold hover:bg-[#D47A88] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xs disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {isSubmittingPassword ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Memverifikasi Akun...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Dashboard</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Catatan Bantuan Keamanan */}
        <p className="text-[11px] sm:text-xs text-[#75676B] text-center mt-6 leading-relaxed">
          Akses portal ini dibatasi khusus untuk email pengelola resmi yang terdaftar pada sistem keamanan Shafina Craft.
        </p>
      </div>
    </main>
  );
}
