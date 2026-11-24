import { Link } from "react-router-dom";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { motion } from "motion/react";

/**
 * Seksi Pratinjau Galeri Foto di Halaman Beranda (HomePage)
 * Menampilkan cuplikan 6 foto karya kriya terbaru dengan tautan ke halaman /galeri
 * Mematuhi prinsip bebas badge dekoratif (Rule 11) dan Zero Emoji (Rule 6).
 */
export default function GalleryPreviewSection({ products = [] }) {
  // Ambil maksimal 6 foto produk valid untuk kolase pratinjau
  const previewPhotos = products.filter((p) => Boolean(p.image_url)).slice(0, 6);

  if (previewPhotos.length === 0) return null;

  return (
    <section id="gallery-preview" className="py-14 sm:py-20 bg-white border-y border-[#EFE6E9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header Seksi Bersih (Tanpa Badge Dekoratif Redundan Sesuai Aturan AGENTS.md Rule 11) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              Dokumentasi Karya Studio
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed">
              Koleksi foto hasil kerajinan tangan pesanan pelanggan. Setiap jahitan dan anyaman dibuat dengan penuh dedikasi oleh pengrajin lokal Padang.
            </p>
          </div>

          <Link
            to="/galeri"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B84A5E] hover:text-[#A03C4F] self-start md:self-auto group"
          >
            <span>Buka Galeri Lengkap</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Kolase Grid 6 Foto Responsif (2 Kolom Mobile, 3 Kolom Tablet/Desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
          {previewPhotos.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="group relative aspect-square bg-[#FAF6F7] rounded-2xl sm:rounded-3xl border border-[#EFE6E9] overflow-hidden shadow-xs hover:shadow-md cursor-pointer"
            >
              <Link to="/galeri" className="block w-full h-full">
                <LazyLoadImage
                  src={item.image_url}
                  alt={item.name}
                  effect="blur"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />

                {/* Overlay Hover Elegan */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 sm:p-5 text-white">
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white/80">
                    {item.category === "crochet" ? "Rajutan" : item.category === "accessories" ? "Aksesoris" : "Souvenir"}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold truncate mt-0.5">
                    {item.name}
                  </h3>
                  <span className="text-[11px] text-[#F9D5DC] font-medium mt-1 inline-flex items-center gap-1">
                    <span>Lihat di Portofolio</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Tombol Aksi Bawah */}
        <div className="text-center pt-2">
          <Link
            to="/galeri"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FBF0F2] hover:bg-[#B84A5E] text-[#B84A5E] hover:text-white text-xs sm:text-sm font-semibold border border-[#F3D9DE] hover:border-[#B84A5E] transition-all duration-200 shadow-xs"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Jelajahi Semua Foto di Galeri Portofolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
