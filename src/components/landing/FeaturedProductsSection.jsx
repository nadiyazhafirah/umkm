import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "./ProductCard";

// Langkah 1: Komponen seksi koleksi pilihan berharga di halaman Beranda (FeaturedProductsSection)
export default function FeaturedProductsSection({
  products = [],
  isLoading = false,
  catalogMode = "hybrid",
  onOrder,
  onAddToCart,
  onInquiry,
  settings = null,
}) {
  // Langkah 1.1: Ambil produk terfavorit (is_featured === true), jika kurang ambil 4-6 produk teratas
  const featuredList = products.filter((p) => p.is_featured);
  const displayProducts = (featuredList.length >= 3 ? featuredList : products).slice(0, 6);

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-white border-y border-[#EFE6E9]/60">
      <div className="max-w-6xl mx-auto">
        {/* Header Seksi Bersih Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              {settings?.featured_title || "Koleksi Pilihan Terfavorit"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6E6266] leading-relaxed">
              {settings?.featured_subtitle || "Jelajahi karya rajutan dan aksesoris kriya paling digemari. Tersedia pilihan siap kirim berharga pasti maupun kustomisasi warna dan nama."}
            </p>
          </div>

          <Link
            to="/katalog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B84A5E] hover:text-[#9A3849] transition-colors group shrink-0"
          >
            <span>Buka Seluruh Katalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* State Loading Sederhana Berbentuk Skeleton */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl border border-[#EFE6E9] p-4 h-72 animate-pulse flex flex-col justify-between"
              >
                <div className="w-full aspect-square bg-[#F5EDF0] rounded-xl mb-3" />
                <div className="h-4 bg-[#F5EDF0] rounded-md w-3/4 mb-2" />
                <div className="h-3 bg-[#F5EDF0] rounded-md w-1/2" />
              </div>
            ))}
          </div>
        ) : displayProducts.length > 0 ? (
          /* Grid Produk Unggulan Responsif */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                catalogMode={catalogMode}
                onOrder={onOrder}
                onAddToCart={onAddToCart}
                onInquiry={onInquiry}
              />
            ))}
          </div>
        ) : (
          /* State Kosong */
          <div className="text-center py-12 bg-white rounded-2xl border border-[#EFE6E9] p-6">
            <Sparkles className="w-8 h-8 text-[#B84A5E] mx-auto mb-2 opacity-70" />
            <p className="text-sm font-semibold text-[#2E2427]">Koleksi produk segera hadir</p>
            <p className="text-xs text-[#6E6266] mt-1">
              Admin sedang menyiapkan foto produk kriya terbaru untuk etalase studio.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
