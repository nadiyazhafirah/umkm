import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogOut, Package, MessageSquareQuote, HelpCircle, Settings, CheckCircle2, Home, ShieldCheck } from "lucide-react";
import { getCurrentSession, signOutAdmin } from "../../lib/supabase/auth";

// Langkah 1: Komponen placeholder dashboard sementara sebelum implementasi lengkap komponen halaman admin di Fase 4
export default function AdminDashboardPlaceholder() {
  const navigate = useNavigate();
  const [adminEmail, setAdminEmail] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    async function fetchSession() {
      const session = await getCurrentSession();
      if (session?.user?.email) {
        setAdminEmail(session.user.email);
      }
    }
    fetchSession();
  }, []);

  async function handleSignOut() {
    try {
      setIsSigningOut(true);
      await signOutAdmin();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("[AdminDashboardPlaceholder] Kendala saat sign out:", error);
      setIsSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col">
      {/* Top Navbar Dashboard */}
      <header className="bg-white border-b border-[#F0E2E7] px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#FCEBEF] text-[#E89BA7] flex items-center justify-center font-bold text-sm">
            SC
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-[#2E2427] leading-tight">
              Shafina Craft
            </h1>
            <p className="text-[11px] sm:text-xs font-semibold text-[#E89BA7]">
              Dashboard Pengelola
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#75676B] hover:text-[#2E2427] hover:bg-[#FFF9F5] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Lihat Toko Publik</span>
          </Link>

          <button
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#FFF3EB] hover:bg-[#FFE3D4] text-[#E89BA7] text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            <span>{isSigningOut ? "Keluar..." : "Keluar Sesi"}</span>
          </button>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6">
        {/* Banner Selamat Datang */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F0E2E7] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Autentikasi Berhasil Terverifikasi</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#2E2427] leading-tight mb-1">
                Selamat Datang di Portal Pengelola
              </h2>
              <p className="text-sm text-[#75676B]">
                Anda terhubung sebagai: <strong className="text-[#2E2427] font-semibold">{adminEmail || "Pengelola"}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#75676B] bg-[#FFF9F5] p-3 rounded-2xl border border-[#F0E2E7]">
              <CheckCircle2 className="w-4 h-4 text-[#68B984] shrink-0" />
              <span>Status Whitelist: Aktif</span>
            </div>
          </div>
        </section>

        {/* Modul Navigasi Portal Admin */}
        <section className="space-y-4">
          <h3 className="text-base sm:text-lg font-bold text-[#2E2427]">
            Menu Manajemen Usaha
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card Produk */}
            <div className="bg-white rounded-2xl p-5 border border-[#F0E2E7] shadow-xs flex flex-col justify-between hover:border-[#E89BA7] transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#FCEBEF] text-[#E89BA7] flex items-center justify-center">
                  <Package className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#2E2427]">Katalog Produk</h4>
                <p className="text-xs text-[#75676B] leading-relaxed">
                  Kelola foto, nama produk, kategori, harga dinamis, status Ready Stock atau Pre-Order.
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#E89BA7]">
                Siap diimplementasi (Fase 4.5)
              </span>
            </div>

            {/* Card Testimoni */}
            <div className="bg-white rounded-2xl p-5 border border-[#F0E2E7] shadow-xs flex flex-col justify-between hover:border-[#C8A2C8] transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F3E8F5] text-[#C8A2C8] flex items-center justify-center">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#2E2427]">Ulasan Pelanggan</h4>
                <p className="text-xs text-[#75676B] leading-relaxed">
                  Tambah dan kelola ulasan pembeli serta atur tampilan carousel testimoni publik.
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#C8A2C8]">
                Siap diimplementasi (Fase 4.6)
              </span>
            </div>

            {/* Card FAQ */}
            <div className="bg-white rounded-2xl p-5 border border-[#F0E2E7] shadow-xs flex flex-col justify-between hover:border-[#E89BA7] transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#FCEBEF] text-[#E89BA7] flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#2E2427]">Tanya Jawab FAQ</h4>
                <p className="text-xs text-[#75676B] leading-relaxed">
                  Kelola daftar pertanyaan umum, jawaban edukatif, dan nomor urut tampil.
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#E89BA7]">
                Siap diimplementasi (Fase 4.7)
              </span>
            </div>

            {/* Card Pengaturan Usaha */}
            <div className="bg-white rounded-2xl p-5 border border-[#F0E2E7] shadow-xs flex flex-col justify-between hover:border-[#C8A2C8] transition-colors">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F3E8F5] text-[#C8A2C8] flex items-center justify-center">
                  <Settings className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-base text-[#2E2427]">Pengaturan Usaha</h4>
                <p className="text-xs text-[#75676B] leading-relaxed">
                  Konfigurasi nomor WhatsApp toko, alamat workshop Padang, rekening bank transfer DP.
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#C8A2C8]">
                Siap diimplementasi (Fase 4.8)
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
