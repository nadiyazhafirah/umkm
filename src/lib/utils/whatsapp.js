/**
 * Utilitas Generator Pesan WhatsApp & Pemformatan Mata Uang Shafina Craft
 * 
 * Aturan Bisnis yang Diterapkan:
 * 1. Ready Stock: Lunas 100% di awal sebelum pengiriman (TIDAK ADA DP).
 * 2. Pre-Order (PO): Wajib DP minimal 20% di awal, sisa 80% dilunasi setelah produk selesai sebelum dikirim.
 * 3. Mixed Cart (Campuran): Transfer Awal = Ready Lunas + DP 20% PO, sisa 80% PO saat selesai.
 * 4. Pengiriman Padang: Gratis Ongkir (Antar ke alamat atau Ambil di workshop; alamat dari Pengaturan Usaha).
 * 5. Pengiriman Luar Padang: Ongkos kirim ekspedisi dikonfirmasi admin.
 * 6. Zero Emoji: Bebas 100% dari karakter emoji Unicode.
 */

// Langkah 1: Fungsi pemformatan mata uang Rupiah standar Indonesia
export function formatRupiah(amount) {
  const numericAmount = typeof amount === "number" ? amount : Number(amount) || 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(numericAmount);
}

// Langkah 1.1: Pesan aman untuk pembeli saat nomor WhatsApp toko belum tersedia
export const WHATSAPP_UNAVAILABLE_MESSAGE =
  "Maaf, kontak WhatsApp toko sedang dimuat atau belum tersedia. Silakan muat ulang halaman beberapa saat lagi.";

// Langkah 1.2: Menormalkan nomor WhatsApp Indonesia ke format internasional "62..." yang dipakai wa.me.
// Contoh: "0812-3456-7890", "+62 812 3456 7890", "812 3456 7890" -> "6281234567890".
// Mengembalikan string kosong jika nomor tidak valid, sehingga tidak ada pesan yang terkirim ke nomor yang salah.
export function normalizeWhatsappNumber(rawPhone) {
  let digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith("8")) digits = `62${digits}`;

  // Nomor seluler Indonesia: 62 + 8 + 7-11 digit (total 10-14 digit)
  return /^628\d{7,11}$/.test(digits) ? digits : "";
}

// Langkah 1.2.1: Format tampilan nomor yang mudah dibaca, misal "+62 812-3456-7890"
export function formatWhatsappDisplay(normalizedPhone) {
  if (!normalizedPhone) return "";
  const local = normalizedPhone.slice(2);
  return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
}

