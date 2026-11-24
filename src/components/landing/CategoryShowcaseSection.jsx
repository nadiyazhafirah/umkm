import { Link } from "react-router-dom";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { motion } from "motion/react";

/**
 * Seksi Showcase Kategori Pilihan di Halaman Beranda (HomePage)
 * Memberikan gambaran kelompok kriya utama dengan tautan langsung ke /katalog?kategori=[id]
 * Mematuhi prinsip bebas badge dekoratif (Rule 11) dan Mobile-First (Rule 7).
 */
export default function CategoryShowcaseSection({ categories = [], products = [] }) {
  // Ambil kategori aktif yang memiliki foto sampul atau produk terhubung
  const displayCategories = categories.map((cat) => {
    const catProducts = products.filter((p) => p.category === cat.id);
    const coverPhoto = cat.coverImageUrl || catProducts.find((p) => p.image_url)?.image_url || null;

    return {
      ...cat,
      productCount: catProducts.length,
      coverPhoto,
    };
  });

  return (
    <section id="categories" className="py-14 sm:py-20 bg-[#FFF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header Seksi Bersih (Tanpa Badge Dekoratif Redundan Sesuai Aturan AGENTS.md Rule 11) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
              Kategori Koleksi Pilihan
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-[#6E6266] leading-relaxed">
              Jelajahi karya rajutan tangan, souvenir, dan aksesoris eksklusif. Setiap kategori dibuat dengan ketelitian tinggi dan bahan berkualitas di Padang.
            </p>
          </div>

          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B84A5E] hover:text-[#A03C4F] self-start md:self-auto group"
          >
            <span>Lihat Semua Katalog</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Grid Kartu Kategori Mobile-First */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayCategories.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl border border-[#EFE6E9] shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col group"
            >
              {/* Foto Sampul Kategori */}
              <div className="relative aspect-4/3 w-full bg-[#FAF6F7] overflow-hidden">
                {cat.coverPhoto ? (
                  <img
                    src={cat.coverPhoto}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#B84A5E]/40">
                    <Layers className="w-12 h-12 mb-2" />
                    <span className="text-xs text-[#8C8084]">Shafina Craft</span>
                  </div>
                )}

                {/* Badge Estimasi PO Semantik Fungsional */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/95 text-[#B84A5E] border border-[#F3D9DE] shadow-xs backdrop-blur-md">
                    <Clock className="w-3 h-3" />
                    <span>PO: {cat.defaultPoText}</span>
                  </span>
                </div>

                {/* Counter Jumlah Produk */}
                <div className="absolute top-3.5 right-3.5">
                  <span className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-[#2E2427]/80 text-white backdrop-blur-md">
                    {cat.productCount} Produk
                  </span>
                </div>
              </div>

              {/* Konten Kategori & Tombol Arahkan ke /katalog */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-[#2E2427] group-hover:text-[#B84A5E] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6266] line-clamp-2 leading-relaxed">
                    {cat.description || "Koleksi kreasi tangan berkualitas dari pengrajin Shafina Craft Padang."}
                  </p>
                </div>

                <Link
                  to={`/katalog?kategori=${cat.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FBF0F2] group-hover:bg-[#B84A5E] text-[#B84A5E] group-hover:text-white text-xs sm:text-sm font-semibold border border-[#F3D9DE] group-hover:border-[#B84A5E] transition-all duration-200"
                >
                  <span>Jelajahi Koleksi</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
