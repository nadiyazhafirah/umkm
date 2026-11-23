import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useCart } from "../../context/useCart";
import { formatRupiah, generateCartWhatsappUrl } from "../../lib/utils/whatsapp";

// Langkah 1: Komponen slide-over drawer keranjang belanja multi-item (Mixed Cart)
export default function CartDrawer({ isOpen, onClose, onOpenCustomModal, whatsappNumber = "6281234567890" }) {
  const { cartItems, cartSummary, updateQuantity, removeFromCart, clearCart } = useCart();

  const [shippingRegion, setShippingRegion] = useState("padang");
  const [padangDeliveryMethod, setPadangDeliveryMethod] = useState("delivery");

  // Langkah 2: Eksekusi checkout WhatsApp multi-item
  function handleCheckout() {
    if (cartItems.length === 0) return;

    const whatsappUrl = generateCartWhatsappUrl(whatsappNumber, {
      items: cartItems,
      summary: cartSummary,
      shippingRegion,
      padangDeliveryMethod,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Keranjang Belanja">
          {/* Backdrop Gelap Transparan */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#2E2427]/50 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Kontainer Panel Drawer Geser dari Kanan */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative w-full max-w-md bg-white shadow-2xl z-10 flex flex-col h-full"
          >
        {/* Header Drawer */}
        <div className="px-5 py-4 border-b border-[#EFE6E9] flex items-center justify-between bg-[#FFF9F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#2E2427] leading-none">Keranjang Belanja</h2>
              <p className="text-xs text-[#6E6266] mt-0.5 tabular-nums">{cartSummary.totalCount} produk dipilih</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#6E6266] hover:text-[#B84A5E] px-2 py-1 rounded-md transition-colors cursor-pointer mr-1"
              >
                Kosongkan
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Keranjang"
              className="p-2 text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FBF0F2] rounded-xl transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Konten Daftar Item (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#6E6266]">
              <div className="w-16 h-16 rounded-2xl bg-[#FBF0F2] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 stroke-1" />
              </div>
              <h3 className="text-base font-bold text-[#2E2427] mb-1">Keranjang Masih Kosong</h3>
              <p className="text-xs text-[#6E6266] leading-relaxed max-w-xs mb-6">
                Belum ada produk kriya yang Anda tambahkan. Anda dapat melakukan pemesanan kustom langsung melalui tombol
                di bawah ini.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCustomModal();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#B84A5E] hover:bg-[#A33D50] active:scale-[0.98] transition-all cursor-pointer shadow-xs min-h-[44px]"
              >
                <span>Konsultasi Desain Custom</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {cartItems.map((item) => {
                const isReady = item.status === "ready";
                return (
                  <motion.div
                    key={`${item.id}-${item.customNotes || ""}`}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -16, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-3 rounded-2xl border border-[#EFE6E9] bg-white flex gap-3 relative group"
                  >
                  {/* Foto Produk */}
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-18 h-18 rounded-xl object-cover border border-[#EFE6E9] shrink-0"
                    />
                  ) : (
                    <div className="w-18 h-18 rounded-xl bg-[#FFF9F5] border border-[#EFE6E9] flex items-center justify-center shrink-0 text-[#B84A5E]">
                      <ShoppingBag className="w-6 h-6 stroke-1" />
                    </div>
                  )}

                  {/* Informasi Produk */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold text-[#2E2427] truncate pr-5">{item.name}</h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Hapus ${item.name} dari keranjang`}
                          className="text-[#6E6266] hover:text-[#B84A5E] p-1 rounded-md transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Badge Tipe Ketersediaan */}
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                            isReady
                              ? "bg-[#E6F4EA] text-[#137333]"
                              : "bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]"
                          }`}
                        >
                          {isReady ? "Ready Stock" : "Pre-Order"}
                        </span>
                        {item.colorVariant && (
                          <span className="text-[10px] text-[#6E6266] truncate">&bull; {item.colorVariant}</span>
                        )}
                        {item.nameInitial && (
                          <span className="text-[10px] text-[#6E6266] truncate">&bull; {item.nameInitial}</span>
                        )}
                      </div>

                      {item.customNotes && (
                        <p className="text-[11px] text-[#6E6266] italic truncate mt-0.5">
                          &quot;{item.customNotes}&quot;
                        </p>
                      )}
                    </div>

                    {/* Harga dan Kontrol Jumlah */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#EFE6E9]/60">
                      <span className="text-xs sm:text-sm font-bold text-[#2E2427] tabular-nums">
                        {formatRupiah(item.price * item.quantity)}
                      </span>

                      <div className="flex items-center gap-1.5 bg-[#FFF9F5] border border-[#EFE6E9] rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Kurangi kuantitas"
                          className="w-7 h-7 flex items-center justify-center text-[#2E2427] hover:bg-white rounded-md transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-[#2E2427] min-w-5 text-center tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Tambah kuantitas"
                          className="w-7 h-7 flex items-center justify-center text-[#2E2427] hover:bg-white rounded-md transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
            </AnimatePresence>
          )}
        </div>

        {/* Footer Rangkuman Pembayaran Campuran & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#EFE6E9] bg-[#FFF9F5]/80 space-y-3.5">
            {/* Pemilihan Wilayah Pengiriman */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-[#2E2427] uppercase tracking-wider">
                Tujuan Pengiriman
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label
                  className={`p-2 rounded-xl border cursor-pointer flex items-center gap-2 transition-all ${
                    shippingRegion === "padang"
                      ? "border-[#B84A5E] bg-[#FBF0F2] text-[#B84A5E] font-bold"
                      : "border-[#EFE6E9] bg-white text-[#2E2427]"
                  }`}
                >
                  <input
                    type="radio"
                    name="cartShipping"
                    value="padang"
                    checked={shippingRegion === "padang"}
                    onChange={() => setShippingRegion("padang")}
                    className="accent-[#B84A5E]"
                  />
                  <span>Kota Padang (Gratis)</span>
                </label>

                <label
                  className={`p-2 rounded-xl border cursor-pointer flex items-center gap-2 transition-all ${
                    shippingRegion === "outside_padang"
                      ? "border-[#B84A5E] bg-[#FBF0F2] text-[#B84A5E] font-bold"
                      : "border-[#EFE6E9] bg-white text-[#2E2427]"
                  }`}
                >
                  <input
                    type="radio"
                    name="cartShipping"
                    value="outside_padang"
                    checked={shippingRegion === "outside_padang"}
                    onChange={() => setShippingRegion("outside_padang")}
                    className="accent-[#B84A5E]"
                  />
                  <span>Luar Padang</span>
                </label>
              </div>

              {shippingRegion === "padang" && (
                <div className="flex gap-2 text-[11px] pt-1">
                  <label className="flex items-center gap-1 text-[#6E6266] cursor-pointer">
                    <input
                      type="radio"
                      name="cartPadangMethod"
                      value="delivery"
                      checked={padangDeliveryMethod === "delivery"}
                      onChange={() => setPadangDeliveryMethod("delivery")}
                      className="accent-[#B84A5E]"
                    />
                    <span>Diantar Alamat</span>
                  </label>
                  <label className="flex items-center gap-1 text-[#6E6266] cursor-pointer">
                    <input
                      type="radio"
                      name="cartPadangMethod"
                      value="pickup"
                      checked={padangDeliveryMethod === "pickup"}
                      onChange={() => setPadangDeliveryMethod("pickup")}
                      className="accent-[#B84A5E]"
                    />
                    <span>Ambil di Workshop</span>
                  </label>
                </div>
              )}
            </div>

            {/* Kotak Kalkulasi Pembayaran Campuran (Mixed Cart Smart Breakdown) */}
            <div className="p-3 rounded-xl bg-white border border-[#EFE6E9] space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6E6266]">
                <span>Total Belanja:</span>
                <span className="font-semibold text-[#2E2427] tabular-nums">
                  {formatRupiah(cartSummary.totalPrice)}
                </span>
              </div>

              {cartSummary.hasPoItems ? (
                <>
                  <div className="flex justify-between text-[#6E6266]">
                    <span>Porsi Ready Stock (Lunas 100%):</span>
                    <span className="tabular-nums">{formatRupiah(cartSummary.readyTotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6E6266]">
                    <span>Porsi Pre-Order (Wajib DP 20%):</span>
                    <span className="tabular-nums">{formatRupiah(cartSummary.poDpAmount)}</span>
                  </div>
                  <div className="flex justify-between text-[#6E6266] text-[11px] italic">
                    <span>Sisa Pelunasan PO (80%):</span>
                    <span className="tabular-nums">{formatRupiah(cartSummary.poRemainingAmount)}</span>
                  </div>
                  <div className="pt-2 border-t border-[#EFE6E9] flex justify-between items-center text-xs sm:text-sm font-bold text-[#B84A5E]">
                    <span>Total Transfer Awal:</span>
                    <span className="text-sm sm:text-base tabular-nums">
                      {formatRupiah(cartSummary.initialPaymentAmount)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="pt-2 border-t border-[#EFE6E9] flex justify-between items-center text-xs sm:text-sm font-bold text-[#2E2427]">
                  <span>Total Bayar (Lunas 100%):</span>
                  <span className="text-sm sm:text-base tabular-nums">
                    {formatRupiah(cartSummary.totalPrice)}
                  </span>
                </div>
              )}
            </div>

            {/* Tombol Checkout ke WhatsApp */}
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] active:scale-[0.98] transition-all shadow-xs cursor-pointer min-h-[48px]"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Checkout Seluruh Pesanan ke WhatsApp</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
    )}
  </AnimatePresence>
  );
}
