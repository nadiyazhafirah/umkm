import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { CartProvider } from "./context/CartContext";
import ScrollToTop from "./components/common/ScrollToTop";
import HomePage from "./pages/public/HomePage";
import CatalogPage from "./pages/public/CatalogPage";
import GalleryPage from "./pages/public/GalleryPage";
import TermsPage from "./pages/public/TermsPage";
import AboutPage from "./pages/public/AboutPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminLayout from "./components/admin/AdminLayout";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminTestimonialsPage from "./pages/admin/AdminTestimonialsPage";
import AdminFaqsPage from "./pages/admin/AdminFaqsPage";
import AdminGalleryPage from "./pages/admin/AdminGalleryPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import ProtectedRoute from "./components/admin/ProtectedRoute";

// Langkah 1: Komponen utama App dengan CartProvider, ScrollToTop, dan Routing Deklaratif
export default function App() {
  return (
    // Langkah 1.1: MotionConfig reducedMotion="user" membuat seluruh animasi motion/react
    // otomatis menghormati pengaturan "kurangi gerak" di perangkat pengguna
    <MotionConfig reducedMotion="user">
    <CartProvider>
      <BrowserRouter>
        {/* Reset posisi scroll ke atas saat rute berpindah atau handle hash anchor */}
        <ScrollToTop />
        <Routes>
          {/* Rute Publik: Beranda, Katalog, Galeri, Ketentuan, dan Tentang Studio Shafina Craft */}
          <Route path="/" element={<HomePage />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/ketentuan" element={<TermsPage />} />
          <Route path="/tentang" element={<AboutPage />} />
          {/* Redirect aman rute lama /lokasi ke /tentang */}
          <Route path="/lokasi" element={<Navigate to="/tentang" replace />} />

          {/* Rute Akses Login Admin (Privat, Tidak Ditautkan di Navbar Publik Sesuai Aturan AGENTS.md) */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Rute Terproteksi Portal Admin Pengelola Studio */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/products" replace />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="gallery" element={<AdminGalleryPage />} />
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
            <Route path="faqs" element={<AdminFaqsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* Rute Pengalihan Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
    </MotionConfig>
  );
}
