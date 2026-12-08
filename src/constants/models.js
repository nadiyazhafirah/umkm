/**
 * Definisi Model Data JSDoc Shafina Craft
 * 
 * Berkas ini menyediakan dokumentasi struktur data JavaScript standar
 * untuk panduan autocomplete dan pemeliharaan kode tanpa kompilasi TypeScript.
 */

/**
 * @typedef {Object} Product
 * @property {string} id - UUID unik produk
 * @property {string} name - Nama produk kriya/rajutan
 * @property {string} category - ID kategori dari tabel `categories` (dinamis, misal "crochet")
 * @property {string|null} [subcategory] - ID subkategori dari tabel `subcategories` (sumber utama durasi PO)
 * @property {number} price - Harga produk dalam Rupiah
 * @property {boolean} is_starting_price - Apakah harga berstatus "Mulai dari Rp..."
 * @property {boolean} hide_price - true = harga disembunyikan, pembeli diarahkan konsultasi WhatsApp
 * @property {"ready" | "po"} status - Status ketersediaan stok
 * @property {number} po_duration_days - Salinan durasi PO dari subkategori saat disimpan (dibaca lewat resolvePoDurationDays)
 * @property {boolean} [is_portfolio] - Penanda LAMA galeri; tidak lagi diisi, dipindahkan ke tabel gallery_items
 * @property {string|null} [portfolio_caption] - Keterangan LAMA galeri pasangan is_portfolio
 * @property {string} [image_url] - URL foto publik produk dari Supabase Storage
 * @property {string} [storage_path] - Path internal file di bucket Supabase Storage
 * @property {string} [description] - Deskripsi detail produk
 * @property {boolean} is_featured - Status kurasi tampil di banner highlight
 * @property {string} created_at - Timestamp pembuatan
 * @property {string} updated_at - Timestamp pembaruan terakhir
 */

/**
 * @typedef {Object} Testimonial
 * @property {string} id - UUID unik testimoni
 * @property {string} customer_name - Nama pelanggan pembeli
 * @property {string} customer_city - Asal kota pelanggan (default: "Kota Padang")
 * @property {number} rating - Skor kepuasan (1 - 5)
 * @property {string} review_text - Pesan ulasan dari pembeli
 * @property {string} [product_name] - Nama produk kriya yang dibeli
 * @property {string} [avatar_url] - URL foto profil atau tangkapan layar bukti chat
 * @property {string} [avatar_storage_path] - Path internal avatar di bucket storage
 * @property {boolean} is_active - Apakah tampil di halaman publik
 * @property {boolean} is_featured - Apakah diutamakan dalam carousel
 * @property {string} created_at - Timestamp pembuatan
 * @property {string} updated_at - Timestamp pembaruan
 */

/**
 * @typedef {Object} Faq
 * @property {string} id - UUID unik FAQ
 * @property {string} question - Teks pertanyaan yang sering diajukan
 * @property {string} answer - Teks jawaban informatif
 * @property {number} display_order - Nomor urut penampilan dalam daftar accordion
 * @property {boolean} is_active - Status aktif untuk ditampilkan ke publik
 * @property {string} created_at - Timestamp pembuatan
 * @property {string} updated_at - Timestamp pembaruan
 */

/**
 * @typedef {Object} BankAccount
 * @property {string} bankName - Nama bank penerima transfer (misal: "Bank BCA")
 * @property {string} accountNumber - Nomor rekening
 * @property {string} accountHolder - Nama pemilik rekening
 */

/**
 * @typedef {Object} HeroSlide
 * @property {string} id - ID unik slide
 * @property {string} imageUrl - URL foto publik slide hero
 * @property {string} title - Judul atau nama karya kriya pada slide
 * @property {string} [topBadge] - Teks badge pojok kiri atas
 * @property {string} [bottomBadge] - Teks badge pojok kanan bawah
 */

/**
 * @typedef {Object} BusinessSettings
 * @property {string} id - ID pengaturan ('default')
 * @property {string} brand_name - Nama brand usaha ("Shafina Craft")
 * @property {string} navbar_subtitle - Subtitle slogan navbar usaha kriya
 * @property {string} description - Deskripsi profil usaha
 * @property {string} [logo_url] - URL logo toko
 * @property {string} whatsapp_number - Nomor WhatsApp utama penerima pesanan
 * @property {string} full_address - Alamat fisik workshop kriya di Padang
 * @property {string} city - Kota basis usaha ("Kota Padang")
 * @property {string} [google_maps_url] - Tautan Google Maps untuk aplikasi seluler
 * @property {string} [google_maps_embed_url] - URL iframe embed peta Google Maps
 * @property {string} workshop_hours - Jam buka workshop
 * @property {string} free_shipping_coverage - Area pengiriman gratis ("Wilayah Kota Padang")
 * @property {string[]} supported_couriers - Ekspedisi pengiriman luar kota
 * @property {number} default_dp_percent - Persentase standar DP PO (20)
 * @property {number} default_po_duration_crochet_days - Durasi standar PO Rajutan (30 hari)
 * @property {number} default_po_duration_accessories_days - Durasi standar PO Aksesoris (14 hari)
 * @property {number} default_po_duration_souvenir_days - Durasi standar PO Souvenir (14 hari)
 * @property {BankAccount[]} bank_accounts - Rekening bank untuk transfer DP & pelunasan
 * @property {HeroSlide[]} [hero_slides] - Daftar slide foto pada banner utama Hero Section
 * @property {string} [instagram_url] - Tautan Instagram
 * @property {string} [tiktok_url] - Tautan TikTok
 * @property {string} created_at - Timestamp pembuatan
 * @property {string} updated_at - Timestamp pembaruan
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id - ID produk
 * @property {string} name - Nama produk
 * @property {number} price - Harga produk per satuan
 * @property {"crochet" | "accessories" | "souvenir"} category - Kategori produk
 * @property {"ready" | "po"} status - Status ketersediaan stok
 * @property {string} [imageUrl] - URL foto produk
 * @property {number} [poDurationDays] - Durasi pengerjaan PO dalam hari
 * @property {number} quantity - Jumlah item dipesan
 * @property {string} [customNotes] - Catatan kustomisasi pembeli
 * @property {string} [colorVariant] - Pilihan warna benang/kriya
 * @property {string} [nameInitial] - Inisial nama bordir (jika ada)
 */

/**
 * @typedef {Object} CartSummary
 * @property {number} totalCount - Total kuantitas barang di keranjang
 * @property {number} totalPrice - Total belanja kotor
 * @property {number} readyTotal - Total porsi barang Ready Stock (lunas 100%)
 * @property {number} poTotal - Total porsi barang Pre-Order
 * @property {boolean} hasPoItems - Apakah terdapat barang PO di keranjang
 * @property {number} poDpAmount - Minimal pembayaran DP 20% untuk porsi barang PO
 * @property {number} poRemainingAmount - Sisa pelunasan 80% porsi barang PO
 * @property {number} initialPaymentAmount - Total transfer awal (Ready Lunas + DP 20% PO)
 */
