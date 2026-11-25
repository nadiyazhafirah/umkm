import { ShoppingBag, Star, Sparkles, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { motion } from "motion/react";
import { formatRupiah } from "../../lib/utils/whatsapp";

// Langkah 1: Helper label kategori berbahasa Indonesia yang bersahabat
function getCategoryLabel(category) {
  switch (category) {
    case "crochet":
      return "Kriya Rajutan";
    case "accessories":
      return "Aksesoris Cantik";
    case "souvenir":
      return "Souvenir Handmade";
    default:
      return "Kriya Studio";
  }
}

/**
 * Komponen Kartu Produk Kriya Shafina Craft
 * Mendukung Model Hybrid Adaptif (Harga Transparan vs Konsultasi Desain WhatsApp)
 */
export default function ProductCard({
  product,
  catalogMode = "hybrid",
  onOrder,
  onAddToCart,
  onInquiry,
}) {
  if (!product) return null;

  // Langkah 2: Evaluasi mode tampilan harga (Hybrid Logic)
  // Harga disembunyikan jika mode toko 'gallery', atau centang hide_price aktif, atau harga = 0
  const isPriceHidden =
    catalogMode === "gallery" ||
    Boolean(product.hide_price) ||
    Number(product.price) === 0;

  const isReady = product.status === "ready";
  const poDays = product.po_duration_days || (product.category === "crochet" ? 30 : 14);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="bg-white rounded-2xl border border-[#EFE6E9] shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full group"
    >
      {/* =========================================================================
          BAGIAN 1: FOTO PRODUK DENGAN BADGE STATUS & KURASI
          ========================================================================= */}
      <div className="relative aspect-square w-full bg-[#FAF6F7] overflow-hidden">
        {product.image_url ? (
          <LazyLoadImage
            src={product.image_url}
            alt={product.name}
            // effect="blur"
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#B3A4A9] p-4 text-center">
            <Sparkles className="w-8 h-8 mb-1 stroke-1" />
            <span className="text-[11px]">Foto Segera Hadir</span>
          </div>
        )}

        {/* Badge Status Ketersediaan (Pojok Kiri Atas) */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start">
          {isReady ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] shadow-2xs backdrop-blur-xs">
              Ready Stock
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-[#F3E8F5] text-[#7B4D7B] border border-[#E6D4E9] shadow-2xs backdrop-blur-xs">
              PO ~{poDays} Hari
            </span>
          )}
        </div>

        {/* Badge Kurasi Admin Terfavorit (Pojok Kanan Atas) */}
        {product.is_featured && (
          <div className="absolute top-2.5 right-2.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-white/95 text-[#B84A5E] border border-[#F3D9DE] shadow-2xs backdrop-blur-xs">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>Terfavorit</span>
            </span>
          </div>
        )}
      </div>

      {/* =========================================================================
          BAGIAN 2: INFORMASI PRODUK & DESKRIPSI
          ========================================================================= */}
      <div className="flex-1 flex flex-col justify-between p-3.5 sm:p-4">
        <div>
          <span className="text-[11px] font-medium text-[#8C8084] block mb-1">
            {getCategoryLabel(product.category)}
          </span>

          <h3 className="font-serif-heading text-sm sm:text-base font-bold text-[#2E2427] leading-snug line-clamp-2 group-hover:text-[#B84A5E] transition-colors">
            {product.name}
          </h3>

          {product.description && (
            <p className="text-[11px] sm:text-xs text-[#75676B] line-clamp-2 mt-1 leading-relaxed">
              {product.description}
            </p>
          )}
        </div>

        {/* =========================================================================
            BAGIAN 3: AREA HARGA & AKSI (HYBRID ADAPTIF)
            ========================================================================= */}
        <div className="mt-3.5 pt-2.5 border-t border-[#F5EDF0] flex flex-col gap-2.5">
          {isPriceHidden ? (
            /* Mode A: Harga Kustom Konsultasi (Ala Galeri Portofolio) */
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]">
                  Harga Kustom Konsultasi
                </span>
              </div>

              <button
                type="button"
                onClick={() => onInquiry?.(product)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all cursor-pointer shadow-xs min-h-[38px]"
              >
                <FaWhatsapp className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Tanya Pengrajin di WA</span>
              </button>
            </div>
          ) : (
            /* Mode B: Harga Transparan & Keranjang (Ala Toko E-Commerce) */
            <div>
              <div className="mb-2">
                {product.is_starting_price && (
                  <span className="text-[10px] text-[#8C8084] block font-medium -mb-0.5">
                    Mulai dari
                  </span>
                )}
                <span className="text-sm sm:text-base font-bold text-[#B84A5E] tabular-nums">
                  {formatRupiah(product.price)}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {/* Tombol Pesan Langsung / Custom */}
                <button
                  type="button"
                  onClick={() => onOrder?.(product)}
                  className="col-span-4 inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all cursor-pointer shadow-xs min-h-[38px]"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{isReady ? "Pesan Langsung" : "Pesan Custom PO"}</span>
                </button>

                {/* Tombol Tambah ke Keranjang */}
                <button
                  type="button"
                  onClick={() => onAddToCart?.(product)}
                  title="Tambah ke Keranjang Belanja"
                  aria-label={`Tambah ${product.name} ke keranjang belanja`}
                  className="col-span-1 inline-flex items-center justify-center p-2 rounded-xl text-[#B84A5E] bg-[#FBF0F2] hover:bg-[#F3D9DE] border border-[#F3D9DE] active:scale-[0.98] transition-all cursor-pointer min-h-[38px]"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
