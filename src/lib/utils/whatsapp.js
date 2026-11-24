/**
 * Utilitas Generator Pesan WhatsApp & Pemformatan Mata Uang Shafina Craft
 * 
 * Aturan Bisnis yang Diterapkan:
 * 1. Ready Stock: Lunas 100% di awal sebelum pengiriman (TIDAK ADA DP).
 * 2. Pre-Order (PO): Wajib DP minimal 20% di awal, sisa 80% dilunasi setelah produk selesai sebelum dikirim.
 * 3. Mixed Cart (Campuran): Transfer Awal = Ready Lunas + DP 20% PO, sisa 80% PO saat selesai.
 * 4. Pengiriman Padang: Gratis Ongkir (Antar ke alamat atau Ambil di workshop Alai Parak Kopi No. 14).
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
  if (shippingRegion === "padang") {
    if (padangDeliveryMethod === "pickup") {
      message += "- Wilayah: Kota Padang (Ambil Sendiri di Workshop Alai Parak Kopi No. 14)\n";
    } else {
      message += "- Wilayah: Kota Padang (Diantar ke Alamat - Gratis Ongkir)\n";
    }
  } else {
    message += "- Wilayah: Luar Kota Padang (Ongkir ekspedisi ditanggung pembeli, mohon konfirmasi ongkir)\n";
  }

  message += "\nMohon informasi ketersediaan dan nomor rekening untuk transfer. Terima kasih!";

  const cleanPhone = (phone || "6281234567890").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

// Langkah 3: Generator Pesan WhatsApp untuk Keranjang Belanja Multi-Item (Mixed Cart)
export function generateCartWhatsappUrl(phone, cartData) {
  const {
    items = [],
    summary = {},
    shippingRegion = "padang",
    padangDeliveryMethod = "delivery",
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
  if (shippingRegion === "padang") {
    if (padangDeliveryMethod === "pickup") {
      message += "- Wilayah: Kota Padang (Ambil Sendiri di Workshop Alai Parak Kopi No. 14)\n";
    } else {
      message += "- Wilayah: Kota Padang (Diantar ke Alamat - Gratis Ongkir)\n";
    }
  } else {
    message += "- Wilayah: Luar Kota Padang (Ongkir ekspedisi ditanggung pembeli, mohon konfirmasi ongkir)\n";
  }

  message += "\nMohon konfirmasi pesanan dan instruksi pembayaran rekening toko. Terima kasih!";

  const cleanPhone = (phone || "6281234567890").replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

// Langkah 4: Generator Pesan WhatsApp untuk Konsultasi Harga Produk Kriya (Model Hybrid Adaptif / Galeri Portofolio)
export function generatePriceInquiryWhatsappUrl(phone, product) {
  const cleanPhone = (phone || "6281234567890").replace(/\D/g, "");
  const productName = product?.name || "Karya Kriya Rajutan";
  const categoryLabel = product?.category === "crochet" ? "Rajutan" : product?.category === "accessories" ? "Aksesoris" : product?.category === "souvenir" ? "Souvenir" : "";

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

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
