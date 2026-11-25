import { useState, useId } from "react";
import { X, Plus, Minus, Sparkles, ShoppingBag, CheckCircle2, Copy, Check, Building2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import {
  formatRupiah,
  generateSingleOrderWhatsappUrl,
  openWhatsappUrl,
  WHATSAPP_UNAVAILABLE_MESSAGE,
} from "../../lib/utils/whatsapp";
import { useCart } from "../../context/useCart";
import { useDialogA11y } from "../../lib/hooks/useDialogA11y";

// Pilihan preset warna benang rajut pastel Shafina Craft
const PASTEL_COLOR_PRESETS = [
  "Dusty Pink Lembut",
  "Soft Lilac Pastel",
  "Sage Green Alami",
  "Cream / Broken White",
  "Sky Blue Lembut",
  "Warna Kustom Lainnya",
];

const MAX_ORDER_QUANTITY = 999;

// Langkah 0: Ambil rekening resmi dari Pengaturan Usaha. Rekening tanpa nomor diabaikan (tidak ada rekening contoh).
function getValidBankAccounts(settings) {
  const accounts = Array.isArray(settings?.bank_accounts) ? settings.bank_accounts : [];
  return accounts.filter((account) => String(account?.accountNumber || "").trim());
}

/**
 * Modal Rincian Pemesanan (OrderModal)
 * Aturan Bisnis:
 * 1. Produk Ready Stock: boleh beli sesuai katalog (lunas 100%, tanpa DP) atau minta kustomisasi (otomatis PO, DP 20%).
 * 2. Produk Pre-Order: SELALU PO dengan DP minimal 20%. Pilihan "beli sesuai katalog" disembunyikan agar DP tidak terlewat.
 * 3. Pengiriman Padang gratis (diantar / ambil di workshop sesuai alamat Pengaturan Usaha), luar Padang via ekspedisi.
 */
export default function OrderModal({ isOpen, onClose, product, whatsappNumber = "", settings = null }) {
  const dialogRef = useDialogA11y(Boolean(isOpen && product), onClose);

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          key="order-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#2E2427]/50 flex items-end sm:items-center justify-center sm:p-4"
          onClick={onClose}
        >
          <OrderModalContent
            key={product.id}
            dialogRef={dialogRef}
            product={product}
            onClose={onClose}
            whatsappNumber={whatsappNumber}
            settings={settings}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function OrderModalContent({ dialogRef, product, onClose, whatsappNumber, settings }) {
  const titleId = useId();
  const { addToCart } = useCart();

  // Langkah 1: Produk PO tidak boleh dibeli sebagai Ready Stock
  const isPoProduct = product.status === "po";
  const [activeTab, setActiveTab] = useState(isPoProduct ? "custom" : "ready");

  // Langkah 2: State formulir
  const [quantity, setQuantity] = useState(1);
  const [colorVariant, setColorVariant] = useState(PASTEL_COLOR_PRESETS[0]);
  const [customColorText, setCustomColorText] = useState("");
  const [nameInitial, setNameInitial] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const [shippingRegion, setShippingRegion] = useState("padang");
  const [padangDeliveryMethod, setPadangDeliveryMethod] = useState("delivery");
  const [copiedAccountNumber, setCopiedAccountNumber] = useState("");
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  // Langkah 3: Kalkulasi pembayaran (Ready = lunas 100%, PO = DP 20% + sisa 80%)
  const unitPrice = Number(product.price) || 0;
  const totalPrice = unitPrice * quantity;
  const isCustomMode = activeTab === "custom";
  const dpAmount = isCustomMode ? Math.round(totalPrice * 0.2) : 0;
  const remainingAmount = isCustomMode ? totalPrice - dpAmount : 0;

  // Durasi PO sudah diselesaikan halaman induk lewat hierarki subkategori -> kategori -> global (productMeta.js)
  const poDurationDays = Number(product.po_duration_days) > 0 ? Number(product.po_duration_days) : null;
  const selectedColor = colorVariant === "Warna Kustom Lainnya" ? customColorText || "Warna Kustom" : colorVariant;
  const workshopAddress = settings?.full_address?.trim() || "";
  const bankAccounts = getValidBankAccounts(settings);

  // Langkah 4: Jumlah pesanan bisa diketik langsung (berguna untuk pesanan souvenir dalam jumlah banyak)
  function handleQuantityInput(rawValue) {
    const parsed = Number.parseInt(String(rawValue).replace(/\D/g, ""), 10);
    if (Number.isNaN(parsed)) {
      setQuantity(1);
      return;
    }
    setQuantity(Math.min(MAX_ORDER_QUANTITY, Math.max(1, parsed)));
  }

  // Langkah 5: Kirim ringkasan pesanan ke WhatsApp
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
      estimatedDuration: isCustomMode && poDurationDays ? `${poDurationDays} hari` : "",
      workshopAddress,
    };

    const url = generateSingleOrderWhatsappUrl(whatsappNumber, orderPayload);
    if (!openWhatsappUrl(url, "OrderModal.handleCheckoutWhatsApp")) {
      setCheckoutError(WHATSAPP_UNAVAILABLE_MESSAGE);
      return;
    }
    onClose();
  }

  // Langkah 6: Masukkan ke keranjang belanja
  function handleAddToCart() {
    const options = isCustomMode ? { customNotes, colorVariant: selectedColor, nameInitial } : {};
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
    setTimeout(() => onClose(), 400);
  }

  // Langkah 7: Salin nomor rekening resmi
  async function handleCopyAccount(accountNumber) {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccountNumber(accountNumber);
      setTimeout(() => setCopiedAccountNumber(""), 2000);
    } catch (error) {
      console.error("[OrderModal.handleCopyAccount] Gagal menyalin nomor rekening:", {
        errorMessage: error?.message,
        errorStack: error?.stack,
      });
    }
  }

  const stepperButtonClass =
    "w-11 h-11 rounded-xl bg-white border border-[#E3D5DA] flex items-center justify-center text-[#2E2427] hover:bg-[#FBF0F2] disabled:opacity-40 transition-colors cursor-pointer";
  const fieldClass =
    "w-full min-h-11 px-3 py-2 rounded-xl bg-white border border-[#E3D5DA] text-sm md:text-[15px] focus:outline-none focus:border-[#B84A5E]";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-xl overflow-hidden flex flex-col max-h-[92vh] sm:my-auto"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Header */}
      <div className="px-5 py-3 border-b border-[#EFE6E9] flex items-center justify-between gap-3 shrink-0">
        <h2 id={titleId} className="font-serif-heading text-xl md:text-[22px] font-semibold text-[#2E2427] leading-tight">
          Rincian Pesanan
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="w-11 h-11 -mr-2 rounded-xl text-[#5E5256] hover:text-[#2E2427] hover:bg-[#FAF6F7] flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Tutup rincian pesanan"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Isi formulir */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 text-sm md:text-[15px] text-[#2E2427]">
        {/* Ringkasan produk */}
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-xl bg-[#FAF6F7] overflow-hidden shrink-0">
            {product.image_url ? (
              <img src={product.image_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#B3A4A9]">
                <Sparkles className="w-5 h-5" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="font-serif-heading font-semibold text-base text-[#2E2427] line-clamp-2">{product.name}</p>
            <p className="text-[#5E5256] mt-0.5">
              {product.is_starting_price ? "Mulai dari " : ""}
              <span className="font-bold text-[#9A3849] tabular-nums">{formatRupiah(unitPrice)}</span> / pcs
            </p>
          </div>
        </div>

        {/* Langkah 1 UI: Jenis pesanan. Produk PO hanya punya satu jalur. */}
        {isPoProduct ? (
          <p className="rounded-xl bg-[#F3E8F5] px-3.5 py-3 text-[#4F3F4F]">
            <strong className="font-semibold text-[#2E2427]">Produk Pre-Order.</strong>{" "}
            {poDurationDays ? `Dibuat khusus dalam ~${poDurationDays} hari` : "Dibuat khusus untuk Anda"}, dengan DP
            minimal 20%.
          </p>
        ) : (
          <fieldset>
            <legend className="font-semibold mb-2">Jenis pesanan</legend>
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF6F7] rounded-xl">
              {[
                { id: "ready", label: "Sesuai katalog", hint: "Lunas, tanpa DP" },
                {
                  id: "custom",
                  label: "Custom (PO)",
                  hint: poDurationDays ? `DP 20%, ~${poDurationDays} hari` : "DP 20%",
                },
              ].map((option) => {
                const isActive = activeTab === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTab(option.id)}
                    className={`min-h-12 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                      isActive ? "bg-white border border-[#F3D9DE]" : "border border-transparent hover:bg-white/60"
                    }`}
                  >
                    <span className={`block font-semibold ${isActive ? "text-[#9A3849]" : "text-[#2E2427]"}`}>
                      {option.label}
                    </span>
                    <span className="block text-xs text-[#5E5256]">{option.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Jumlah pesanan: tombol 44px + bisa diketik */}
        <div className="flex items-center justify-between gap-3">
          <label htmlFor={`${titleId}-qty`} className="font-semibold">
            Jumlah
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              disabled={quantity <= 1}
              aria-label="Kurangi jumlah"
              className={stepperButtonClass}
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              id={`${titleId}-qty`}
              type="text"
              inputMode="numeric"
              value={quantity}
              onChange={(event) => handleQuantityInput(event.target.value)}
              className="w-16 h-11 rounded-xl border border-[#E3D5DA] text-center font-bold tabular-nums focus:outline-none focus:border-[#B84A5E]"
            />
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.min(MAX_ORDER_QUANTITY, current + 1))}
              aria-label="Tambah jumlah"
              className={stepperButtonClass}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Opsi kustomisasi PO */}
        {isCustomMode && (
          <div className="rounded-2xl bg-[#FBF0F2] p-4 space-y-3">
            <div>
              <label htmlFor={`${titleId}-color`} className="block font-medium mb-1.5">
                Warna benang
              </label>
              <select
                id={`${titleId}-color`}
                value={colorVariant}
                onChange={(event) => setColorVariant(event.target.value)}
                className={fieldClass}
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
                  aria-label="Warna yang diinginkan"
                  placeholder="Misal: lilac muda + putih"
                  value={customColorText}
                  onChange={(event) => setCustomColorText(event.target.value)}
                  className={`${fieldClass} mt-2`}
                />
              )}
            </div>

            <div>
              <label htmlFor={`${titleId}-initial`} className="block font-medium mb-1.5">
                Inisial nama <span className="font-normal text-[#5E5256]">(opsional, maks. 8 huruf)</span>
              </label>
              <input
                id={`${titleId}-initial`}
                type="text"
                maxLength={8}
                placeholder="Contoh: NZ"
                value={nameInitial}
                onChange={(event) => setNameInitial(event.target.value)}
                className={`${fieldClass} uppercase tracking-wider`}
              />
            </div>

            <div>
              <label htmlFor={`${titleId}-notes`} className="block font-medium mb-1.5">
                Catatan <span className="font-normal text-[#5E5256]">(opsional)</span>
              </label>
              <textarea
                id={`${titleId}-notes`}
                rows={2}
                placeholder="Ukuran, panjang tali, atau kemasan souvenir"
                value={customNotes}
                onChange={(event) => setCustomNotes(event.target.value)}
                className={`${fieldClass} resize-none`}
              />
            </div>
          </div>
        )}

        {/* Wilayah pengiriman */}
        <fieldset className="space-y-2">
          <legend className="font-semibold mb-2">Pengiriman</legend>

          <label className="flex items-start gap-3 p-3 rounded-xl border border-[#E3D5DA] cursor-pointer has-[:checked]:border-[#B84A5E] has-[:checked]:bg-[#FFF9F5]">
            <input
              type="radio"
              name={`${titleId}-region`}
              checked={shippingRegion === "padang"}
              onChange={() => setShippingRegion("padang")}
              className="mt-1 accent-[#B84A5E] w-4 h-4"
            />
            <span className="flex-1">
              <span className="block font-semibold">Kota Padang</span>
              <span className="block text-xs md:text-sm text-[#256B29]">Gratis ongkir</span>
            </span>
          </label>

          {shippingRegion === "padang" && (
            <div className="pl-7 space-y-1">
              {[
                { id: "delivery", label: "Diantar ke alamat saya" },
                {
                  id: "pickup",
                  label: workshopAddress ? `Ambil sendiri di workshop (${workshopAddress})` : "Ambil sendiri di workshop",
                },
              ].map((option) => (
                <label key={option.id} className="flex items-start gap-3 min-h-11 py-2 cursor-pointer">
                  <input
                    type="radio"
                    name={`${titleId}-padang-method`}
                    checked={padangDeliveryMethod === option.id}
                    onChange={() => setPadangDeliveryMethod(option.id)}
                    className="mt-1 accent-[#B84A5E] w-4 h-4 shrink-0"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          )}

          <label className="flex items-start gap-3 p-3 rounded-xl border border-[#E3D5DA] cursor-pointer has-[:checked]:border-[#B84A5E] has-[:checked]:bg-[#FFF9F5]">
            <input
              type="radio"
              name={`${titleId}-region`}
              checked={shippingRegion === "outside_padang"}
              onChange={() => setShippingRegion("outside_padang")}
              className="mt-1 accent-[#B84A5E] w-4 h-4"
            />
            <span className="flex-1">
              <span className="block font-semibold">Luar Kota Padang</span>
              <span className="block text-xs md:text-sm text-[#5E5256]">
                Via ekspedisi, ongkir ditanggung pembeli dan dikonfirmasi admin
              </span>
            </span>
          </label>
        </fieldset>

        {/* Rincian pembayaran */}
        <div className="rounded-2xl bg-[#FFF9F5] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[#5E5256]">Total ({quantity} pcs)</span>
            <span className="font-bold tabular-nums">{formatRupiah(totalPrice)}</span>
          </div>

          {isCustomMode ? (
            <>
              <div className="flex items-center justify-between pt-2 border-t border-[#EFE6E9] text-[#9A3849]">
                <span className="font-semibold">DP 20% (bayar sekarang)</span>
                <span className="font-bold tabular-nums">{formatRupiah(dpAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-[#5E5256]">
                <span>Sisa 80% (saat selesai)</span>
                <span className="tabular-nums">{formatRupiah(remainingAmount)}</span>
              </div>
              <p className="text-xs md:text-sm text-[#5E5256] leading-relaxed">
                Pengerjaan dimulai setelah DP diterima. Sisa dibayar setelah karya selesai, sebelum dikirim.
              </p>
            </>
          ) : (
            <div className="flex items-center justify-between pt-2 border-t border-[#EFE6E9] text-[#256B29]">
              <span className="font-semibold">Bayar lunas 100%</span>
              <span className="font-bold tabular-nums">{formatRupiah(totalPrice)}</span>
            </div>
          )}

          {product.is_starting_price && (
            <p className="text-xs md:text-sm text-[#5E5256]">
              Harga di atas adalah harga mulai. Total akhir dikonfirmasi admin sesuai pilihan Anda.
            </p>
          )}
        </div>

        {/* Rekening resmi dari Pengaturan Usaha (tidak tampil bila admin belum mengisi) */}
        {bankAccounts.length > 0 && (
          <div className="space-y-2">
            <p className="font-semibold">Rekening transfer resmi</p>
            {bankAccounts.map((account) => (
              <div
                key={`${account.bankName}-${account.accountNumber}`}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#EFE6E9]"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <Building2 className="w-4 h-4 mt-0.5 text-[#B84A5E] shrink-0" aria-hidden="true" />
                  <p className="min-w-0">
                    <span className="block font-semibold tabular-nums">
                      {account.bankName} {account.accountNumber}
                    </span>
                    {account.accountHolder && (
                      <span className="block text-xs md:text-sm text-[#5E5256]">a.n. {account.accountHolder}</span>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyAccount(account.accountNumber)}
                  className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl text-sm font-semibold text-[#9A3849] hover:bg-[#FBF0F2] cursor-pointer shrink-0"
                >
                  {copiedAccountNumber === account.accountNumber ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            ))}
            <p className="text-xs md:text-sm text-[#5E5256]">Transfer setelah admin mengonfirmasi pesanan di WhatsApp.</p>
          </div>
        )}
      </div>

      {/* Footer aksi */}
      <div className="p-4 border-t border-[#EFE6E9] bg-white space-y-2.5">
        {checkoutError && (
          <p role="alert" className="text-sm text-[#9A3849] bg-[#FBF0F2] rounded-xl px-3 py-2.5">
            {checkoutError}
          </p>
        )}
        <div className="flex flex-col-reverse sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl border border-[#E3D5DA] bg-white hover:bg-[#FBF0F2] text-[#2E2427] text-sm lg:text-base font-semibold active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
          >
            {isAddedToCart ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#256B29]" />
                <span>Ditambahkan</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-[#B84A5E]" />
                <span>Masukkan Keranjang</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCheckoutWhatsApp}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm lg:text-base font-semibold active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
          >
            <FaWhatsapp className="w-5 h-5" />
            <span>Pesan via WhatsApp</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
