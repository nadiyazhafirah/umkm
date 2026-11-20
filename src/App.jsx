import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { ShoppingBag, Heart, Shield } from "lucide-react";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboardPlaceholder from "./pages/admin/AdminDashboardPlaceholder";
import ProtectedRoute from "./components/admin/ProtectedRoute";

// Langkah 1: Komponen landing placeholder sementara sebelum Fase 3 dibangun
function PublicHomePlaceholder() {
  return (
    <main className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col items-center justify-center p-4 selection:bg-[#E89BA7] selection:text-white">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#F0E2E7] text-center">
        {/* Header Bersih Tanpa Badge Dekoratif */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2E2427] leading-tight mb-3">
          Shafina Craft Padang
        </h1>

        <p className="text-sm font-semibold text-[#E89BA7] mb-2">
          Kriya &amp; Rajutan Handmade
        </p>

        {/* Deskripsi Singkat */}
        <p className="text-sm sm:text-base text-[#75676B] leading-relaxed mb-6">
          Backend Supabase dan Autentikasi Pengelola (Google OAuth &amp; Email/Password Whitelist) telah aktif.
        </p>

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#E89BA7] text-white text-sm font-semibold hover:bg-[#D47A88] transition-colors shadow-sm">
            <ShoppingBag className="w-4 h-4" />
            <span>Katalog Produk</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F3E8F5] text-[#C8A2C8] text-sm font-semibold hover:bg-[#E8D8EB] transition-colors">
            <Heart className="w-4 h-4" />
            <span>Tentang Usaha</span>
          </button>
        </div>

        {/* Tautan Khusus Pengujian Login Admin */}
        <div className="pt-4 border-t border-[#F0E2E7]">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#75676B] hover:text-[#E89BA7] transition-colors"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Masuk Portal Pengelola (/admin/login)</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

// Langkah 2: Komponen utama App dengan routing deklaratif React Router DOM
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rute Publik */}
        <Route path="/" element={<PublicHomePlaceholder />} />

        {/* Rute Login Admin */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Rute Terproteksi Dashboard Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboardPlaceholder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute>
              <AdminDashboardPlaceholder />
            </ProtectedRoute>
          }
        />

        {/* Fallback ke Beranda */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
