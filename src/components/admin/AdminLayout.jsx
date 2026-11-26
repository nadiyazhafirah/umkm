import { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, Link, useLocation } from "react-router-dom";
import { Package, FolderTree, MessageSquareQuote, HelpCircle, Settings, LogOut, ExternalLink, Images, Menu } from "lucide-react";
import { getCurrentSession, signOutAdmin } from "../../lib/supabase/auth";
import { countPendingTestimonials } from "../../lib/supabase/testimonials";
import { AdminToastProvider } from "../../context/AdminToastContext";
import AdminMoreSheet from "./AdminMoreSheet";

// Langkah 1: Daftar menu navigasi portal admin.
// isPrimaryMobile = true -> tampil di navigasi bawah ponsel (menu harian).
// Sisanya masuk lembar "Lainnya" di ponsel. Tablet & desktop tetap menampilkan semua menu.
const ADMIN_NAV_ITEMS = [
  { path: "/admin/products", label: "Katalog Produk", shortLabel: "Produk", icon: Package, isPrimaryMobile: true },
  {
    path: "/admin/categories",
    label: "Kategori Produk",
    shortLabel: "Kategori",
    icon: FolderTree,
    description: "Kategori, jenis produk & lama PO",
  },
  { path: "/admin/gallery", label: "Galeri Pesanan", shortLabel: "Galeri", icon: Images, isPrimaryMobile: true },
  {
    path: "/admin/testimonials",
    label: "Ulasan Pelanggan",
    shortLabel: "Ulasan",
    icon: MessageSquareQuote,
    showPendingBadge: true,
    isPrimaryMobile: true,
  },
  { path: "/admin/faqs", label: "Tanya Jawab FAQ", shortLabel: "FAQ", icon: HelpCircle, description: "Pertanyaan di Beranda & Ketentuan" },
  {
    path: "/admin/settings",
    label: "Pengaturan Usaha",
    shortLabel: "Pengaturan",
    icon: Settings,
    description: "Beranda, kontak, rekening & aturan PO",
  },
];
const PRIMARY_MOBILE_ITEMS = ADMIN_NAV_ITEMS.filter((item) => item.isPrimaryMobile);
const MORE_MOBILE_ITEMS = ADMIN_NAV_ITEMS.filter((item) => !item.isPrimaryMobile);

// Lencana jumlah ulasan baru yang menunggu disetujui
function PendingBadge({ count }) {
  if (!count) return null;
  return (
    <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#B84A5E] text-white text-[11px] font-bold leading-5 text-center tabular-nums">
      {count > 99 ? "99+" : count}
      <span className="sr-only"> ulasan menunggu persetujuan</span>
    </span>
  );
}

/**
 * Langkah 2: Kerangka dashboard admin (Mobile-First)
 * - Ponsel (< 768px): header ringkas (brand + nama halaman) + navigasi bawah 4 tab
 *   (Produk, Galeri, Ulasan, Lainnya). "Lainnya" membuka lembar bawah berisi menu yang jarang dipakai.
 * - Tablet (768-1023px): strip tab horizontal DI ATAS konten (ditumpuk, tidak berbagi lebar)
 * - Desktop (>= 1024px): sidebar kiri + konten kanan
 */
