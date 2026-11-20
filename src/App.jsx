import { ShoppingBag, Heart } from "lucide-react";

export default function App() {
  return (
    <main className="min-h-screen bg-[#FFF9F5] text-[#2E2427] flex flex-col items-center justify-center p-4 selection:bg-[#E89BA7] selection:text-white">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#F0E2E7] text-center">
        {/* Judul Utama Bersih (Tanpa Badge Dekoratif) */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2E2427] leading-tight mb-3">
          Shafina Craft Padang
        </h1>

        <p className="text-sm font-semibold text-[#E89BA7] mb-2">
          Kriya &amp; Rajutan Handmade
        </p>

        {/* Deskripsi Singkat */}
        <p className="text-sm sm:text-base text-[#75676B] leading-relaxed mb-6">
          Selamat datang! Proyek berhasil diinisialisasi dengan React 19, JavaScript, Tailwind CSS v4, dan Supabase.
        </p>

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#E89BA7] text-white text-sm font-semibold hover:bg-[#D47A88] transition-colors shadow-sm">
            <ShoppingBag className="w-4 h-4" />
            <span>Katalog Produk</span>
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F3E8F5] text-[#C8A2C8] text-sm font-semibold hover:bg-[#E8D8EB] transition-colors">
            <Heart className="w-4 h-4" />
            <span>Tentang Usaha</span>
          </button>
        </div>
      </div>
    </main>
  );
}
