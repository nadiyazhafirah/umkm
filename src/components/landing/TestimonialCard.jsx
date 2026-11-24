import { motion } from "motion/react";
import { Star, MapPin } from "lucide-react";

// Langkah 1: Komponen kartu ulasan pembeli individual dengan bintang rating SVG
export default function TestimonialCard({ testimonial }) {
  if (!testimonial) return null;
  const { customer_name, customer_city, rating, review_text, product_name, avatar_url } = testimonial;

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="h-full bg-white rounded-2xl p-6 border border-[#EFE6E9] shadow-xs flex flex-col justify-between"
    >
      <div>
        {/* Render Rating Bintang SVG */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < (rating || 5)
                  ? "fill-[#B84A5E] text-[#B84A5E]"
                  : "text-[#EFE6E9] fill-transparent"
                }`}
            />
          ))}
        </div>

        {/* Teks Ulasan Pembeli */}
        <p className="text-xs sm:text-sm text-[#2E2427] leading-relaxed italic mb-4">
          &ldquo;{review_text}&rdquo;
        </p>
      </div>

      {/* Profil Pelanggan & Produk yang Dipesan */}
      <div className="pt-4 border-t border-[#EFE6E9]/70 flex items-center gap-3">
        {avatar_url ? (
          <img
            src={avatar_url}
            alt={customer_name}
            className="w-10 h-10 rounded-full object-cover border border-[#EFE6E9] shrink-0"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] font-bold text-xs flex items-center justify-center shrink-0">
            {customer_name ? customer_name.charAt(0).toUpperCase() : "P"}
          </div>
        )}

        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-bold text-[#2E2427] truncate leading-tight">
            {customer_name}
          </h4>
          <div className="flex items-center gap-1.5 text-[11px] text-[#6E6266] mt-0.5">
            <span className="flex items-center gap-0.5">
              <MapPin className="w-3 h-3 text-[#B84A5E]" />
              {customer_city || "Kota Padang"}
            </span>
            {product_name && (
              <>
                <span>&bull;</span>
                <span className="truncate max-w-[130px] font-medium text-[#B84A5E]">{product_name}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
