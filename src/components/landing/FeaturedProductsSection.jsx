import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw, PackageOpen } from "lucide-react";
import ProductCard from "./ProductCard";

// Langkah 1: Komponen seksi koleksi pilihan berharga di halaman Beranda (FeaturedProductsSection)
export default function FeaturedProductsSection({
  products = [],
  isLoading = false,
  hasError = false,
  onRetry,
  catalogMode = "hybrid",
  onOrder,
  onAddToCart,
  onInquiry,
  settings = null,
}) {
  // Langkah 1.1: Urutan etalase Beranda (prinsip "Jelas sebelum chat"):
  // 1) Terfavorit berharga tampil, 2) produk lain berharga tampil, 3) Terfavorit tanpa harga, 4) sisanya.
  // Badge "Terfavorit" hanya muncul pada produk yang benar-benar ditandai admin.
  const hasVisiblePrice = (product) =>
    catalogMode !== "gallery" && !product.hide_price && Number(product.price) > 0;
  const rankProduct = (product) =>
    (hasVisiblePrice(product) ? 0 : 2) + (product.is_featured ? 0 : 1);
  const displayProducts = [...products]
    .map((product, index) => ({ product, index }))
    .sort((a, b) => rankProduct(a.product) - rankProduct(b.product) || a.index - b.index)
    .slice(0, 4)
    .map(({ product }) => product);

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header Seksi Bersih Tanpa Badge Dekoratif (AGENTS.md Aturan 11) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="max-w-xl">
            <h2 className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold text-[#2E2427] leading-snug tracking-tight text-balance">
              {settings?.featured_title || "Koleksi Pilihan Terfavorit"}
            </h2>
            <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed">
              {settings?.featured_subtitle ||
                "Karya yang paling sering dipesan. Harga, status stok, dan estimasi PO langsung terlihat di setiap kartu."}
            </p>
          </div>

          <Link
            to="/katalog"
            className="group inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-[#B84A5E] hover:text-[#9A3849] transition-colors shrink-0"
          >
            <span>Lihat seluruh katalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {isLoading ? (
          /* Langkah 1.2: Skeleton saat data dimuat */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6" aria-hidden="true">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-2xl border border-[#EFE6E9] p-3 animate-pulse">
                <div className="w-full aspect-square bg-[#F5EDF0] rounded-xl mb-3" />
                <div className="h-4 bg-[#F5EDF0] rounded-md w-3/4 mb-2" />
                <div className="h-3 bg-[#F5EDF0] rounded-md w-1/2" />
              </div>
            ))}
          </div>
        ) : hasError ? (
          /* Langkah 1.3: Kondisi gagal dimuat dibedakan dari kondisi kosong, lengkap dengan tombol coba lagi */
          <div role="alert" className="text-center py-10 px-6 rounded-2xl border border-[#F3D9DE] bg-[#FFF9F5]">
            <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">
              Maaf, koleksi belum berhasil dimuat.
            </p>
            <p className="text-xs md:text-sm text-[#5E5256] mt-1">
              Periksa koneksi internet Anda, lalu coba lagi.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-2 px-5 min-h-11 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Coba Lagi</span>
            </button>
          </div>
        ) : displayProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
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
          /* Langkah 1.4: Kondisi kosong sungguhan */
          <div className="text-center py-10 px-6 rounded-2xl border border-[#EFE6E9] bg-[#FFF9F5]">
            <PackageOpen className="w-7 h-7 text-[#B84A5E] mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#2E2427]">Koleksi baru sedang disiapkan</p>
            <p className="text-xs md:text-sm text-[#5E5256] mt-1">
              Sementara itu, Anda tetap bisa memesan desain custom lewat WhatsApp.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
