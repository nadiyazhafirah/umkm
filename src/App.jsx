import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import HomePage from "./pages/public/HomePage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminLayout from "./components/admin/AdminLayout";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminTestimonialsPage from "./pages/admin/AdminTestimonialsPage";
import AdminFaqsPage from "./pages/admin/AdminFaqsPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import ProtectedRoute from "./components/admin/ProtectedRoute";

// Langkah 1: Komponen utama App dengan CartProvider dan Routing Deklaratif
export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Rute Publik: Beranda Shafina Craft Padang */}
          <Route path="/" element={<HomePage />} />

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
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
            <Route path="faqs" element={<AdminFaqsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* Rute Pengalihan Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
