import { Star, MapPin } from "lucide-react";

// Langkah 1: Membaca rating secara jujur (1-5). Rating kosong atau tidak valid tidak ditampilkan sebagai bintang.
function getSafeRating(rating) {
  const value = Math.round(Number(rating));
  return value >= 1 && value <= 5 ? value : null;
}

// Langkah 2: Komponen kartu ulasan pembeli dengan bintang rating SVG
export default function TestimonialCard({ testimonial }) {
  if (!testimonial) return null;
  const { customer_name, customer_city, rating, review_text, product_name, avatar_url } = testimonial;
  const safeRating = getSafeRating(rating);

  return (
    <figure className="h-full bg-white rounded-2xl p-5 md:p-6 border border-[#EFE6E9] flex flex-col justify-between">
      <div>
        {safeRating && (
          <div className="flex items-center gap-1 mb-3" role="img" aria-label={`Rating ${safeRating} dari 5`}>
            {[1, 2, 3, 4, 5].map((starNumber) => (
              <Star
                key={starNumber}
                aria-hidden="true"
                className={`w-4 h-4 ${
                  starNumber <= safeRating ? "fill-[#B84A5E] text-[#B84A5E]" : "text-[#E3D5DA] fill-transparent"
                }`}
              />
            ))}
          </div>
        )}

        <blockquote className="text-sm md:text-[15px] text-[#2E2427] leading-relaxed mb-4">
          &ldquo;{review_text}&rdquo;
        </blockquote>
      </div>

      <figcaption className="pt-4 border-t border-[#EFE6E9] flex items-center gap-3">
        {avatar_url ? (
          <img
            src={avatar_url}
            alt=""
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover border border-[#EFE6E9] shrink-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full bg-[#FBF0F2] text-[#9A3849] font-bold text-sm flex items-center justify-center shrink-0"
          >
            {customer_name ? customer_name.charAt(0).toUpperCase() : "P"}
          </div>
        )}

        <div className="min-w-0">
          <p className="text-sm font-bold text-[#2E2427] truncate leading-tight">{customer_name}</p>
          <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-[#5E5256] mt-0.5">
            {customer_city && (
              <span className="inline-flex items-center gap-0.5">
                <MapPin className="w-3 h-3 text-[#B84A5E]" aria-hidden="true" />
                {customer_city}
              </span>
            )}
            {customer_city && product_name && <span aria-hidden="true">&middot;</span>}
            {product_name && <span className="font-medium text-[#9A3849] line-clamp-1">{product_name}</span>}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
