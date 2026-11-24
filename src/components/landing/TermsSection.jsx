import { motion } from "motion/react";
import { Clock, CreditCard, Truck, CheckCircle2 } from "lucide-react";

/**
 * Komponen Seksi Edukasi Ketentuan Pemesanan Shafina Craft
 * Menjelaskan 3 pilar: Estimasi Durasi PO, Skema Pembayaran & DP 20%, dan Ongkos Kirim Padang/Luar Padang.
 * Mendukung prop `showHeading` untuk eliminasi redundansi judul saat ditampilkan di halaman /ketentuan.
 */
export default function TermsSection({ showHeading = true, className = "" }) {
  // 3 Kartu Edukasi Transparan (Mobile-First: 1 Kolom -> Tablet/Desktop: 3 Kolom)
  const cardsContent = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
      {/* Kartu 1: Estimasi Waktu PO Berbasis Kategori */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EFE6E9] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
      >
        <div>
          <div className="w-11 h-11 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center mb-4">
            <Clock className="w-5 h-5" />
          </div>

          <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427] mb-2">
            Estimasi Durasi Pengerjaan
          </h3>

          <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed mb-4">
            Setiap produk kriya dibuat manual dengan ketelitian tinggi, sehingga waktu pembuatan disesuaikan
            dengan jenis kriya:
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#2E2427]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
              <span>
                <strong>Rajutan Handmade:</strong> Estimasi standar <strong>~30 hari (1 bulan)</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
              <span>
                <strong>Aksesoris &amp; Souvenir:</strong> Estimasi pengerjaan <strong>~1-2 minggu</strong>.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFE6E9]/80 text-[11px] text-[#6E6266]">
          Durasi dapat disesuaikan dengan antrean pengerjaan terkini.
        </div>
      </motion.div>

      {/* Kartu 2: Skema Pembayaran & DP Transparan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EFE6E9] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
      >
        <div>
          <div className="w-11 h-11 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center mb-4">
            <CreditCard className="w-5 h-5" />
          </div>

          <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427] mb-2">
            Skema Pembayaran Transparan
          </h3>

          <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed mb-4">
            Aturan pembayaran aman yang membedakan produk siap kirim dengan pesanan khusus (PO):
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#2E2427]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
              <span>
                <strong>Ready Stock:</strong> Langsung <strong>lunas 100%</strong> di awal tanpa DP sebelum pesanan dikirim.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
              <span>
                <strong>Pre-Order (PO):</strong> Wajib <strong>DP minimal 20%</strong> sebagai tanda jadi, sisa 80%
                dilunasi saat pesanan selesai sebelum dikirim.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFE6E9]/80 text-[11px] text-[#6E6266]">
          Transfer bank resmi toko dikonfirmasi langsung oleh admin.
        </div>
      </motion.div>

      {/* Kartu 3: Pengiriman Ramah Wilayah Padang & Luar Kota */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EFE6E9] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
      >
        <div>
          <div className="w-11 h-11 rounded-xl bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center mb-4">
            <Truck className="w-5 h-5" />
          </div>

          <h3 className="font-serif-heading text-base sm:text-lg font-bold text-[#2E2427] mb-2">
            Pengiriman Ramah Wilayah
          </h3>

          <p className="text-xs sm:text-sm text-[#6E6266] leading-relaxed mb-4">
            Ketentuan serah terima dan ekspedisi fleksibel sesuai lokasi tujuan pembeli:
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#2E2427]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
              <span>
                <strong>Wilayah Kota Padang:</strong> <strong>Gratis Ongkir</strong> diantar ke alamat atau opsi
                ambil sendiri di workshop Alai Parak Kopi.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#B84A5E] shrink-0 mt-0.5" />
              <span>
                <strong>Luar Kota Padang:</strong> Ongkir ditanggung pembeli via ekspedisi (JNE, J&amp;T, SiCepat)
                dengan konfirmasi admin via WhatsApp.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFE6E9]/80 text-[11px] text-[#6E6266]">
          Paket kriya dikemas rapi dan aman hingga sampai tujuan.
        </div>
      </motion.div>
    </div>
  );

  if (!showHeading) {
    return <div className={className}>{cardsContent}</div>;
  }

  return (
    <section id="terms" className={`py-12 sm:py-16 lg:py-20 bg-white border-y border-[#EFE6E9] ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header Seksi Bersih (Tanpa Badge Dekoratif Judul Sesuai Aturan AGENTS.md) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-8 sm:mb-12"
        >
          <h2 className="font-serif-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug mb-2 sm:mb-3">
            Ketentuan &amp; Panduan Pemesanan
          </h2>
          <p className="text-sm sm:text-base text-[#6E6266] leading-relaxed">
            Transparansi estimasi pengerjaan kriya handmade, skema komitmen pembayaran, dan kemudahan pengiriman bagi
            seluruh pelanggan setia Shafina Craft.
          </p>
        </motion.div>

        {cardsContent}
      </div>
    </section>
  );
}
