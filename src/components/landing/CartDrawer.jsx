import { useState, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useCart } from "../../context/useCart";
import {
  formatRupiah,
  generateCartWhatsappUrl,
  openWhatsappUrl,
  WHATSAPP_UNAVAILABLE_MESSAGE,
} from "../../lib/utils/whatsapp";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

// Langkah 1: Drawer keranjang belanja multi-item (Ready lunas 100% + PO DP 20% dalam satu keranjang)
export default function CartDrawer({ isOpen, onClose, onOpenCustomModal, whatsappNumber = "", settings = null }) {
  const titleId = useId();
  const { cartItems, cartSummary, updateQuantity, removeFromCart, clearCart } = useCart();
  const dialogRef = useDialogA11y(isOpen, onClose);

  const [shippingRegion, setShippingRegion] = useState("padang");
  const [padangDeliveryMethod, setPadangDeliveryMethod] = useState("delivery");
  const [checkoutError, setCheckoutError] = useState("");
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const workshopAddress = settings?.full_address?.trim() || "";

  // Langkah 2: Checkout seluruh keranjang ke WhatsApp
  function handleCheckout() {
    if (cartItems.length === 0) return;
    setCheckoutError("");

    const whatsappUrl = generateCartWhatsappUrl(whatsappNumber, {
      items: cartItems,
      summary: cartSummary,
      shippingRegion,
      padangDeliveryMethod,
      workshopAddress,
    });

    if (!openWhatsappUrl(whatsappUrl, "CartDrawer.handleCheckout")) {
      setCheckoutError(WHATSAPP_UNAVAILABLE_MESSAGE);
    }
  }

  // Langkah 3: Mengosongkan keranjang butuh konfirmasi kedua agar tidak terhapus tanpa sengaja
  function handleConfirmClear() {
    clearCart();
    setIsConfirmingClear(false);
  }

  const radioCardClass =
    "min-h-11 p-2.5 rounded-xl border cursor-pointer flex items-center gap-2 transition-colors has-[:checked]:border-[#B84A5E] has-[:checked]:bg-[#FBF0F2] has-[:checked]:font-semibold border-[#E3D5DA] bg-white";

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="cart-drawer" className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#2E2427]/50"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-white shadow-2xl z-10 flex flex-col h-full"
          >
            {/* Header */}
            <div className="px-5 py-3 border-b border-[#EFE6E9] flex items-center justify-between gap-3">
              <div>
                <h2 id={titleId} className="font-serif-heading text-xl font-semibold text-[#2E2427] leading-tight">
                  Keranjang
                </h2>
                <p className="text-xs md:text-sm text-[#5E5256] tabular-nums">{cartSummary.totalCount} pcs dipilih</p>
              </div>

              <div className="flex items-center gap-1">
                {cartItems.length > 0 &&
                  (isConfirmingClear ? (
                    <div className="flex items-center gap-1" role="group" aria-label="Konfirmasi kosongkan keranjang">
                      <button
                        type="button"
                        onClick={handleConfirmClear}
                        className="min-h-11 px-3 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] cursor-pointer"
                      >
                        Ya, kosongkan
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsConfirmingClear(false)}
                        className="min-h-11 px-3 rounded-xl text-sm font-semibold text-[#2E2427] hover:bg-[#FAF6F7] cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsConfirmingClear(true)}
                      className="min-h-11 px-3 rounded-xl text-sm text-[#5E5256] hover:text-[#9A3849] hover:bg-[#FAF6F7] cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup keranjang"
                  className="w-11 h-11 text-[#5E5256] hover:text-[#2E2427] hover:bg-[#FAF6F7] rounded-xl flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Daftar item */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <ShoppingBag className="w-10 h-10 text-[#B84A5E] stroke-1 mb-3" aria-hidden="true" />
                  <p className="font-serif-heading text-lg font-semibold text-[#2E2427] mb-1">Keranjang masih kosong</p>
                  <p className="text-sm text-[#5E5256] leading-relaxed max-w-xs mb-6">
                    Tambahkan produk dari katalog, atau mulai pesanan custom dari foto model Anda sendiri.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCustomModal?.();
                    }}
                    className="inline-flex items-center gap-2 px-5 min-h-12 rounded-xl text-sm font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] cursor-pointer"
                  >
                    <span>Konsultasi Desain Custom</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cartItems.map((item) => {
                    const isReady = item.status === "ready";
                    const detailParts = [item.colorVariant, item.nameInitial].filter(Boolean);
                    return (
                      <motion.div
                        key={item.cartKey}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.2 }}
                        className="p-3 rounded-2xl border border-[#EFE6E9] bg-white flex gap-3"
                      >
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt="" className="w-18 h-18 rounded-xl object-cover shrink-0" />
                        ) : (
                          <div className="w-18 h-18 rounded-xl bg-[#FFF9F5] flex items-center justify-center shrink-0 text-[#B84A5E]">
                            <ShoppingBag className="w-6 h-6 stroke-1" />
                          </div>
                        )}

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-1">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-[#2E2427] line-clamp-2">{item.name}</h3>
                              <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                <span
                                  className={`inline-block px-2 py-0.5 rounded-md text-[11px] md:text-xs font-semibold ${
                                    isReady ? "bg-[#E8F5E9] text-[#256B29]" : "bg-[#F3E8F5] text-[#6A3F6A]"
                                  }`}
                                >
                                  {isReady ? "Ready Stock" : "Pre-Order"}
                                </span>
                                {detailParts.length > 0 && (
                                  <span className="text-xs text-[#5E5256] truncate">{detailParts.join(" / ")}</span>
                                )}
                              </p>
                              {item.customNotes && (
                                <p className="text-xs text-[#5E5256] line-clamp-1 mt-0.5">Catatan: {item.customNotes}</p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.cartKey)}
                              aria-label={`Hapus ${item.name} dari keranjang`}
                              className="w-11 h-11 -mr-2 -mt-2 text-[#5E5256] hover:text-[#9A3849] rounded-xl flex items-center justify-center cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-2 gap-2">
                            <span className="text-sm font-bold text-[#2E2427] tabular-nums">
                              {formatRupiah(item.price * item.quantity)}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                                aria-label={`Kurangi jumlah ${item.name}`}
                                className="w-11 h-11 flex items-center justify-center text-[#2E2427] border border-[#E3D5DA] hover:bg-[#FBF0F2] rounded-xl cursor-pointer"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="text-sm font-bold text-[#2E2427] min-w-8 text-center tabular-nums" aria-live="polite">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                                aria-label={`Tambah jumlah ${item.name}`}
                                className="w-11 h-11 flex items-center justify-center text-[#2E2427] border border-[#E3D5DA] hover:bg-[#FBF0F2] rounded-xl cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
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

            {/* Ringkasan & checkout */}
            {cartItems.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-[#EFE6E9] bg-[#FFF9F5] space-y-3.5 text-sm">
                <fieldset className="space-y-2">
                  <legend className="font-semibold text-[#2E2427] mb-2">Pengiriman</legend>
                  <div className="grid grid-cols-2 gap-2">
                    <label className={radioCardClass}>
                      <input
                        type="radio"
                        name={`${titleId}-region`}
                        checked={shippingRegion === "padang"}
                        onChange={() => setShippingRegion("padang")}
                        className="accent-[#B84A5E] w-4 h-4"
                      />
                      <span>Kota Padang (gratis)</span>
                    </label>
                    <label className={radioCardClass}>
                      <input
                        type="radio"
                        name={`${titleId}-region`}
                        checked={shippingRegion === "outside_padang"}
                        onChange={() => setShippingRegion("outside_padang")}
                        className="accent-[#B84A5E] w-4 h-4"
                      />
                      <span>Luar Padang</span>
                    </label>
                  </div>

                  {shippingRegion === "padang" ? (
                    <div className="flex flex-wrap gap-x-4">
                      {[
                        { id: "delivery", label: "Diantar ke alamat" },
                        { id: "pickup", label: "Ambil di workshop" },
                      ].map((option) => (
                        <label key={option.id} className="flex items-center gap-2 min-h-11 text-[#2E2427] cursor-pointer">
                          <input
                            type="radio"
                            name={`${titleId}-padang-method`}
                            checked={padangDeliveryMethod === option.id}
                            onChange={() => setPadangDeliveryMethod(option.id)}
                            className="accent-[#B84A5E] w-4 h-4"
                          />
                          <span>{option.label}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs md:text-sm text-[#5E5256]">
                      Ongkir ekspedisi ditanggung pembeli dan dikonfirmasi admin di WhatsApp.
                    </p>
                  )}
                </fieldset>

                <div className="p-3 rounded-xl bg-white border border-[#EFE6E9] space-y-1.5">
                  <div className="flex justify-between text-[#5E5256]">
                    <span>Total belanja</span>
                    <span className="font-semibold text-[#2E2427] tabular-nums">{formatRupiah(cartSummary.totalPrice)}</span>
                  </div>

                  {cartSummary.hasPoItems ? (
                    <>
                      <div className="flex justify-between text-[#5E5256]">
                        <span>Ready Stock (lunas 100%)</span>
                        <span className="tabular-nums">{formatRupiah(cartSummary.readyTotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#5E5256]">
                        <span>DP 20% Pre-Order</span>
                        <span className="tabular-nums">{formatRupiah(cartSummary.poDpAmount)}</span>
                      </div>
                      <div className="flex justify-between text-[#5E5256] text-xs md:text-sm">
                        <span>Sisa 80% PO (saat selesai)</span>
                        <span className="tabular-nums">{formatRupiah(cartSummary.poRemainingAmount)}</span>
                      </div>
                      <div className="pt-2 border-t border-[#EFE6E9] flex justify-between items-center font-bold text-[#9A3849]">
                        <span>Transfer awal</span>
                        <span className="text-base tabular-nums">{formatRupiah(cartSummary.initialPaymentAmount)}</span>
                      </div>
                    </>
                  ) : (
                    <div className="pt-2 border-t border-[#EFE6E9] flex justify-between items-center font-bold text-[#2E2427]">
                      <span>Bayar lunas 100%</span>
                      <span className="text-base tabular-nums">{formatRupiah(cartSummary.totalPrice)}</span>
                    </div>
                  )}
                </div>

                {checkoutError && (
                  <p role="alert" className="text-sm text-[#9A3849] bg-[#FBF0F2] rounded-xl px-3 py-2.5">
                    {checkoutError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center gap-2 min-h-12 rounded-xl text-sm lg:text-base font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  <span>Pesan Semua via WhatsApp</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
