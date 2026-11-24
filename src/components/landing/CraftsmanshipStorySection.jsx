import { Sparkles, HeartHandshake, Palette } from "lucide-react";

// Langkah 1: Data 3 pilar nilai kriya artisanal Shafina Craft
const CRAFTSMANSHIP_PILLARS = [
  {
    id: "yarn-quality",
    icon: Sparkles,
    title: "Benang Pilihan Berkualitas",
    description:
      "Menggunakan benang katun dan serat rajut premium dengan tekstur lembut, warna pastel yang tahan pudar, serta aman dan nyaman saat bersentuhan dengan kulit.",
    highlight: "Lembut & Tahan Lama",
  },
  {
    id: "handmade-precision",
    icon: HeartHandshake,
    title: "100% Buatan Tangan Teliti",
    description:
      "Setiap karya dirajut secara manual helai demi helai tanpa mesin konveksi massal, menghasilkan simpul yang kokoh, rapi, dan berkarakter khas buatan tangan.",
    highlight: "Jahitan Presisi & Rapi",
  },
  {
    id: "meaningful-custom",
    icon: Palette,
    title: "Personalisasi Penuh Makna",
    description:
      "Bebas memilih kombinasi warna benang pastel impian, menambahkan inisial bordir nama, hingga menyesuaikan ukuran untuk kado istimewa maupun souvenir acara.",
    highlight: "Custom Warna & Inisial",
  },
];

// Langkah 2: Komponen seksi cerita dan nilai kriya (CraftsmanshipStorySection) bernuansa Soft Artisanal
export default function CraftsmanshipStorySection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-[#FFF9F5] border-t border-[#EFE6E9]/60">
      <div className="max-w-6xl mx-auto">
        {/* Header Seksi Bersih Tanpa Badge Dekoratif Sesuai Aturan AGENTS.md Rule 11 */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E2427] tracking-tight">
            Sentuhan Tangan yang Menghidupkan Setiap Benang
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E6266] leading-relaxed">
            Di Shafina Craft Padang, kami percaya bahwa setiap rajutan bukan sekadar produk fisik, melainkan cerita hangat dan ketelitian cinta buatan tangan yang menemani hari-hari Anda.
          </p>
        </div>

        {/* Grid 3 Pilar Craftsmanship Kriya */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {CRAFTSMANSHIP_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EFE6E9] shadow-2xs hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Ikon Wadah Pastel Lembut */}
                  <div className="w-12 h-12 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] flex items-center justify-center text-[#B84A5E] mb-5">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Judul Pilar dengan Font Fraunces */}
                  <h3 className="font-serif-heading text-lg sm:text-xl font-bold text-[#2E2427] mb-2.5">
                    {pillar.title}
                  </h3>

                  {/* Deskripsi Nilai */}
                  <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Badge Highlight Semantik di Bagian Bawah */}
                <div className="mt-6 pt-4 border-t border-[#F8EFEF]">
                  <span className="inline-block text-[11px] sm:text-xs font-semibold text-[#B84A5E] bg-[#FBF0F2] px-2.5 py-1 rounded-lg">
                    {pillar.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
