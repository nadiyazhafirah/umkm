import { Link } from "react-router-dom";
import { formatRupiah } from "../../lib/utils/whatsapp";

// Contoh angka untuk ilustrasi perhitungan DP (dihitung, bukan klaim harga produk)
const EXAMPLE_TOTAL = 200000;

// Langkah 1: Susun tabel durasi PO dari subkategori aktif; bila kosong, pakai durasi standar kategori
function buildDurationRows(categories = [], subcategories = []) {
  const subcategoryRows = subcategories
    .filter((item) => Number(item.poDurationDays) > 0)
    .map((item) => ({ id: `sub-${item.id}`, name: item.name, days: Number(item.poDurationDays) }));
  if (subcategoryRows.length > 0) return subcategoryRows;

  return categories
    .filter((item) => Number(item.defaultPoDays) > 0)
    .map((item) => ({ id: `cat-${item.id}`, name: item.name, days: Number(item.defaultPoDays) }));
}

function SectionHeading({ id, children }) {
  return (
    <h2 id={id} className="font-serif-heading text-xl md:text-[22px] lg:text-2xl font-semibold text-[#2E2427] text-balance">
      {children}
    </h2>
  );
}

/**
 * Isi Halaman Ketentuan Pemesanan (TermsSection)
 * Disusun sebagai bacaan berurutan: alur pesanan, pembayaran (dengan contoh hitungan),
 * lama pengerjaan (dibaca dari subkategori), pengiriman (alamat dari Pengaturan Usaha), dan pesanan acara.
 */
