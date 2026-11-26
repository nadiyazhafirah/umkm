import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa6";
import { Mail, KeyRound, LogIn, ArrowLeft, AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import {
  signInWithGoogle,
  signInWithPassword,
  signOutAdmin,
  getCurrentSession,
  isEmailAllowed,
} from "../../lib/supabase/auth";

// Pesan aman yang sama untuk login Google maupun email bila akun bukan pengelola resmi (AGENTS.md aturan 13)
const UNAUTHORIZED_ACCOUNT_MESSAGE =
  "Akun ini belum terdaftar sebagai pengelola resmi Shafina Craft. Hubungi pemilik studio untuk penambahan akses.";

// Langkah 1: Komponen halaman login pengelola toko dengan karakter Studio Craft Artisanal
export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Langkah 2: State lokal untuk input data, visibilitas password, status loading, dan pesan status
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmittingGoogle, setIsSubmittingGoogle] = useState(false);
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);
  const [customErrorMessage, setCustomErrorMessage] = useState("");

  // Langkah 3: Evaluasi pesan error awal dari redirection ProtectedRoute jika ada
  const locationError = location.state?.reason === "unauthorized_email" ? UNAUTHORIZED_ACCOUNT_MESSAGE : "";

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
        error?.message || "Terjadi kendala saat menghubungkan ke akun Google. Silakan coba kembali."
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

      // Langkah 5.1: Validasi daftar pengelola setelah login email & kata sandi.
      // Akun di luar daftar WAJIB langsung di-sign out agar tidak tersisa sesi aktif (AGENTS.md aturan 13).
      const userEmail = data?.user?.email;
      if (!isEmailAllowed(userEmail)) {
        try {
          await signOutAdmin();
        } catch (signOutError) {
          console.error("[AdminLoginPage.handlePasswordLogin] Gagal mengakhiri sesi akun di luar daftar:", {
            errorMessage: signOutError?.message,
            errorCause: signOutError?.cause?.message,
          });
        }
        setPassword("");
        setCustomErrorMessage(UNAUTHORIZED_ACCOUNT_MESSAGE);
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
    <main className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 selection:bg-[#B84A5E] selection:text-white">
      {/* Container Kartu Studio Login Berbasis Mobile-First */}
      <div className="w-full max-w-[420px] bg-white rounded-2xl p-6 sm:p-8 border border-[#EFE6E9] shadow-[0_4px_24px_rgba(46,36,39,0.06)]">
        {/* Tautan Kembali ke Beranda */}
        <div className="mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-11 text-sm font-medium text-[#4F4347] hover:text-[#2E2427] transition-colors duration-150 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#5E5256] transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Header Bersih dengan Studio Mark */}
        <div className="mb-6 text-center">
          {/* Monogram Studio Mark Shafina Craft */}
          {/* <div className="mx-auto mb-3.5 w-11 h-11 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E]">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            > */}
          {/* Motif Simpul Benang Kriya Artisanal */}
          {/* <circle cx="12" cy="12" r="3" />
              <path d="M12 2a5 5 0 0 1 5 5c0 3-5 7-5 7s-5-4-5-7a5 5 0 0 1 5-5z" />
              <path d="M12 22a5 5 0 0 1-5-5c0-3 5-7 5-7s5 4 5 7a5 5 0 0 1-5 5z" />
            </svg>
          </div> */}

          <h1 className="text-xl sm:text-2xl font-semibold text-[#2E2427] tracking-tight mb-1.5">
            Portal Pengelola Studio
          </h1>
          <p className="text-sm text-[#5E5256] leading-relaxed">
            Masuk untuk mengelola katalog kriya, pesanan pembeli, dan pengaturan usaha Shafina Craft Padang.
          </p>
        </div>

        {/* Banner Pesan Peringatan / Error */}
        {activeErrorMessage && (
          <div role="alert" className="mb-5 p-3.5 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
            <div className="leading-relaxed">{activeErrorMessage}</div>
          </div>
        )}

        {/* Tombol Utama: Masuk dengan Google */}
        <div className="space-y-4">
          {/* Form Login Konvensional (Email & Password Fallback) */}
          <form onSubmit={handlePasswordLogin} className="space-y-3.5">
            {/* Input Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-semibold text-[#2E2427] mb-1.5"
              >
                Email Pengelola
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5E5256]">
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
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors duration-150 disabled:opacity-60"
                />
              </div>
            </div>

            {/* Input Kata Sandi */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-[#2E2427] mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5E5256]">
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
                  className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#E0D4D8] text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A5E]/40 focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15 transition-colors duration-150 disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#5E5256] hover:text-[#2E2427] transition-colors duration-150"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Tombol Submit Form */}
            <button
              type="submit"
              disabled={isSubmittingGoogle || isSubmittingPassword}
              className="w-full h-11 px-4 rounded-xl bg-[#B84A5E] text-white text-sm font-medium hover:bg-[#A33D50] active:scale-[0.99] transition-colors duration-150 flex items-center justify-center gap-2 shadow-xs disabled:opacity-60 disabled:cursor-not-allowed pt-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            >
              {isSubmittingPassword ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Memverifikasi Akun...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 text-white" />
                  <span>Masuk ke Studio</span>
                </>
              )}
            </button>
          </form>

          {/* Divider Pemisah Tenang */}
          <div className="flex items-center my-5">
            <div className="flex-grow border-t border-[#EFE6E9]" />
            <span className="px-3 text-sm text-[#5E5256] font-normal">
              atau
            </span>
            <div className="flex-grow border-t border-[#EFE6E9]" />
          </div>


          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isSubmittingGoogle || isSubmittingPassword}
            className="w-full h-11 px-4 rounded-xl bg-white border border-[#E0D4D8] text-[#2E2427] text-sm font-medium hover:bg-[#FAF6F7] hover:border-[#D6C5CB] active:scale-[0.99] transition-colors duration-150 flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed motion-reduce:transition-none motion-reduce:transform-none"
          >
            {isSubmittingGoogle ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#B84A5E]" />
            ) : (
              <FaGoogle className="w-4 h-4 text-[#EA4335]" />
            )}
            <span>
              {isSubmittingGoogle ? "Menghubungkan ke Google..." : "Masuk dengan Google"}
            </span>
          </button>
        </div>

        {/* Catatan Bantuan Keamanan */}
        <p className="text-xs md:text-sm text-[#5E5256] text-center mt-6 leading-relaxed">
          Akses terbatas khusus pengelola resmi Shafina Craft.
        </p>
        {/* Jalur bantuan bila lupa kata sandi (tanpa istilah teknis) */}
        <p className="text-xs md:text-sm text-[#5E5256] text-center mt-2 leading-relaxed">
          Lupa kata sandi? Masuk dengan akun Google yang terdaftar, atau minta pengembang mengatur ulang kata sandi Anda.
        </p>
      </div>
    </main>
  );
}