export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminEmail, setAdminEmail] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const [pendingReviewCount, setPendingReviewCount] = useState(0);
  const [isMoreSheetOpen, setIsMoreSheetOpen] = useState(false);

  // Halaman aktif: dipakai untuk judul header ponsel & status aktif tab "Lainnya"
  const activeNavItem = ADMIN_NAV_ITEMS.find((item) => location.pathname.startsWith(item.path));
  const isMoreSectionActive = MORE_MOBILE_ITEMS.some((item) => location.pathname.startsWith(item.path));

  // Langkah 3: Ambil email pengelola dari sesi aktif
  useEffect(() => {
    getCurrentSession().then((session) => {
      if (session?.user?.email) setAdminEmail(session.user.email);
    });
  }, []);

  // Langkah 3.1: Hitung ulasan menunggu moderasi setiap kali pindah halaman (agar badge selalu terbaru)
  useEffect(() => {
    let ignore = false;
    countPendingTestimonials().then((count) => {
      if (!ignore) setPendingReviewCount(count);
    });
    return () => {
      ignore = true;
    };
  }, [location.pathname]);

  // Langkah 4: Keluar dari sesi dashboard admin (dengan pesan bila gagal)
  async function handleSignOut() {
    try {
      setSignOutError("");
      setIsSigningOut(true);
      await signOutAdmin();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("[AdminLayout.handleSignOut] Kendala saat mengakhiri sesi:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
      });
      setSignOutError("Belum berhasil keluar. Periksa koneksi, lalu coba lagi.");
      setIsSigningOut(false);
    }
  }

  return (
    <AdminToastProvider>
      <div className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col">
        {/* Header atas */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EFE6E9]">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-serif-heading text-lg font-bold text-[#2E2427] leading-tight">Shafina Craft</p>
              {/* Ponsel: nama halaman aktif. Tablet/desktop: email pengelola */}
              <p className="md:hidden text-sm font-medium text-[#5E5256] truncate">{activeNavItem?.label || "Portal pengelola"}</p>
              <p className="hidden md:block text-xs text-[#5E5256] truncate max-w-xs">{adminEmail || "Portal pengelola"}</p>
            </div>

            {/* Di ponsel, Etalase & Keluar pindah ke lembar "Lainnya" agar header lega */}
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lihat etalase toko di tab baru"
                className="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-2 sm:px-3 rounded-xl text-sm font-medium text-[#4F4347] hover:text-[#2E2427] hover:bg-[#FAF6F7]"
              >
                <span className="hidden sm:inline">Lihat Etalase</span>
                <ExternalLink className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                aria-label="Keluar dari dashboard"
                className="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-2 sm:px-3 rounded-xl text-sm font-medium text-[#9A3849] bg-[#FAF6F7] hover:bg-[#F3E8EB] border border-[#F3D9DE] disabled:opacity-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{isSigningOut ? "Keluar..." : "Keluar"}</span>
              </button>
            </div>
          </div>
          {signOutError && (
            <p role="alert" className="hidden md:block px-4 pb-2 text-sm text-[#8F2939] text-right">
              {signOutError}
            </p>
          )}
        </header>

        {/* Badan: kolom di ponsel/tablet, baris (sidebar + konten) di desktop */}
        <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto">
          {/* Sidebar desktop */}
          <aside className="hidden lg:flex flex-col w-64 shrink-0 p-6 border-r border-[#EFE6E9] sticky top-[61px] self-start h-[calc(100vh-61px)] overflow-y-auto">
            <nav aria-label="Menu pengelola" className="space-y-1">
              {ADMIN_NAV_ITEMS.map((item) => {
                const IconComponent = item.icon;
                const isActive = location.pathname.startsWith(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 min-h-11 px-3.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                      isActive ? "bg-[#FBF0F2] text-[#9A3849]" : "text-[#4F4347] hover:text-[#2E2427] hover:bg-white"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" aria-hidden="true" />
                    <span className="flex-1">{item.label}</span>
                    {item.showPendingBadge && <PendingBadge count={pendingReviewCount} />}
                  </NavLink>
                );
              })}
            </nav>
          </aside>

          {/* Strip tab tablet: ditumpuk di atas konten */}
          <nav
            aria-label="Menu pengelola"
            className="hidden md:flex lg:hidden w-full border-b border-[#EFE6E9] bg-white px-6 py-2 gap-1 overflow-x-auto"
          >
            {ADMIN_NAV_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 min-h-11 px-3.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive ? "bg-[#FBF0F2] text-[#9A3849]" : "text-[#4F4347] hover:text-[#2E2427] hover:bg-[#FAF6F7]"
                  }`}
                >
                  <IconComponent className="w-4 h-4" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.showPendingBadge && <PendingBadge count={pendingReviewCount} />}
                </NavLink>
              );
            })}
          </nav>

          {/* Konten halaman */}
          <main className="flex-1 w-full min-w-0 p-4 sm:p-6 lg:p-8 pb-28 md:pb-8">
            <Outlet />
          </main>
        </div>

        {/* Navigasi bawah khusus ponsel: 3 menu harian + "Lainnya" */}
        <nav
          aria-label="Menu pengelola"
          className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EFE6E9] px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] flex items-stretch"
        >
          {PRIMARY_MOBILE_ITEMS.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`relative flex-1 flex flex-col items-center justify-center min-h-14 rounded-xl transition-colors duration-150 motion-reduce:transition-none ${
                  isActive ? "text-[#9A3849] font-semibold" : "text-[#5E5256] hover:text-[#2E2427]"
                }`}
              >
                <span className={`relative px-4 py-1 rounded-full ${isActive ? "bg-[#FBF0F2]" : ""}`}>
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                  {item.showPendingBadge && pendingReviewCount > 0 && (
                    <span className="absolute -top-1.5 -right-1">
                      <PendingBadge count={pendingReviewCount} />
                    </span>
                  )}
                </span>
                <span className="text-xs mt-0.5">{item.shortLabel}</span>
              </NavLink>
            );
          })}

          {/* Tab "Lainnya": aktif bila halaman saat ini ada di dalam lembar */}
          <button
            type="button"
            onClick={() => setIsMoreSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={isMoreSheetOpen}
            className={`flex-1 flex flex-col items-center justify-center min-h-14 rounded-xl transition-colors duration-150 motion-reduce:transition-none cursor-pointer ${
              isMoreSectionActive ? "text-[#9A3849] font-semibold" : "text-[#5E5256] hover:text-[#2E2427]"
            }`}
          >
            <span className={`px-4 py-1 rounded-full ${isMoreSectionActive ? "bg-[#FBF0F2]" : ""}`}>
              <Menu className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="text-xs mt-0.5">Lainnya</span>
          </button>
        </nav>

        <AdminMoreSheet
          isOpen={isMoreSheetOpen}
          onClose={() => setIsMoreSheetOpen(false)}
          items={MORE_MOBILE_ITEMS}
          activePath={location.pathname}
          adminEmail={adminEmail}
          onSignOut={handleSignOut}
          isSigningOut={isSigningOut}
          signOutError={signOutError}
        />
      </div>
    </AdminToastProvider>
  );
}
