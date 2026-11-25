import { ShoppingBag, Star, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { formatRupiah } from "../../lib/utils/whatsapp";

/**
 * Kartu Produk Kriya Shafina Craft (Model Katalog Hybrid Adaptif)
 * - Harga tampil: tombol "Pesan" membuka rincian pesanan + tombol keranjang 44px.
 * - Harga disembunyikan: tombol "Tanya Harga" langsung ke WhatsApp.
 * Mobile-first: kartu dirancang untuk grid 2 kolom di layar 360-414px tanpa elemen terpotong.
 */
export default function ProductCard({ product, catalogMode = "hybrid", onOrder, onAddToCart, onInquiry }) {
  if (!product) return null;

  // Langkah 1: Tentukan mode harga (galeri / sembunyikan harga / harga 0 = konsultasi)
  const isPriceHidden = catalogMode === "gallery" || Boolean(product.hide_price) || Number(product.price) === 0;
  const isReady = product.status === "ready";

  // Langkah 2: Durasi PO sudah diselesaikan halaman induk (productMeta.js); tanpa data, tidak mengarang angka
  const poDays = Number(product.po_duration_days) > 0 ? Number(product.po_duration_days) : null;
  const categoryName = product.category_name || "";

  return (
    <article className="group bg-white rounded-2xl border border-[#EFE6E9] overflow-hidden flex flex-col h-full transition-shadow duration-300 hover:shadow-[0_12px_28px_-18px_rgba(46,36,39,0.45)]">
      {/* Foto & badge */}
      <div className="relative aspect-square w-full bg-[#F5EDF0] overflow-hidden">
        {product.image_url ? (
          <LazyLoadImage
            src={product.image_url}
            alt={product.name}
            wrapperClassName="!block w-full h-full"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#8A7C80] p-4 text-center">
            <Sparkles className="w-7 h-7 mb-1 stroke-1" aria-hidden="true" />
            <span className="text-xs">Foto segera hadir</span>
          </div>
        )}

        {/* Badge status (kiri atas). Terfavorit di kanan atas: ikon saja di ponsel agar tidak bertabrakan */}
        <span
          className={`absolute top-2 left-2 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] md:text-xs font-semibold border ${
            isReady ? "bg-[#E8F5E9] text-[#256B29] border-[#C8E6C9]" : "bg-[#F3E8F5] text-[#6A3F6A] border-[#E6D4E9]"
          }`}
        >
          {isReady ? "Ready" : poDays ? `PO ~${poDays} hari` : "Pre-Order"}
        </span>
        {product.is_featured && (
          <span className="absolute top-2 right-2 inline-flex items-center gap-1 h-6 min-w-6 justify-center px-1.5 md:px-2 rounded-full text-[11px] md:text-xs font-semibold bg-white/95 text-[#9A3849] border border-[#F3D9DE]">
            <Star className="w-3 h-3 fill-[#B84A5E] text-[#B84A5E]" aria-hidden="true" />
            <span className="sr-only md:not-sr-only">Terfavorit</span>
          </span>
        )}
      </div>

      {/* Info produk */}
      <div className="flex-1 flex flex-col p-3 md:p-4">
        {categoryName && <span className="text-[11px] md:text-xs font-medium text-[#5E5256] mb-0.5">{categoryName}</span>}
        <h3 className="font-serif-heading text-sm sm:text-base lg:text-lg font-semibold text-[#2E2427] leading-snug line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="hidden md:block text-sm text-[#5E5256] line-clamp-2 mt-1 leading-relaxed">{product.description}</p>
        )}

        {/* Harga & aksi */}
        <div className="mt-auto pt-3">
          {isPriceHidden ? (
            <>
              <p className="text-xs md:text-sm font-medium text-[#9A3849] mb-2">Harga sesuai konsultasi</p>
              <button
                type="button"
                onClick={() => onInquiry?.(product)}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-11 px-3 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer"
              >
                <FaWhatsapp className="w-4 h-4 shrink-0" />
                <span>Tanya Harga</span>
              </button>
            </>
          ) : (
            <>
              <p className="mb-2 leading-tight">
                {product.is_starting_price && (
                  <span className="block text-[11px] md:text-xs text-[#5E5256] font-medium">Mulai dari</span>
                )}
                <span className="text-sm sm:text-base font-bold text-[#9A3849] tabular-nums">{formatRupiah(product.price)}</span>
              </p>
              <div className="flex gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => onOrder?.(product)}
                  className="flex-1 min-w-0 inline-flex items-center justify-center min-h-11 px-2 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer"
                >
                  <span className="truncate">Pesan</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart?.(product)}
                  aria-label={`Tambah ${product.name} ke keranjang`}
                  className="shrink-0 w-11 h-11 inline-flex items-center justify-center rounded-xl text-[#9A3849] bg-[#FBF0F2] hover:bg-[#F3D9DE] border border-[#F3D9DE] active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
