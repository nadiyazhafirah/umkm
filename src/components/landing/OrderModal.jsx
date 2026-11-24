import { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  Copy,
  Check,
  Building2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import { formatRupiah, generateSingleOrderWhatsappUrl } from "../../lib/utils/whatsapp";
import { useCart } from "../../context/useCart";

// Pilihan preset warna benang rajut pastel Shafina Craft
const PASTEL_COLOR_PRESETS = [
  "Dusty Pink Lembut",
  "Soft Lilac Pastel",
  "Sage Green Alami",
  "Cream / Broken White",
  "Sky Blue Lembut",
  "Warna Kustom Lainnya",
];

/**
 * Modal Rincian Pemesanan 2-Mode (Ready Stock vs Kustom PO)
 * Mengakomodasi Aturan Bisnis:
 * 1. Ready Stock: Pembayaran lunas 100% di awal (TIDAK ADA DP).
 * 2. Pre-Order (PO): Wajib DP minimal 20%, sisa 80% dilunasi saat barang selesai sebelum dikirim.
 * 3. Pengiriman Padang: Gratis Ongkir (Diantar / Ambil di Workshop).
 * 4. Pilihan Checkout ke WhatsApp langsung atau dimasukkan ke Keranjang Belanja.
 */
export default function OrderModal({ isOpen, onClose, product, whatsappNumber = "6281234567890" }) {
  if (!isOpen || !product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 selection:bg-[#B84A5E] selection:text-white"
          onClick={onClose}
        >
          <OrderModalContent
            key={product.id}
            product={product}
            onClose={onClose}
            whatsappNumber={whatsappNumber}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function OrderModalContent({ product, onClose, whatsappNumber }) {
  const { addToCart } = useCart();

  // Inisialisasi tab berdasarkan status bawaan produk
  const defaultMode = product.status === "po" ? "custom" : "ready";
  const [activeTab, setActiveTab] = useState(defaultMode);

  // Form State
  const [quantity, setQuantity] = useState(1);
  const [colorVariant, setColorVariant] = useState(PASTEL_COLOR_PRESETS[0]);
  const [customColorText, setCustomColorText] = useState("");
  const [nameInitial, setNameInitial] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const [shippingRegion, setShippingRegion] = useState("padang");
  const [padangDeliveryMethod, setPadangDeliveryMethod] = useState("delivery");

  // State Feedback
  const [isCopiedBank, setIsCopiedBank] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  // Kalkulasi Pembayaran
  const unitPrice = Number(product.price) || 0;
  const totalPrice = unitPrice * quantity;
  const isCustomMode = activeTab === "custom";

  const dpAmount = isCustomMode ? Math.round(totalPrice * 0.2) : 0;
  const remainingAmount = isCustomMode ? totalPrice - dpAmount : 0;

  const poDurationDays = product.po_duration_days || (product.category === "crochet" ? 30 : 14);
  const selectedColor = colorVariant === "Warna Kustom Lainnya" ? customColorText || "Warna Kustom" : colorVariant;

  // Handler Kirim Pesanan Langsung ke WhatsApp
  function handleCheckoutWhatsApp() {
    const orderPayload = {
      productName: product.name,
      orderQuantity: quantity,
      unitPrice,
      orderType: isCustomMode ? "custom_catalog" : "ready",
      customNotes,
      colorVariant: isCustomMode ? selectedColor : "",
      nameInitial: isCustomMode ? nameInitial : "",
      shippingRegion,
      padangDeliveryMethod,
      estimatedDuration: isCustomMode ? `${poDurationDays} hari` : "",
    };

    const url = generateSingleOrderWhatsappUrl(whatsappNumber, orderPayload);
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  // Handler Masukkan ke Keranjang Belanja
  function handleAddToCart() {
    const options = isCustomMode
      ? {
          customNotes,
          colorVariant: selectedColor,
          nameInitial,
        }
      : {};

    addToCart(
      {
        ...product,
        status: isCustomMode ? "po" : "ready",
        po_duration_days: isCustomMode ? poDurationDays : 0,
      },
      quantity,
      options
    );

    setIsAddedToCart(true);
    setTimeout(() => {
      onClose();
    }, 400);
  }

  // Salin Rekening Toko
  function handleCopyRekening() {
    navigator.clipboard.writeText("1234567890");
    setIsCopiedBank(true);
    setTimeout(() => setIsCopiedBank(false), 2000);
  }

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 16 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 16 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="w-full max-w-lg bg-white rounded-3xl border border-[#EFE6E9] shadow-xl overflow-hidden flex flex-col max-h-[90vh] my-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* =========================================================================
          HEADER MODAL
          ========================================================================= */}
      <div className="px-5 py-4 border-b border-[#EFE6E9] flex items-center justify-between bg-white shrink-0">
        <div>
          <h2 className="text-base font-semibold text-[#2E2427] leading-tight">
            Rincian Pemesanan Produk
          </h2>
          <p className="text-xs text-[#8C8084] mt-0.5">
            Pilih beli langsung produk ready atau lakukan modifikasi kustom PO.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#8C8084] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
          aria-label="Tutup dialog pemesanan"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* =========================================================================
          FORM BODY SCROLLABLE
          ========================================================================= */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
        {/* Ringkasan Singkat Produk */}
        <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-white border border-[#EFE6E9] overflow-hidden shrink-0">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#B3A4A9]">
                <Sparkles className="w-5 h-5" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-[#2E2427] truncate">{product.name}</h3>
            <p className="text-[#8C8084] text-[11px] mt-0.5">
              Harga Satuan:{" "}
              <span className="font-bold text-[#B84A5E]">{formatRupiah(unitPrice)}</span>
              {product.is_starting_price && " (Mulai dari)"}
            </p>
          </div>
        </div>

        {/* Tab Pemilihan Mode Pemesanan */}
        <div>
          <label className="block font-medium text-[#2E2427] mb-1.5">Mode Transaksi</label>
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF6F7] rounded-xl border border-[#EFE6E9]">
            <button
              type="button"
              onClick={() => setActiveTab("ready")}
              className={`py-2 px-3 rounded-lg font-medium text-xs transition-all cursor-pointer ${
                activeTab === "ready"
                  ? "bg-white text-[#B84A5E] shadow-2xs font-semibold"
                  : "text-[#6E6266] hover:text-[#2E2427]"
              }`}
            >
              Beli Standar (Ready)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("custom")}
              className={`py-2 px-3 rounded-lg font-medium text-xs transition-all cursor-pointer ${
                activeTab === "custom"
                  ? "bg-white text-[#B84A5E] shadow-2xs font-semibold"
                  : "text-[#6E6266] hover:text-[#2E2427]"
              }`}
            >
              Kustomisasi (PO ~{poDurationDays}h)
            </button>
          </div>
        </div>

        {/* Jumlah Pesanan */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF6F7] border border-[#EFE6E9]">
          <span className="font-medium text-[#2E2427]">Jumlah Pesanan</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-7 h-7 rounded-lg bg-white border border-[#EFE6E9] flex items-center justify-center text-[#2E2427] hover:bg-[#FBF0F2] disabled:opacity-40 transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center font-bold text-sm tabular-nums text-[#2E2427]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-7 h-7 rounded-lg bg-white border border-[#EFE6E9] flex items-center justify-center text-[#2E2427] hover:bg-[#FBF0F2] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* =====================================================================
            OPSI MODIFIKASI KHUSUS TAB CUSTOM
            ===================================================================== */}
        {isCustomMode && (
          <div className="p-3.5 rounded-2xl bg-[#FBF0F2]/60 border border-[#F3D9DE] space-y-3">
            <div className="flex items-center gap-1.5 text-[#B84A5E] font-semibold text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kustomisasi Karya Kriya (Pre-Order)</span>
            </div>

            {/* Pilihan Warna */}
            <div>
              <label className="block text-[#6E6266] mb-1">Pilihan Warna Benang / Bahan</label>
              <select
                value={colorVariant}
                onChange={(e) => setColorVariant(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#EFE6E9] focus:outline-none focus:border-[#B84A5E]"
              >
                {PASTEL_COLOR_PRESETS.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>

              {colorVariant === "Warna Kustom Lainnya" && (
                <input
                  type="text"
                  placeholder="Tuliskan warna yang Anda inginkan (misal: Lilac muda + Putih)"
                  value={customColorText}
                  onChange={(e) => setCustomColorText(e.target.value)}
                  className="w-full mt-2 px-3 py-2 rounded-xl bg-white border border-[#EFE6E9] focus:outline-none focus:border-[#B84A5E]"
                />
              )}
            </div>

            {/* Tambah Inisial Bordir */}
            <div>
              <label className="block text-[#6E6266] mb-1">
                Inisial Bordir Nama (Opsional, Maks. 8 Karakter)
              </label>
              <input
                type="text"
                maxLength={8}
                placeholder="Contoh: 'ZIKRI' atau 'NZ'"
                value={nameInitial}
                onChange={(e) => setNameInitial(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#EFE6E9] focus:outline-none focus:border-[#B84A5E] uppercase tracking-wider"
              />
            </div>

            {/* Catatan Penyesuaian Ukuran / Tali */}
            <div>
              <label className="block text-[#6E6266] mb-1">Catatan Kustom Tambahan</label>
              <textarea
                rows={2}
                placeholder="Catatan ukuran khusus, panjang tali rajut, atau kemasan souvenir..."
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#EFE6E9] focus:outline-none focus:border-[#B84A5E] resize-none"
              />
            </div>
          </div>
        )}

        {/* =====================================================================
            WILAYAH PENGIRIMAN
            ===================================================================== */}
        <div className="space-y-2">
          <label className="block font-medium text-[#2E2427]">Wilayah Pengiriman</label>

          <div className="space-y-2">
            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#EFE6E9] bg-white cursor-pointer hover:bg-[#FFFDFE] transition-colors">
              <input
                type="radio"
                name="shippingRegion"
                value="padang"
                checked={shippingRegion === "padang"}
                onChange={() => setShippingRegion("padang")}
                className="mt-0.5 text-[#B84A5E] focus:ring-[#B84A5E]"
              />
              <div className="flex-1">
                <span className="font-semibold text-[#2E2427]">Wilayah Sekitaran Kota Padang</span>
                <span className="block text-[11px] text-[#2E7D32] font-medium mt-0.5">
                  Gratis Ongkir (Diantar Langsung / Ambil di Workshop)
                </span>

                {shippingRegion === "padang" && (
                  <div className="mt-2 pt-2 border-t border-[#EFE6E9] space-y-1.5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="padangDeliveryMethod"
                        value="delivery"
                        checked={padangDeliveryMethod === "delivery"}
                        onChange={() => setPadangDeliveryMethod("delivery")}
                        className="text-[#B84A5E] focus:ring-[#B84A5E]"
                      />
                      <span className="text-[11px] text-[#2E2427]">
                        Diantar ke Alamat Pemesan (Gratis Ongkir Padang)
                      </span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="padangDeliveryMethod"
                        value="pickup"
                        checked={padangDeliveryMethod === "pickup"}
                        onChange={() => setPadangDeliveryMethod("pickup")}
                        className="text-[#B84A5E] focus:ring-[#B84A5E]"
                      />
                      <span className="text-[11px] text-[#2E2427]">
                        Ambil Sendiri ke Workshop (Jl. Alai Parak Kopi No. 14)
                      </span>
                    </label>
                  </div>
                )}
              </div>
            </label>

            <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#EFE6E9] bg-white cursor-pointer hover:bg-[#FFFDFE] transition-colors">
              <input
                type="radio"
                name="shippingRegion"
                value="outside_padang"
                checked={shippingRegion === "outside_padang"}
                onChange={() => setShippingRegion("outside_padang")}
                className="mt-0.5 text-[#B84A5E] focus:ring-[#B84A5E]"
              />
              <div className="flex-1">
                <span className="font-semibold text-[#2E2427]">Luar Kota Padang</span>
                <span className="block text-[11px] text-[#8C8084] mt-0.5">
                  Ekspedisi JNE / J&amp;T / SiCepat (Tarif ongkir dikonfirmasi admin via WA)
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* =====================================================================
            RINCIAN PEMBAYARAN KONDISIONAL (ATURAN BISNIS LUNAS VS DP 20%)
            ===================================================================== */}
        <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#EFE6E9] space-y-2">
          <div className="flex items-center justify-between text-[#6E6266]">
            <span>Total Belanja ({quantity} item)</span>
            <span className="font-bold text-sm text-[#2E2427] tabular-nums">
              {formatRupiah(totalPrice)}
            </span>
          </div>

          {isCustomMode ? (
            <>
              <div className="flex items-center justify-between text-[#B84A5E] pt-1 border-t border-[#EFE6E9]">
                <span className="font-semibold">Komitmen DP 20% (Awal)</span>
                <span className="font-bold text-sm tabular-nums">{formatRupiah(dpAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-[#8C8084] text-[11px]">
                <span>Sisa Pelunasan (Saat Selesai)</span>
                <span className="tabular-nums">{formatRupiah(remainingAmount)}</span>
              </div>
              <p className="text-[10px] text-[#8C8084] leading-relaxed pt-1">
                Pengerjaan Pre-Order dimulai setelah DP 20% diverifikasi. Sisa 80% dilunasi saat karya
                selesai sebelum dikirim.
              </p>
            </>
          ) : (
            <div className="flex items-center justify-between text-[#2E7D32] pt-1 border-t border-[#EFE6E9]">
              <span className="font-semibold">Pembayaran Lunas 100%</span>
              <span className="font-bold text-sm tabular-nums">{formatRupiah(totalPrice)}</span>
            </div>
          )}
        </div>

        {/* Informasi Rekening Transfer Toko */}
        <div className="p-3 rounded-xl bg-white border border-[#EFE6E9] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-[#6E6266]">
            <Building2 className="w-3.5 h-3.5 text-[#B84A5E] shrink-0" />
            <span>
              Bank BCA: <strong className="text-[#2E2427]">1234567890</strong> (Shafina Craft)
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyRekening}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B84A5E] hover:underline"
          >
            {isCopiedBank ? (
              <>
                <Check className="w-3 h-3 text-[#2E7D32]" />
                <span className="text-[#2E7D32]">Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* =========================================================================
          FOOTER AKSI GANDA: CHECKOUT KE WHATSAPP ATAU SIMPAN KE KERANJANG
          ========================================================================= */}
      <div className="p-4 border-t border-[#EFE6E9] bg-white flex flex-col sm:flex-row items-center gap-2.5">
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] hover:bg-[#F5EDF0] text-[#2E2427] font-semibold text-xs active:scale-[0.98] transition-all cursor-pointer min-h-[42px]"
        >
          {isAddedToCart ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
              <span className="text-[#2E7D32]">Ditambahkan!</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4 text-[#B84A5E]" />
              <span>+ Masukkan Keranjang</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCheckoutWhatsApp}
          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20BA59] text-white font-semibold text-xs shadow-xs active:scale-[0.98] transition-all cursor-pointer min-h-[42px]"
        >
          <FaWhatsapp className="w-4 h-4" />
          <span>Lanjut ke WhatsApp</span>
        </button>
      </div>
    </motion.div>
  );
}