export default function TermsSection({ settings = null, categories = [], subcategories = [], isLoading = false }) {
  const durationRows = buildDurationRows(categories, subcategories);
  const workshopAddress = settings?.full_address?.trim() || "";
  const exampleDp = Math.round(EXAMPLE_TOTAL * 0.2);
  const exampleRemaining = EXAMPLE_TOTAL - exampleDp;

  const paragraphClass = "text-sm md:text-[15px] lg:text-base text-[#5E5256] leading-relaxed max-w-xl text-pretty";
  const listClass = "mt-3 space-y-2 text-sm md:text-[15px] lg:text-base text-[#2E2427] leading-relaxed max-w-xl";

  return (
    <div className="space-y-12 md:space-y-14">
      {/* Bagian 1: Alur pesanan dari awal sampai barang diterima */}
      <section aria-labelledby="terms-flow">
        <SectionHeading id="terms-flow">Alur pesanan</SectionHeading>
        <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            ["Pilih produk", "Dari katalog, atau kirim foto model sendiri untuk pesanan custom."],
            ["Konfirmasi di WhatsApp", "Admin memastikan stok, harga akhir, dan ongkir bila di luar Padang."],
            ["Bayar", "Ready Stock dibayar lunas. Pre-Order cukup DP minimal 20% dulu."],
            ["Diterima", "Ready dikirim setelah lunas. Pre-Order dikirim setelah selesai dan sisa 80% dibayar."],
          ].map(([title, description], index) => (
            <li key={title} className="flex gap-3">
              <span
                aria-hidden="true"
                className="shrink-0 w-9 h-9 rounded-full border-2 border-[#B84A5E] text-[#9A3849] font-serif-heading font-bold flex items-center justify-center"
              >
                {index + 1}
              </span>
              <div className="pt-1">
                <h3 className="font-semibold text-[#2E2427] text-sm md:text-base">{title}</h3>
                <p className="mt-1 text-sm md:text-[15px] text-[#5E5256] leading-relaxed text-pretty">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Bagian 2: Pembayaran, contoh hitungan, dan keranjang campuran */}
      <section aria-labelledby="terms-payment" className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
        <div>
          <SectionHeading id="terms-payment">Pembayaran</SectionHeading>
          <ul className={listClass}>
            <li>
              <strong className="font-semibold">Ready Stock:</strong> lunas 100% di awal, tanpa DP, sebelum dikirim.
            </li>
            <li>
              <strong className="font-semibold">Pre-Order:</strong> DP minimal 20% sebagai tanda jadi. Sisa 80% dibayar
              setelah karya selesai, sebelum dikirim.
            </li>
            <li>
              <strong className="font-semibold">Keranjang campuran:</strong> transfer awal = harga Ready Stock (lunas) +
              DP 20% dari harga Pre-Order. Sisa 80% Pre-Order dibayar saat selesai.
            </li>
          </ul>
          <p className={`${paragraphClass} mt-3`}>Transfer hanya ke rekening resmi yang dikirim admin di WhatsApp.</p>
        </div>

        <figure className="rounded-2xl bg-[#FBF0F2] p-5 md:p-6 self-start">
          <figcaption className="font-semibold text-[#2E2427] text-sm md:text-base">
            Contoh hitungan Pre-Order {formatRupiah(EXAMPLE_TOTAL)}
          </figcaption>
          <dl className="mt-3 space-y-2 text-sm md:text-[15px] tabular-nums">
            <div className="flex justify-between gap-4">
              <dt className="text-[#5E5256]">DP 20% (saat pesan)</dt>
              <dd className="font-bold text-[#9A3849]">{formatRupiah(exampleDp)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#5E5256]">Sisa 80% (saat selesai)</dt>
              <dd className="font-semibold text-[#2E2427]">{formatRupiah(exampleRemaining)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs md:text-sm text-[#5E5256]">Angka ilustrasi. Nominal asli mengikuti harga pesanan Anda.</p>
        </figure>
      </section>

      {/* Bagian 3: Lama pengerjaan dari data subkategori */}
      <section aria-labelledby="terms-duration">
        <SectionHeading id="terms-duration">Lama pengerjaan Pre-Order</SectionHeading>
        <p className={`${paragraphClass} mt-2`}>
          Setiap karya dibuat tangan, jadi lamanya tergantung jenisnya. Estimasi juga tampil di setiap kartu produk.
        </p>
        {isLoading ? (
          <div className="mt-4 space-y-2 max-w-md" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-10 rounded-lg bg-[#F5EDF0] animate-pulse" />
            ))}
          </div>
        ) : durationRows.length > 0 ? (
          <table className="mt-4 w-full max-w-md text-sm md:text-[15px]">
            <caption className="sr-only">Estimasi lama pengerjaan per jenis karya</caption>
            <thead>
              <tr className="border-b border-[#E3D5DA] text-left text-[#5E5256]">
                <th scope="col" className="py-2 font-semibold">Jenis karya</th>
                <th scope="col" className="py-2 font-semibold text-right">Estimasi</th>
              </tr>
            </thead>
            <tbody>
              {durationRows.map((row) => (
                <tr key={row.id} className="border-b border-[#EFE6E9]">
                  <th scope="row" className="py-2.5 font-medium text-[#2E2427] text-left">{row.name}</th>
                  <td className="py-2.5 text-right tabular-nums text-[#2E2427]">~{row.days} hari</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        <p className={`${paragraphClass} mt-3`}>Estimasi bisa bergeser bila antrean sedang ramai; admin akan mengabari.</p>
      </section>

      {/* Bagian 4: Pengiriman */}
      <section aria-labelledby="terms-shipping">
        <SectionHeading id="terms-shipping">Pengiriman</SectionHeading>
        <ul className={listClass}>
          <li>
            <strong className="font-semibold">Kota Padang:</strong> gratis ongkir, diantar ke alamat Anda atau ambil
            sendiri di workshop{workshopAddress ? ` (${workshopAddress})` : ""}.
          </li>
          <li>
            <strong className="font-semibold">Luar Kota Padang:</strong> dikirim via ekspedisi (JNE, J&amp;T, SiCepat, dan
            lainnya). Ongkir ditanggung pembeli dan dikonfirmasi admin di WhatsApp.
          </li>
        </ul>
      </section>

      {/* Bagian 5: Pesanan acara & jumlah banyak */}
      <section aria-labelledby="terms-event">
        <SectionHeading id="terms-event">Souvenir acara &amp; pesanan banyak</SectionHeading>
        <p className={`${paragraphClass} mt-2`}>
          Pesanan dalam jumlah banyak dihitung sebagai Pre-Order dengan DP minimal 20% dari total. Lama pengerjaan
          dikonfirmasi admin sesuai jumlah dan antrean, jadi kabari tanggal acara sejak awal.
        </p>
        <Link
          to="/#souvenir-acara"
          className="mt-3 inline-flex items-center min-h-11 text-sm md:text-base font-semibold text-[#B84A5E] hover:text-[#9A3849] underline underline-offset-4"
        >
          Isi formulir pesanan acara
        </Link>
      </section>
    </div>
  );
}
