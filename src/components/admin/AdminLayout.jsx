import { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, Link, useLocation } from "react-router-dom";
import {
  Package,
  FolderTree,
  MessageSquareQuote,
  HelpCircle,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { getCurrentSession, signOutAdmin } from "../../lib/supabase/auth";

// Langkah 1: Daftar menu navigasi utama portal admin pengelola studio
const ADMIN_NAV_ITEMS = [
  { path: "/admin/products", label: "Katalog Produk", shortLabel: "Produk", icon: Package },
  { path: "/admin/categories", label: "Kategori Produk", shortLabel: "Kategori", icon: FolderTree },
  { path: "/admin/testimonials", label: "Ulasan Pelanggan", shortLabel: "Testimoni", icon: MessageSquareQuote },
  { path: "/admin/faqs", label: "Tanya Jawab FAQ", shortLabel: "FAQ", icon: HelpCircle },
  { path: "/admin/settings", label: "Pengaturan Usaha", shortLabel: "Pengaturan", icon: Settings },
];

// Langkah 2: Komponen shell layout admin dengan pendekatan Mobile-First dan estetika Unslop Studio Craft
export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminEmail, setAdminEmail] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Langkah 3: Ambil informasi email pengelola dari sesi login aktif
  useEffect(() => {
    async function loadAdminSession() {
      const session = await getCurrentSession();
      if (session?.user?.email) {
        setAdminEmail(session.user.email);
      }
    }
    loadAdminSession();
  }, []);

  // Langkah 4: Handler keluar dari sesi dashboard admin
  async function handleSignOut() {
    try {
      setIsSigningOut(true);
      await signOutAdmin();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("[AdminLayout] Kendala saat mengakhiri sesi:", error);
      setIsSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col selection:bg-[#B84A5E] selection:text-white">
      {/* =========================================================================
          HEADER ATAS (Sticky di Ponsel, Tablet, dan Desktop)
          ========================================================================= */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EFE6E9]">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Monogram Simpul Benang Kriya Artisanal */}
            <div className="w-9 h-9 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E] shrink-0">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2a5 5 0 0 1 5 5c0 3-5 7-5 7s-5-4-5-7a5 5 0 0 1 5-5z" />
                <path d="M12 22a5 5 0 0 1-5-5c0-3 5-7 5-7s5 4 5 7a5 5 0 0 1-5 5z" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#2E2427] leading-tight">
                  Shafina Craft
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FBF0F2] text-[#B84A5E] text-[10px] font-medium border border-[#F3D9DE]">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Pengelola</span>
                </span>
              </div>
              <p className="text-[11px] text-[#8C8084] truncate max-w-[180px] sm:max-w-xs">
                {adminEmail || "Portal Studio"}
              </p>
            </div>
          </div>

          {/* Kontrol Kanan Header */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors duration-150 border border-transparent hover:border-[#E0D4D8]"
              title="Buka halaman etalase publik di tab baru"
            >
              <span className="hidden sm:inline">Lihat Etalase Toko</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8C8084]" />
            </Link>

            <button
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6F7] hover:bg-[#F3E8EB] text-[#B84A5E] text-xs font-medium border border-[#F3D9DE] transition-colors duration-150 disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isSigningOut ? "Keluar..." : "Keluar Sesi"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================================
          BODY UTAMA: SIDEBAR DESKTOP + AREA KONTEN OUTLET
          ========================================================================= */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Sidebar Navigasi Desktop (Tampil pada >= 1024px, Sticky & Tidak Ikut Ter-scroll) */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 p-6 border-r border-[#EFE6E9] bg-white/50 space-y-6 sticky top-[65px] self-start h-[calc(100vh-65px)] overflow-y-auto">
          <div>
            <p className="text-[11px] font-medium text-[#8C8084] uppercase tracking-wider mb-2 px-3">
              Manajemen Usaha
            </p>
            <nav className="space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => {
                const IconComponent = item.icon;
                const isActive = location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${isActive
                        ? "bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]"
                        : "text-[#6E6266] hover:text-[#2E2427] hover:bg-white"
                      }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? "text-[#B84A5E]" : "text-[#8C8084]"}`} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Catatan Bantuan Pengelola di Sidebar Desktop */}
          <div className="mt-auto p-4 rounded-xl bg-white border border-[#EFE6E9] text-xs text-[#6E6266] space-y-2">
            <p className="font-semibold text-[#2E2427]">Studio Shafina Craft</p>
            <p className="text-[11px] text-[#8C8084] leading-relaxed">
              Kriya dan rajutan handmade khas Padang. Foto terkompresi otomatis ke WebP.
            </p>
          </div>
        </aside>

        {/* Tab Navigasi Tablet (Tampil pada 768px - 1023px) */}
        <div className="hidden md:flex lg:hidden w-full border-b border-[#EFE6E9] bg-white px-6 py-2.5 gap-2 overflow-x-auto">
          {ADMIN_NAV_ITEMS.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 ${isActive
                    ? "bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]"
                    : "text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7]"
                  }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Area Konten Utama Halaman (Outlet) */}
        <main className="flex-1 w-full min-w-0 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* =========================================================================
          BOTTOM NAVIGATION BAR KHUSUS MOBILE (< 768px)
          Thumb-friendly navigation ergonomis untuk pemilik usaha
          ========================================================================= */}
      <nav
        aria-label="Navigasi Menu Pengelola"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EFE6E9] px-2 py-1.5 flex items-center justify-around shadow-sm"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isActive = location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl min-w-[64px] min-h-[48px] transition-colors duration-150 ${isActive
                  ? "text-[#B84A5E] font-semibold"
                  : "text-[#8C8084] hover:text-[#2E2427]"
                }`}
            >
              <div
                className={`p-1 rounded-lg transition-colors ${isActive ? "bg-[#FBF0F2]" : "bg-transparent"
                  }`}
              >
                <IconComponent className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.shortLabel}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