// Langkah 1.3: Menyusun tautan wa.me. Mengembalikan string kosong bila nomor toko belum tersedia.
export function buildWhatsappUrl(phone, message) {
  const cleanPhone = normalizeWhatsappNumber(phone);
  if (!cleanPhone) return "";
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message || "")}`;
}

// Langkah 1.4: Membuka tautan WhatsApp di tab baru.
// Mengembalikan false (dan mencatat detail untuk developer) jika tautan kosong, agar pemanggil bisa menampilkan pesan ramah.
export function openWhatsappUrl(url, sourceTag = "openWhatsappUrl") {
  if (!url) {
    console.error(`[${sourceTag}] Nomor WhatsApp toko kosong atau tidak valid, tautan tidak dibuka.`, {
      reason: "EMPTY_WHATSAPP_NUMBER",
      hint: "Isi nomor WhatsApp di Pengaturan Usaha (tab Workshop & Kontak).",
    });
    return false;
  }
  window.open(url, "_blank", "noopener,noreferrer");
  return true;
}

// Langkah 1.5: Baris pengiriman untuk pesan WhatsApp. Alamat workshop dibaca dari Pengaturan Usaha
// (tidak ada alamat yang ditulis tetap di kode).
function buildShippingLines(shippingRegion, padangDeliveryMethod, workshopAddress) {
  if (shippingRegion !== "padang") {
    return "- Wilayah: Luar Kota Padang (Ongkir ekspedisi ditanggung pembeli, mohon konfirmasi ongkir)\n";
  }
  if (padangDeliveryMethod === "pickup") {
    const addressNote = workshopAddress ? ` - ${workshopAddress}` : "";
    return `- Wilayah: Kota Padang (Ambil Sendiri di Workshop${addressNote})\n`;
  }
  return "- Wilayah: Kota Padang (Diantar ke Alamat - Gratis Ongkir)\n";
}

// Langkah 2: Generator Pesan WhatsApp untuk Pemesanan Tunggal (Single Order / Mode 1, 2, 3)
export function generateSingleOrderWhatsappUrl(phone, orderData) {
  const {
    productName,
    orderQuantity = 1,
    unitPrice = 0,
    orderType = "ready", // 'ready' | 'custom_catalog' | 'custom_free'
    customNotes = "",
    colorVariant = "",
    nameInitial = "",
    referenceImageUrl = "",
    shippingRegion = "padang", // 'padang' | 'outside_padang'
    padangDeliveryMethod = "delivery", // 'delivery' | 'pickup'
    estimatedDuration = "",
    workshopAddress = "",
  } = orderData;

  const totalAmount = unitPrice * orderQuantity;
  const isReady = orderType === "ready";
  const dpAmount = isReady ? 0 : Math.round(totalAmount * 0.2);
  const remainingAmount = isReady ? 0 : totalAmount - dpAmount;

  let message = "Halo Admin Shafina Craft, saya ingin memesan produk kriya berikut:\n\n";
  message += "Detail Pesanan:\n";
  message += `- Produk: ${productName}\n`;
  message += `- Jumlah: ${orderQuantity} pcs\n`;
  message += `- Harga Satuan: ${formatRupiah(unitPrice)}\n`;
  message += `- Total Harga: ${formatRupiah(totalAmount)}\n`;

  if (isReady) {
    message += "- Tipe: Ready Stock (Siap Kirim)\n";
    message += `- Pembayaran: Lunas 100% (${formatRupiah(totalAmount)})\n`;
  } else {
    message += "- Tipe: Pre-Order (PO Kustom)\n";
    if (estimatedDuration) message += `- Estimasi Pengerjaan: ~${estimatedDuration}\n`;
    if (colorVariant) message += `- Pilihan Warna: ${colorVariant}\n`;
    if (nameInitial) message += `- Inisial Bordir: ${nameInitial}\n`;
    if (customNotes) message += `- Catatan Khusus: ${customNotes}\n`;
    message += `- Skema Pembayaran: Wajib DP 20% (${formatRupiah(dpAmount)}) | Sisa Pelunasan: ${formatRupiah(remainingAmount)}\n`;
  }

  if (referenceImageUrl) {
    message += `- Foto Referensi Model: ${referenceImageUrl}\n`;
    message += "  (File foto asli juga saya lampirkan di chat ini)\n";
  }

  message += "\nPengiriman:\n";
  message += buildShippingLines(shippingRegion, padangDeliveryMethod, workshopAddress);

  message += "\nMohon informasi ketersediaan dan nomor rekening untuk transfer. Terima kasih!";

  return buildWhatsappUrl(phone, message);
}

// Langkah 3: Generator Pesan WhatsApp untuk Keranjang Belanja Multi-Item (Mixed Cart)
export function generateCartWhatsappUrl(phone, cartData) {
  const {
    items = [],
    summary = {},
    shippingRegion = "padang",
    padangDeliveryMethod = "delivery",
    workshopAddress = "",
  } = cartData;

  let message = "Halo Admin Shafina Craft, saya ingin memesan beberapa produk kriya dalam keranjang belanja saya:\n\n";
  message += "Daftar Produk:\n";

  items.forEach((item, index) => {
    const isItemReady = item.status === "ready";
    message += `${index + 1}. ${item.name} (${item.quantity} pcs) - ${formatRupiah(item.price * item.quantity)}\n`;
    message += `   Status: ${isItemReady ? "Ready Stock" : "Pre-Order (PO)"}\n`;
    if (item.customNotes) message += `   Catatan: ${item.customNotes}\n`;
    if (item.colorVariant) message += `   Warna: ${item.colorVariant}\n`;
    if (item.nameInitial) message += `   Inisial: ${item.nameInitial}\n`;
  });

  message += "\nRingkasan Pembayaran:\n";
  message += `- Total Belanja: ${formatRupiah(summary.totalPrice || 0)}\n`;

  if (summary.hasPoItems) {
    message += `- Total Porsi Ready Stock (Lunas): ${formatRupiah(summary.readyTotal || 0)}\n`;
    message += `- Total Porsi Pre-Order: ${formatRupiah(summary.poTotal || 0)}\n`;
    message += `- Minimal DP 20% PO: ${formatRupiah(summary.poDpAmount || 0)}\n`;
    message += `- Total Transfer Awal: ${formatRupiah(summary.initialPaymentAmount || 0)} (Lunas Ready + DP 20% PO)\n`;
    message += `- Sisa Pelunasan PO: ${formatRupiah(summary.poRemainingAmount || 0)} (dibayar saat pesanan selesai sebelum dikirim)\n`;
  } else {
    message += `- Pembayaran: Lunas 100% (${formatRupiah(summary.totalPrice || 0)})\n`;
  }

  message += "\nPengiriman:\n";
  message += buildShippingLines(shippingRegion, padangDeliveryMethod, workshopAddress);

  message += "\nMohon konfirmasi pesanan dan instruksi pembayaran rekening toko. Terima kasih!";

  return buildWhatsappUrl(phone, message);
}

// Langkah 4: Generator Pesan WhatsApp untuk Konsultasi Harga Produk Kriya (Model Hybrid Adaptif / Galeri Portofolio)
export function generatePriceInquiryWhatsappUrl(phone, product) {
  const productName = product?.name || "Karya Kriya Rajutan";
  // Langkah 4.1: Pakai nama kategori asli dari database bila sudah diperkaya (category_name)
  const categoryLabel = product?.category_name || "";

  let message = "Halo Admin Shafina Craft, saya tertarik dengan produk kriya berikut di katalog website:\n\n";
  message += `- Nama Produk: ${productName}\n`;
  if (categoryLabel) {
    message += `- Kategori: ${categoryLabel}\n`;
  }
  if (product?.po_duration_days) {
    message += `- Estimasi Pengerjaan: ~${product.po_duration_days} hari\n`;
  }
  message += "\nBolehkah saya berkonsultasi mengenai estimasi harga, pilihan warna benang, atau penyesuaian kustom untuk karya ini?\n\n";
  message += "Terima kasih!";

  return buildWhatsappUrl(phone, message);
}

// Langkah 5: Generator Pesan WhatsApp untuk Pesanan Souvenir Acara dalam Jumlah Banyak
export function generateBulkOrderWhatsappUrl(phone, bulkData) {
  const {
    customerName = "",
    eventType = "",
    eventDate = "",
    orderQuantity = 0,
    budgetPerPiece = "",
    notes = "",
  } = bulkData || {};

  let message = "Halo Admin Shafina Craft, saya ingin menanyakan pesanan souvenir acara dalam jumlah banyak:\n\n";
  message += "Detail Pesanan Acara:\n";
  if (customerName) message += `- Nama Pemesan: ${customerName}\n`;
  if (eventType) message += `- Jenis Acara: ${eventType}\n`;
  if (eventDate) message += `- Tanggal Acara: ${eventDate}\n`;
  message += `- Perkiraan Jumlah: ${orderQuantity} pcs\n`;
  if (budgetPerPiece) message += `- Perkiraan Anggaran per pcs: ${budgetPerPiece}\n`;
  if (notes) message += `- Catatan Model / Warna: ${notes}\n`;
  message += "\nMohon informasi apakah jumlah ini dapat selesai sebelum tanggal acara, beserta estimasi harga dan DP 20%. Terima kasih!";

  return buildWhatsappUrl(phone, message);
}
