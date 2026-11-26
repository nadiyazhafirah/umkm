# Panduan Cetak Biru Wireframe & Arsitektur Visual Antarmuka
## Shafina Craft — Mobile-First 3-Tier Visual Layout Blueprint

---

## 1. Ikhtisar & Tujuan Dokumen

Dokumen ini berfungsi sebagai **cetak biru arsitektur visual (*visual layout blueprint*)** bagi pengembang untuk membangun antarmuka web **Shafina Craft** menggunakan React 19, Tailwind CSS v4, Lucide React, dan pustaka animasi deklaratif Motion (`motion/react`). 

Seluruh skematik dirancang mengikuti **Mandat Mobile-First (Viewport < 768px sebagai basis utama)**, lalu diperluas secara bertahap ke **Tablet (768px - 1023px)** dan **Desktop (>= 1024px)**, mematuhi **Kebijakan Peniadaan Badge Dekoratif Judul Seksi**, serta **Akses Admin Privat via Rute URL Langsung (`/admin`)** tanpa tombol admin publik.

> [!NOTE]
> **Standarisasi Transisi Gerak Deklaratif (`motion/react`):**
> Seluruh dialog modal (`OrderModal`, `CustomRequestModal`, `ProductModal`, `TestimonialModal`, `FaqModal`) dan slide-over drawer (`CartDrawer`, `MobileDrawer`) mengimplementasikan `<AnimatePresence>` dengan transisi pegas lembut:
> - **Backdrop:** Efek pudar lembut (`opacity: 0` -> `1` -> `0`, durasi 200ms).
> - **Dialog Modal:** Animasi muncul berpegas (`scale: 0.95, opacity: 0, y: 16` -> `scale: 1, opacity: 1, y: 0` dengan `damping: 25, stiffness: 300`).
> - **Slide-Over Drawer:** Meluncur mulus dari sisi kanan layar (`x: "100%"` -> `0` -> `"100%"`).
> - **FAQ Accordion:** Buka-tutup tinggi dinamis (`height: 0` -> `auto` -> `0`) tanpa lonjakan layout.
> - **Hero Photo Slider:** Transisi pergantian foto halus cross-fade berkecepatan 600ms (`opacity: 0` -> `1` -> `0`).

---

## 2. Skematik Wireframe Landing Page Publik

> [!NOTE]
> Seluruh antarmuka publik (Navbar Header & Footer) 100% bebas dari tautan/tombol Admin demi menjaga estetika toko profesional dan keamanan. Pemilik usaha mengakses dashboard manajemen dengan membuka rute langsung `/admin` di bilah URL peramban.

### 2.1. Tampilan Layar Ponsel Pintar (Mobile Viewport < 768px, Basis 360px - 414px)

```text
+-------------------------------------------------------------+
| [LOGO Shafina Craft]                      [Tas (2)] [Menu =]|  <- Navbar Sticky (h-14, px-4, Bersih & Proporsional - Opsi A)
+-------------------------------------------------------------+
|                                                             |
| HERO SECTION (pt-32 px-4) - Urutan Mobile-First:            |
| [Display Headline Fraunces: Setiap Simpul Dirajut ...]      |
|                                                             |
| Foto Karya Asli (rounded-3xl, aspect-4/3) <- layar pertama  |
| +---------------------------------------------------------+ |
| | [Slide admin / foto produk asli]                        | |
| | Judul karya                              [<] [>] (44px) | |
| +---------------------------------------------------------+ |
|                                                             |
| [Body Subtitle ringkas 2-3 baris]                           |
| [ Tombol: Jelajahi Koleksi ]        <- Stacked Full-Width   |
| [ Tombol: Konsultasi Desain Custom ]                        |
|                                                             |
| Daftar Keunggulan Ringkas (ikon + teks, bukan heading):     |
| [Truck] Gratis ongkir Kota Padang                           |
| [Palette] Custom warna & inisial                            |
| [ShieldCheck] PO cukup DP 20%                               |
|                                                             |
| /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/ | <- StitchDivider (motif baris rajutan)
+-------------------------------------------------------------+
|                                                             |
| KOLEKSI PILIHAN TERFAVORIT (py-10 px-4, Header Bersih)      |
| [H2 Fraunces: Koleksi Pilihan Terfavorit]                   |
| [Sub: Karya rajutan dan aksesoris kriya paling digemari]    |
| [Tautan: Buka Seluruh Katalog ->]                           |
|                                                             |
| Grid Produk (2 Kolom Mobile / 4 Kolom Desktop):             |
| +-------------------------+   +-------------------------+   |
| | [Foto 1:1, rounded-2xl] |   | [Foto 1:1, rounded-2xl] |   |
| | [Ready Stock]           |   | [PO ~30 Hari]           |   |
| | Judul: Tas Daisy Pastel |   | Judul: Dompet Koin Rajut|   |
| | Harga: Rp 150.000       |   | Harga: Mulai Rp 45.000  |   |
| | [Pesan (4)] [Tas (1)]   |   | [Pesan (4)] [Tas (1)]   |   | <- Aksi Ganda
| +-------------------------+   +-------------------------+   |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| TESTIMONI & ULASAN PELANGGAN (py-10 px-4, Header Bersih)    |
| [H2 Fraunces: Cerita & Kepuasan Pelanggan]                  |
| [Sub: Ulasan jujur pecinta kriya & pemesan custom studio]   |
| [ Tombol: + Tulis Ulasan ]   [< Panah] [Panah >]            |
|                                                             |
| Carousel Slide Interaktif (Auto-Play 4 Detik & Touch-Swipe):|
| +---------------------------------------------------------+ |
| | [Rating: 5 Bintang SVG]                                 | |
| | "Tas rajutannya rapi banget, benangnya halus & warnanya | |
| | soft cantik! Dikasih bonus pouch mini juga, makasih."   | |
| |                                                         | |
| | [Avatar] Annisa P. - Kota Padang                        | |
| | Produk: Tas Rajut Daisy Pastel                          | |
| +---------------------------------------------------------+ |
| [ (.) ( ) ( ) ]  <- Dots Indikator Pagination               |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| CARA MEMESAN (py-12 px-4, Header Bersih Rata Kiri)          |
| [H2 Fraunces: Cara Memesan]                                 |
| Tab ARIA: [ Ready Stock      ]  [ Custom PO              ]  |
|           [ Lunas, kirim     ]  [ DP 20%, dibuat khusus  ]  |
|                                                             |
| (Jika Tab Ready Stock Aktif):                               |
| (1) Pilih karya berstatus Ready Stock                       |
| (2) Bayar lunas 100%, tanpa DP                              |
| (3) Dikemas & dikirim (Padang gratis / luar Padang ekspedisi|
|     ongkir ditanggung pembeli)                              |
|                                                             |
| (Jika Tab Custom PO Aktif):                                 |
| (1) Tentukan model / bawa foto sendiri                      |
| (2) Atur warna dan nama                                     |
| (3) Konfirmasi harga, bayar DP 20%                          |
| (4) Dirajut (durasi dari subkategori, mis. 3-30 hari) & 80% |
| [ Tombol: Konsultasi Desain Custom -> ]                     |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| SOUVENIR ACARA & PESANAN BANYAK (py-12 px-4, bg Soft Lilac) |
| [H2 Fraunces: Souvenir Acara & Pesanan Banyak]              |
| [Sub: Isi jumlah & tanggal acara, admin cek antrean]        |
| [CalendarHeart] Tanggal acara menentukan antrean            |
| [Wallet] Dihitung Pre-Order, DP minimal 20%                 |
| [Users] Warna & inisial mengikuti tema acara                |
|                                                             |
| Form (bg-white rounded-3xl p-5):                            |
| [Nama pemesan                                         ]     |
| [Jenis acara v]                                             |
| [Tanggal acara dd/mm/yyyy] "21 hari lagi."                  |
| [Perkiraan jumlah (pcs)]                                    |
| [Anggaran per pcs (opsional)]                               |
| [Model / warna (opsional)                             ]     |
| [ (WA) Tanyakan ke Admin via WhatsApp ]                     |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| TANYA JAWAB RINGKAS / MINI FAQ (py-12 px-4, Header Rata Kiri|
| [H2: Pertanyaan yang Sering Diajukan]                       |
| [Tautan: Baca semua ketentuan ->]   <- ke /ketentuan        |
|                                                             |
| Top 3 FAQ dinamis dari tabel `faqs` (garis pemisah, h3):    |
| Pertanyaan 1                                          [v]   |
|   Jawaban (max-w-prose)                                     |
| Pertanyaan 2                                          [v]   |
| Pertanyaan 3                                          [v]   |
| (Bila FAQ kosong/gagal: catatan singkat + tautan ketentuan) |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| WORKSHOP STUDIO KOTA PADANG (py-12 px-4, Header Rata Kiri)  |
| [H2: Kunjungi Workshop Kami di Padang]                      |
| [Hand] Sentuh sampel benang                                 |
| [Store] Ambil sendiri, gratis ongkir                        |
|                                                             |
| Kartu Detail (rounded-3xl, p-5, bg-cream, satu lapis):      |
| +---------------------------------------------------------+ |
| | [MapPin] Alamat dari Pengaturan Usaha (bila diisi)      | |
| | [Clock] Jam buka dari Pengaturan Usaha (bila diisi)     | |
| | [ (WA) Atur Jadwal Kunjungan ]  [ Buka Google Maps ]    | |
| | Kenali kisah studio kami ->                             | |
| +---------------------------------------------------------+ |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
+-------------------------------------------------------------+
| FOOTER (py-8 px-4, bg-white): Copyright, Sosmed (IG, WA)    |
+-------------------------------------------------------------+
| [FAB WA Melayang] (fixed bottom-5 right-5, w-14 h-14)       |
+-------------------------------------------------------------+
```

---

### 2.1.1. Mobile Slide-Over Drawer (*Navigasi Cepat Burger Menu*)

Saat tombol burger menu `[Menu =]` (menggunakan ikon `<Menu className="w-6 h-6" />` dari Lucide React) diketuk di layar ponsel:

```text
+-------------------------------------------------------------+
| [LOGO Shafina Craft]                               [Tutup X]|  <- Header Drawer (Ikon: <X className="w-6 h-6" />)
+-------------------------------------------------------------+
|                                                             |
| MENU NAVIGASI CEPAT:                                        |
|                                                             |
| [Ikon: Home]     Beranda                                    |
| [Ikon: Sparkles] Katalog Produk (Ready Stock & PO)          |
| [Ikon: Percent]  Ketentuan Pemesanan (DP 20% & Ongkir)      |
| [Ikon: Star]     Testimoni Pelanggan                        |
| [Ikon: MapPin]   Lokasi Workshop & Google Maps              |
|                                                             |
| ----------------------------------------------------------- |
| INFORMASI KONTAK & WORKSHOP:                                |
| Alamat: Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Padang 25176       |
| Jam Operasional: Senin - Sabtu: 09.00 - 17.00 WIB           |
|                                                             |
| [ Tombol Penuh: Konsultasi via WhatsApp (FaWhatsapp) ]      |
|                                                             |
+-------------------------------------------------------------+
```

*(Catatan: Drawer muncul dengan transisi slide halus dari kanan layar berlatar putih/warm cream dengan backdrop blur lembut `bg-black/40`. Mengetuk salah satu tautan akan menutup drawer secara otomatis dan menggulirkan layar dengan efek halus / smooth-scroll ke seksi yang dituju).*

---

### 2.1.2. Drawer Keranjang Belanja Multi-Item Mobile (*CartDrawer Component*)

Saat ikon tas belanja `[Tas (2)]` diketuk pada navbar:

```text
+-------------------------------------------------------------+
| [Tutup X]               Keranjang Belanja          (2 Item) |
+-------------------------------------------------------------+
| DAFTAR ITEM:                                                |
|                                                             |
| +---------------------------------------------------------+ |
| | [Foto 56x56] Tas Rajut Pastel               [Hapus X]   | |
| | Status: [ PO Rajutan (~30 Hari) ]                       | |
| | Kustom: Warna Sage Green, Inisial 'N'                   | |
| | Rp 150.000                                              | |
| | Jumlah:  [ - ]  1  [ + ]           Subtotal: Rp 150.000 | |
| +---------------------------------------------------------+ |
|                                                             |
| +---------------------------------------------------------+ |
| | [Foto 56x56] Gantungan Kunci Bunga          [Hapus X]   | |
| | Status: [ Ready Stock ]                                 | |
| | Rp 25.000                                               | |
| | Jumlah:  [ - ]  2  [ + ]           Subtotal: Rp  50.000 | |
| +---------------------------------------------------------+ |
|                                                             |
| WILAYAH PENGIRIMAN:                                         |
| (*) Kota Padang:                                            |
|     [o] Diantar ke Alamat (Gratis Ongkir Sekitaran Padang)  |
|     [ ] Ambil Langsung ke Workshop Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam      |
| ( ) Luar Kota Padang (Ekspedisi)                            |
| ----------------------------------------------------------- |
| RINCIAN PEMBAYARAN CAMPURAN:                                |
| Total Nilai Belanja (3 pcs)      : Rp 200.000               |
| - Porsi Ready Stock (Lunas 100%) : Rp  50.000               |
| - Porsi Pre-Order (~30 Hari)     : Rp 150.000               |
|   Komitmen DP Pre-Order (20%)    : Rp  30.000               |
| ----------------------------------------------------------- |
| TOTAL TRANSFER AWAL (Lunas + DP) : Rp  80.000               |
| Sisa Pelunasan Sebelum Dikirim   : Rp 120.000               |
|                                                             |
| Rekening Transfer: Bank BCA 1234567890 [ Salin Rekening ]   |
+-------------------------------------------------------------+
| [ Tombol: Checkout Seluruh Keranjang ke WhatsApp ]          |
+-------------------------------------------------------------+
```

---

### 2.2. Modal Pemesanan Mobile (*Bottom-Sheet 2-Mode: Ready vs Kustom PO*)

Saat tombol *"Pesan Sekarang"* ditekan pada smartphone:

```text
+-------------------------------------------------------------+
| [Tutup X]               Rincian Pemesanan                   |
+-------------------------------------------------------------+
| TAB PILIHAN MODE:                                           |
| [ (o) Beli Standar (Ready) ]   [ ( ) Kustomisasi Produk (PO)]|
+-------------------------------------------------------------+
| [Foto Kecil 64x64] Tas Rajut Pastel Selempang               |
| Kategori: Rajutan    Status: [ Ready Stock / PO ]           |
| Harga Satuan: Rp 150.000                                    |
+-------------------------------------------------------------+
| (Jika Memilih Tab Beli Standar - Ready Stock):              |
| Jumlah Pesanan:  [ - ]  1  [ + ]                            |
| Wilayah Kirim : (*) Padang (Diantar/Workshop) ( ) Luar      |
|                 [o] Diantar Gratis   [ ] Ambil di Workshop   |
| Total Lunas 100%: Rp 150.000 (TIDAK ADA DP)                 |
+-------------------------------------------------------------+
| (Jika Memilih Tab Kustomisasi Produk - Pre-Order):          |
| [Ikon: Clock] Estimasi PO: Sesuai Produk (misal ~7/~14/~30 Hari) |
| Pilihan Warna: (o) Dusty Pink  ( ) Sage Green  ( ) Lainnya  |
| Inisial Nama : [ Huruf 'N'                                ] |
| Catatan Kustom: [ Tali tolong diperpanjang 10cm           ] |
| Jumlah Pesanan:  [ - ]  1  [ + ]                            |
|                                                             |
| RINCIAN BIAYA & KOMITMEN DP 20%:                            |
| Total Belanja Produk     : Rp 150.000                       |
| Minimal Down Payment 20% : Rp  30.000 (Tanda Jadi Komitmen) |
| Pelunasan Sebelum Kirim  : Rp 120.000                       |
+-------------------------------------------------------------+
| Rekening Transfer Resmi:                                    |
| Bank BCA: 1234567890 a.n. Shafina Craft [ Salin Rekening ]  |
+-------------------------------------------------------------+
| [ Tombol: Lanjutkan Pemesanan ke WhatsApp ]                 |
+-------------------------------------------------------------+
```

---

### 2.2.1. Modal Konsultasi Custom Bebas Mobile (*Upload Foto Referensi Model*)

Saat tombol *"Konsultasi Desain Custom"* ditekan pada smartphone:

```text
+-------------------------------------------------------------+
| [Tutup X]           Konsultasi Custom Model Sendiri         |
+-------------------------------------------------------------+
| Bawa foto desain impian Anda dari Pinterest atau Instagram! |
| Kami wujudkan karya kriya rajutan handmade khusus Anda.     |
|                                                             |
| 1. Pilih Kategori Kriya:                                    |
|    (*) Rajutan (~30 Hari)  ( ) Aksesoris  ( ) Souvenir      |
|                                                             |
| 2. Perkiraan Jumlah: [ - ]  1  [ + ] pcs                    |
|                                                             |
| 3. Unggah Foto Referensi Model (Galeri HP):                 |
|    +------------------------------------------------------+ |
|    | [Ikon: ImagePlus] Ketuk untuk memilih foto referensi | |
|    | Preview: [Thumbnail 80x80]  [Tombol: Ganti / Hapus]  | |
|    +------------------------------------------------------+ |
|    *(Foto diunggah ke storage Supabase & menghasilkan     | |
|      tautan gambar yang otomatis masuk ke draf WhatsApp)*   | |
|                                                             |
| 4. Deskripsi Model & Keinginan Kustom:                      |
|    [ Ukuran kira-kira 30x35cm, motif bunga, benang lilac  ] |
|                                                             |
| 5. Wilayah Pengiriman:                                      |
|    (*) Kota Padang (Gratis Ongkir)   ( ) Luar Kota Padang   |
|                                                             |
| INFORMASI BIAYA & KOMITMEN DP:                              |
| [Ikon: Sparkles] Harga dan estimasi waktu pengerjaan akan   |
| ditinjau oleh pengrajin via WhatsApp berdasarkan kerumitan  |
| foto model. Pengerjaan dimulai setelah DP minimal 20%.      |
+-------------------------------------------------------------+
| [ Tombol Penuh: Kirim Konsultasi Custom ke WhatsApp ]       |
+-------------------------------------------------------------+
```

---

### 2.3. Tampilan Layar Tablet (Viewport 768px - 1023px, Breakpoint `md:`)

Pada perangkat tablet (iPad, Galaxy Tab, atau tablet layar lipat), tata letak beradaptasi secara elegan memanfaatkan ruang horizontal 768px - 1023px tanpa mengorbankan keterbacaan:

```text
+---------------------------------------------------------------------------------------+
| [LOGO Shafina Craft]       Beranda  Katalog  Galeri  Ketentuan  Tentang       [Tas (2)]|  <- Navbar Tablet Sticky (h-16, px-6 - Opsi A)
+---------------------------------------------------------------------------------------+
|                                                                                       |
| HERO SECTION TABLET (Layout 2-Kolom Seimbang, py-10 px-6):                            |
| SISI KIRI (Lebar 50%):                           SISI KANAN (Lebar 50%):              |
| [Display Headline md:text-4xl]                   +----------------------------------+ |
| Kriya & Rajutan Handmade                         | [Showcase Foto Produk Unggulan]  | |
| Cantik Khas Kota Padang                          | Tas Rajut Pastel Selempang       | |
| [Body md:text-base 16px]                         | Badge: [ PO ~1 Bulan ]           | |
| Karya kriya rajutan tangan teliti & rapi.        +----------------------------------+ |
| Ready stock siap kirim, custom PO sesuai selera. | (v) Gratis Ongkir Padang         | |
| (v) DP Mulai 20%   (v) Bisa Kustom Inisial/Warna | (v) 100% Rajutan Handmade        | |
|                                                  |                                  | |
| [ Tombol: Jelajahi Katalog ] [ Konsultasi PO ]   |                                  | |
+---------------------------------------------------------------------------------------+
|                                                                                       |
| KATALOG PRODUK TABLET (py-12 px-6):                                                   |
| [H1 md:text-3xl: Katalog Produk & Kreasi Custom]                                      |
| [Sub md:text-base: Pilih ready stock pengiriman cepat atau pesan kreasi kustom Anda]  |
|                                                                                       |
| Kolom Pencarian Cepat (Real-time Instant Search):                                     |
| [Search] Cari produk kriya atau rajutan...                             [Ikon: Search] |
|                                                                                       |
| Filter Kategori (Wrapping Flex Pills, flex-wrap gap-2.5):                             |
| [ Semua Kategori ]  [ Rajutan ]  [ Aksesoris ]  [ Souvenir ]                          |
| Filter Status: [ Semua Tipe ]  [ Ready Stock ]  [ Pre-Order (PO) ]                    |
|                                                                                       |
| Bilah Kontrol Ringkasan Hasil & Pengurutan Produk:                                    |
| [Menampilkan 12 dari 18 karya kriya]           [Ikon: ArrowUpDown] Urutkan: [Terbaru v]|
|                                                                                       |
| Grid Produk (3 Kolom Tablet, md:grid-cols-3 gap-5):                                   |
| +----------------------+  +----------------------+  +----------------------+          |
| | [Foto 1:1 rounded-2xl|  | [Foto 1:1 rounded-2xl|  | [Foto 1:1 rounded-2xl|          |
| | [Badge: Ready Stock] |  | [Badge: PO ~1 Bulan] |  | [Badge: PO ~14 Hari] |          |
| | [Badge: Terfavorit]  |  |                      |  |                      |          |
| | Gantungan Kunci Bunga|  | Tas Jinjing Lilac    |  | Bros Rajut Cantik    |          |
| | Kategori: Aksesoris  |  | Kategori: Rajutan    |  | Kategori: Souvenir   |          |
| | Rp 35.000 (Lunas)    |  | Mulai Rp 180.000 (PO)|  | Rp 20.000 (PO)       |          |
| | [ Pesan Sekarang ]   |  | [ Pesan Sekarang ]   |  | [ Pesan Sekarang ]   |          |
| +----------------------+  +----------------------+  +----------------------+          |
|                                                                                       |
+---------------------------------------------------------------------------------------+
|                                                                                       |
| KETENTUAN PEMESANAN TABLET (3 Kolom Berdampingan, md:grid-cols-3 gap-4):              |
| +-------------------------+  +-------------------------+  +-------------------------+ |
| | [Ikon: Percent]         |  | [Ikon: Clock]           |  | [Ikon: Truck]           | |
| | Down Payment (DP) 20%   |  | Estimasi PO Transparan  |  | Gratis Ongkir Padang    | |
| | Cukup DP 20% tanda jadi |  | Rajutan ~1 bulan,       |  | Wilayah Padang bebas    | |
| | komitmen pre-order.     |  | aksesoris 1-2 minggu.   |  | ongkir, luar Padang kurir| |
| +-------------------------+  +-------------------------+  +-------------------------+ |
|                                                                                       |
+---------------------------------------------------------------------------------------+
|                                                                                       |
| SEKSI FAQ ACCORDION TABLET (py-12 px-6):                                              |
| [H1 md:text-3xl: Pertanyaan yang Sering Diajukan]                                     |
| [Sub md:text-base: Temukan jawaban cepat mengenai pemesanan, kustomisasi, & ongkir]   |
|                                                                                       |
| +-----------------------------------------------------------------------------------+ |
| | [HelpCircle] Berapa lama estimasi waktu pengerjaan untuk rajutan custom?     [-]  | |
| | Pengerjaan rajutan handmade berkisar antara 30 hari (1 bulan) tergantung tingkat  | |
| | kerumitan motif dan antrean. Aksesoris atau souvenir berkisar 1-2 minggu.         | |
| +-----------------------------------------------------------------------------------+ |
| +-----------------------------------------------------------------------------------+ |
| | [HelpCircle] Bagaimana ketentuan pembayaran Down Payment (DP) 20%?           [+]  | |
| +-----------------------------------------------------------------------------------+ |
| +-----------------------------------------------------------------------------------+ |
| | [HelpCircle] Apakah pengiriman di Kota Padang benar-benar Gratis Ongkir?     [+]  | |
| +-----------------------------------------------------------------------------------+ |
| +-----------------------------------------------------------------------------------+ |
| | [HelpCircle] Bisakah saya memesan rajutan dengan model/foto dari Pinterest?  [+]  | |
| +-----------------------------------------------------------------------------------+ |
|                                                                                       |
+---------------------------------------------------------------------------------------+
|                                                                                       |
| TESTIMONI PELANGGAN TABLET (Carousel 2-Kartu Berdampingan):                           |
| [< Panah Prev]                                                        [Panah Next >]  |
| +--------------------------------------+  +--------------------------------------+    |
| | [Avatar 44px] Rina S. (Kota Padang)  |  | [Avatar 44px] Maya (Bukittinggi)     |    |
| | [Rating: 5 Bintang]                  |  | [Rating: 5 Bintang]                  |    |
| | "Tas rajutnya rapi sekali dan warna  |  | "Souvenir gantungan kunci rajutnya   |    |
| | pastelnya manis banget. Suka!"       |  | sangat disukai tamu undangan."       |    |
| | Tag: [Tas Selempang Pastel]          |  | Tag: [Gantungan Kunci Souvenir]      |    |
| +--------------------------------------+  +--------------------------------------+    |
|                                    (o) ( ) ( ) ( )                                    |
|                                                                                       |
+---------------------------------------------------------------------------------------+
|                                                                                       |
| WORKSHOP & PETA LOKASI TABLET (Layout Proporsional 2 Kolom, Rasio 40:60):             |
| SISI KIRI (Info Panel, Lebar 40%):               SISI KANAN (Frame Peta, Lebar 60%):  |
| [H3: Workshop Shafina Craft Padang]              +----------------------------------+ |
| [MapPin] Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Padang      |                                  | |
| [ Tombol: Salin Alamat Workshop ]                | Google Maps Interactive Frame    | |
| [Clock] Senin - Sabtu: 09.00 - 17.00 WIB         | Aspect 16:9, rounded-3xl         | |
| [Info] Patokan: Dekat Simpang Alai               | (Tinggi ~340px)                  | |
| [ Tombol: Buka Petunjuk di Google Maps ]         +----------------------------------+ |
|                                                                                       |
+---------------------------------------------------------------------------------------+
| FOOTER TABLET (py-8 px-6): Kolom Profil Usaha | Navigasi Cepat | Sosmed | Hak Cipta   |
+---------------------------------------------------------------------------------------+
| [FAB WA Melayang] (fixed bottom-5 right-5, w-14 h-14)                                 |
+---------------------------------------------------------------------------------------+
```

---

### 2.3.1. Modal Pemesanan Tablet (*Centered Dialog Modal 2-Mode*)

Pada tablet, modal tampil melayang di tengah layar (*centered dialog*) berlatar putih bersih dengan rounded-3xl dan backdrop blur:

```text
+-----------------------------------------------------------------------+
| [Tutup X]               Rincian Pemesanan Produk                      |
+-----------------------------------------------------------------------+
| TAB PILIHAN:  [ (o) Beli Standar (Ready) ]  [ ( ) Kustomisasi (PO) ]  |
+-----------------------------------------------------------------------+
| SISI KIRI (Info Produk):             SISI KANAN (Kalkulator & Form):  |
| [Foto Produk 140x140 rounded-2xl]    Jumlah Pesanan:  [ - ]  1  [ + ] |
| Tas Rajut Pastel Selempang           -------------------------------- |
| Kategori: Rajutan                    Wilayah Pengiriman:              |
| Harga   : Rp 150.000                 (*) Kota Padang  ( ) Luar Padang |
| Status  : [ Ready / PO ]             [Banner: Gratis Ongkir Padang]   |
+-----------------------------------------------------------------------+
| (Bila Memilih Tab Kustomisasi Produk - Pre-Order):                    |
| [Clock] Estimasi PO: 30 Hari (1 Bulan)                                |
| Pilihan Warna: (o) Dusty Pink  (*) Sage Green  ( ) Custom: [.......]  |
| Inisial Nama : [ Huruf 'N'                                          ] |
| Catatan Khusus: [ Tali tolong diperpanjang 10cm, tambah kancing magnet]|
+-----------------------------------------------------------------------+
| RINCIAN BIAYA & SKEMA PEMBAYARAN:                                     |
| -> Jika Beli Ready: Total Lunas 100%: Rp 150.000 (TIDAK ADA DP)       |
| -> Jika Kustom PO : Total Rp 150.000 | DP 20%: Rp 30.000 | Sisa 120rb |
|                                                                       |
| Rekening Transfer Resmi: Bank BCA 1234567890 a.n. Shafina Craft       |
| [ Tombol: Salin Rekening ]                                            |
+-----------------------------------------------------------------------+
| [ Tombol Penuh: Lanjutkan Pemesanan ke WhatsApp ]                     |
+-----------------------------------------------------------------------+
```

---

### 2.4. Tampilan Layar Desktop (Viewport >= 1024px, Breakpoint `lg:` & `xl:`)

```text
+-------------------------------------------------------------------------------------------------+
| [LOGO Shafina Craft]   Beranda   Katalog   Galeri   Ketentuan   Tentang   [Custom] [Tas Belanja] |  <- Navbar Desktop (Opsi A)
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
| HERO SECTION (2-Kolom Asimetris, Rasio 55:45):                                                  |
| SISI KIRI (Col-span 7):                          SISI KANAN (Col-span 5):                       |
| [Display H1: Kriya & Rajutan Handmade            +--------------------------------------------+ |
|  Cantik Khas Kota Padang]                        | [Showcase Foto Produk Unggulan 4:3]        | |
| [Body Subtitle 18px deskripsi karya kriya]       | Tas Rajut Pastel     [ PO ~1 Bulan ]       | |
| (v) Gratis Ongkir Padang   (v) DP Mulai 20%      +--------------------------------------------+ |
| [ Jelajahi Katalog ]   [ Konsultasi Custom ]     | Floating Card: [Truck] Padang Free Ongkir  | |
|                                                  | Floating Card: [Heart] 100% Handcrafted    | |
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
| KATALOG SECTION (Header Bersih di Tengah):                                                      |
| [H1: Katalog Produk & Kreasi Custom]                                                            |
| [Sub: Pilih ready stock pengiriman cepat atau pesan kreasi kustom Anda]                         |
|                                                                                                 |
| Kolom Pencarian Cepat (Real-time Instant Search, max-w-xl mx-auto):                             |
| [Search] Cari produk kriya atau rajutan pilihan Anda...                          [Ikon: Search] |
|                                                                                                 |
| Filter Kategori (Wrapping flex pills di tengah) + Filter Tipe (Ready / PO)                      |
|                                                                                                 |
| Bilah Kontrol Ringkasan Hasil & Pengurutan Produk:                                              |
| [Menampilkan 12 dari 18 karya kriya]                       [Ikon: ArrowUpDown] Urutkan: [Terbaru v]|
|                                                                                                 |
| Grid Produk (4 Kolom, grid-cols-4 gap-6):                                                       |
| +------------------+  +------------------+  +------------------+  +------------------+          |
| | [Card Produk 1]  |  | [Card Produk 2]  |  | [Card Produk 3]  |  | [Card Produk 4]  |          |
| | Foto 1:1         |  | Foto 1:1         |  | Foto 1:1         |  | Foto 1:1         |          |
| | Ready Stock      |  | PO Rajutan 30 hr |  | PO Aksesoris 14hr|  | Ready Stock      |          |
| | [Terfavorit]     |  |                  |  |                  |  |                  |          |
| | Rp 45.000        |  | Mulai Rp 160.000 |  | Rp 25.000        |  | Rp 75.000        |          |
| | [Pesan Sekarang] |  | [Pesan Sekarang] |  | [Pesan Sekarang] |  | [Pesan Sekarang] |          |
| +------------------+  +------------------+  +------------------+  +------------------+          |
|                                                                                                 |
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
| KETENTUAN PEMESANAN (3 Kolom Berdampingan):                                                     |
| +--------------------------+  +--------------------------+  +--------------------------+        |
| | [Percent] DP 20% PO      |  | [Clock] Estimasi Durasi  |  | [Truck] Free Ongkir      |        |
| | Khusus pesanan custom    |  | Rajutan 1 bulan,         |  | Gratis ongkos kirim      |        |
| | dengan komitmen DP 20%.  |  | aksesoris 1-2 minggu.    |  | wilayah Kota Padang.     |        |
| +--------------------------+  +--------------------------+  +--------------------------+        |
|                                                                                                 |
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
| SEKSI FAQ ACCORDION DESKTOP (Maksimal 896px di Tengah, max-w-4xl mx-auto py-12):                |
| [H1 lg:text-4xl: Pertanyaan yang Sering Diajukan]                                               |
| [Sub lg:text-lg: Temukan jawaban cepat seputar pemesanan, DP kustomisasi, dan pengiriman kami]  |
|                                                                                                 |
| +---------------------------------------------------------------------------------------------+ |
| | [HelpCircle] Berapa lama estimasi waktu pengerjaan untuk rajutan custom?               [-]  | |
| | Pengerjaan rajutan handmade membutuhkan waktu standar 30 hari (1 bulan) karena dikerjakan   | |
| | manual dengan ketelitian tinggi. Produk aksesoris & souvenir membutuhkan waktu 1-2 minggu.  | |
| +---------------------------------------------------------------------------------------------+ |
| +---------------------------------------------------------------------------------------------+ |
| | [HelpCircle] Bagaimana ketentuan pembayaran Down Payment (DP) 20%?                     [+]  | |
| +---------------------------------------------------------------------------------------------+ |
| +---------------------------------------------------------------------------------------------+ |
| | [HelpCircle] Apakah pengiriman di Kota Padang benar-benar Gratis Ongkir?               [+]  | |
| +---------------------------------------------------------------------------------------------+ |
| +---------------------------------------------------------------------------------------------+ |
| | [HelpCircle] Bisakah saya memesan rajutan dengan model/foto dari Pinterest?            [+]  | |
| +---------------------------------------------------------------------------------------------+ |
|                                                                                                 |
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
| TESTIMONI SLIDE CAROUSEL (3 Kartu per Tampilan):                                                |
| [< Tombol Panah Prev]                                                    [Tombol Panah Next >]  |
| +--------------------------+  +--------------------------+  +--------------------------+        |
| | [Card Testimoni 1]       |  | [Card Testimoni 2]       |  | [Card Testimoni 3]       |        |
| | Rina S. (Padang)         |  | Maya (Bukittinggi)       |  | Dewi (Jakarta)           |        |
| | Rating: 5 Bintang        |  | Rating: 5 Bintang        |  | Rating: 5 Bintang        |        |
| | "Rajutan rapi & cantik!" |  | "Souvenir sangat rapi."  |  | "Pengiriman aman eksp!"  |        |
| +--------------------------+  +--------------------------+  +--------------------------+        |
|                                       (o) ( ) ( ) ( )                                           |
|                                                                                                 |
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
| WORKSHOP & GOOGLE MAPS (Grid 2 Kolom Asimetris, Rasio 38:62):                                   |
| SISI KIRI (Info Panel, col-span-5):              SISI KANAN (Frame Peta, col-span-7):           |
| [H3: Workshop Shafina Craft Padang]              +--------------------------------------------+ |
| [MapPin] Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam       |                                            | |
| [ Tombol: Salin Alamat Workshop ]                |  Google Maps Interactive Frame Embed       | |
| [Clock] Senin - Sabtu: 09.00 - 17.00 WIB         |  (Tinggi 380px, rounded-3xl, shadow)       | |
| [Info] Patokan: Dekat Simpang Alai               |                                            | |
| [ Tombol: Buka Petunjuk di Google Maps ]         +--------------------------------------------+ |
|                                                                                                 |
+-------------------------------------------------------------------------------------------------+
| FOOTER: Kolom Profil Usaha | Tautan Navigasi | Tautan Media Sosial | Hak Cipta                  |
+-------------------------------------------------------------------------------------------------+
```

---

### 2.5. Skematik Wireframe Halaman Galeri Karya (/galeri) - Masonry Feed & Lightbox Interaktif

```text
+-------------------------------------------------------------+
| [LOGO Shafina Craft]                      [Tas (2)] [Menu =]|  <- Navbar Sticky
+-------------------------------------------------------------+
|                                                             |
| HEADER HALAMAN (py-6 px-4, Header Bersih Tanpa Badge Redundan)|
| [H1: Galeri Karya]                                          |
| [Sub: Karya buatan tangan kami: koleksi katalog dan pesanan |
|  custom pelanggan...]                                       |
| Isi = foto pesanan custom (gallery_items) lebih dulu, ubin  |
| berketerangan "Pesanan custom · Kategori", lalu foto katalog|
|                                                             |
| FILTER PILLS KATEGORI HORIZONTAL:                           |
| [ (o) Semua Karya (18) ] [ Rajutan (8) ] [ Aksesoris (6) ]  |
|                                                             |
| BILAH RINGKASAN HASIL GALERI:                               |
| [Menampilkan 18 dari 18 karya inspirasi]  [Ketuk perbesar]  |
|                                                             |
| FEED MASONRY ALA PINTEREST (2 Kolom HP / 3 Tablet / 4 PC):  |
| +-------------------------+   +-------------------------+   |
| | [Foto Portrait 3:4]     |   | [Foto Square 1:1]       |   |
| | Tas Selempang Pastel    |   | Gantungan Bunga Daisy   |   |
| | (Hover: Overlay Gelap)  |   | (Hover: Overlay Gelap)  |   |
| +-------------------------+   +-------------------------+   |
| +-------------------------+   +-------------------------+   |
| | [Foto Square 1:1]       |   | [Foto Portrait 4:5]     |   |
| | Dompet Koin Rajutan     |   | Buket Bunga Crochet     |   |
| +-------------------------+   +-------------------------+   |
|                                                             |
| BANNER KONSULTASI CUSTOM BEBAS (rounded-3xl, bg-[#FAF6F7]): |
| [Sparkles] Punya Model Impian Sendiri dari Pinterest / IG?  |
| [ Tombol: Unggah Foto Referensi ]                           |
|                                                             |
| BANNER JEMBATAN SILANG KE KATALOG (rounded-3xl, bg-white):  |
| Cari Produk Siap Kirim Hari Ini atau Ingin Cek Harga Pasti? |
| [ Tombol: Kunjungi Katalog Belanja -> ]                     |
|                                                             |
+-------------------------------------------------------------+
| LIGHTBOX PREVIEW MODAL (Saat Foto Diklik):                  |
| +---------------------------------------------------------+ |
| | [Kategori: Rajutan]       Foto 3 dari 18       [Tutup X]| |
| |---------------------------------------------------------| |
| | [< Panah Prev]   [Foto Resolusi Tinggi]   [Panah Next >]| |
| |                  (Rasio Proporsional)                   | |
| |---------------------------------------------------------| |
| | [H3: Tas Rajut Bunga Pastel Selempang]                  | |
| | Deskripsi rajutan katun halus, serat awet ramah kulit.  | |
| | [Harga: Mulai Rp 150.000]                               | |
| | [ Buka di Katalog -> ]   [ Pesan Model Ini (WhatsApp) ] | |
| +---------------------------------------------------------+ |
+-------------------------------------------------------------+
| FOOTER STUDIO                                               |
+-------------------------------------------------------------+
```

---

### 2.6. Skematik Wireframe Halaman Ketentuan (/ketentuan) - Mobile-First

```text
+-------------------------------------------------------------+
| [LOGO Shafina Craft]                      [Tas (2)] [Menu =]|  <- Navbar Sticky
+-------------------------------------------------------------+
|                                                             |
| HEADER HALAMAN (py-6 px-4, Header Bersih Tanpa Badge Redundan)|
| [H1: Ketentuan & Panduan Pemesanan]                         |
| [Sub: Transparansi durasi pengerjaan kriya rajutan handmade,|
|  skema komitmen DP 20%, dan kemudahan pengiriman Padang/luar]|
|                                                             |
| 3 KARTU KETENTUAN INTI (Tanpa Pembungkus Ganda):            |
| +---------------------------------------------------------+ |
| | [Clock] Estimasi Durasi Pengerjaan                      | |
| | - Rajutan Handmade: ~30 hari (1 bulan)                  | |
| | - Aksesoris & Souvenir: ~1-2 minggu                     | |
| +---------------------------------------------------------+ |
| +---------------------------------------------------------+ |
| | [CreditCard] Skema Pembayaran Transparan                | |
| | - Ready Stock: Lunas 100% di awal tanpa DP              | |
| | - Pre-Order (PO): Wajib DP minimal 20% (sisa 80% siap)  | |
| +---------------------------------------------------------+ |
| +---------------------------------------------------------+ |
| | [Truck] Pengiriman Ramah Wilayah                        | |
| | - Kota Padang: GRATIS ONGKIR / Ambil di Workshop Alai   | |
| | - Luar Padang: Ekspedisi (JNE/J&T/SiCepat)              | |
| +---------------------------------------------------------+ |
|                                                             |
| SEKSI TANYA JAWAB DINAMIS (FAQ) (rounded-3xl, p-6, border): |
| [H2: Pertanyaan yang Sering Diajukan]                       |
| [Sub: Temukan jawaban cepat seputar pemesanan & DP]         |
|                                                             |
| Accordion Fokus Tunggal (Single-Expand, Spring Physics):    |
| [v] Berapa lama estimasi waktu pengerjaan untuk rajutan?    |
|     (Penjelasan durasi ~30 hari rajutan & ~14 hr aksesoris) |
| [>] Bagaimana ketentuan pembayaran Down Payment (DP) 20%?   |
| [>] Apakah pengiriman di Kota Padang benar-benar Gratis?    |
|                                                             |
| BANNER BANTUAN AKSI GANDA (rounded-3xl, bg-[#FAF6F7]):      |
| [MessageCircle] Masih Ada Hal yang Ingin Ditanyakan?        |
| [Sub: Konsultasikan kebutuhan Anda langsung dgn pengrajin]  |
| [ Tombol: Lihat Katalog ]   [ Tombol: Tanya via WhatsApp ]  |
|                                                             |
+-------------------------------------------------------------+
| FOOTER STUDIO                                               |
+-------------------------------------------------------------+
```

---

### 2.7. Skematik Wireframe Halaman Tentang Kami & Workshop Studio (/tentang) - Mobile-First

```text
+-------------------------------------------------------------+
| [LOGO Shafina Craft]                      [Tas (2)] [Menu =]|  <- Navbar Sticky
+-------------------------------------------------------------+
|                                                             |
| HEADER HALAMAN (pt-24 pb-12 px-4, Header Bersih)            |
| [H1: Tentang Shafina Craft]                                 |
| [Sub: Kisah dedikasi merajut kehangatan simpul demi simpul  |
|  dari sudut Kota Padang, kriya rajut dan aksesoris personal]|
|                                                             |
| SEKSI KISAH, TIMELINE & 3 PILAR (bg-white, border-y, py-12):|
| - Narasi Dedikasi Pengrajin & Kutipan Artisanal             |
|                                                             |
| - Milestones Timeline Perjalanan Usaha (Grid 3 Langkah):    |
|   1. [2021] Cinta Simpul Tangan (Hobi rumahan kriya rajut)  |
|   2. [2023] Hadirnya Studio Padang (Membuka workshop fisik) |
|   3. [Sekarang] Menemani Cerita se-Indonesia (Ribuan karya) |
|                                                             |
| - 3 Pilar Nilai Kriya (rounded-2xl, p-5, bg-soft-pastel):   |
|   1. [HeartHandshake] 100% Buatan Tangan Teliti             |
|   2. [Palette] Personalisasi Penuh Makna                    |
|   3. [Sparkles] Kearifan Kriya Padang                       |
|                                                             |
| WORKSHOP FISIK & PETA PADANG (LocationMapSection, py-12):   |
| +---------------------------------------------------------+ |
| | [MapPin] Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Padang 25176  | |
| | [Clock] Jam Buka: Senin - Sabtu: 09.00 - 17.00 WIB      | |
| | [Navigation] Opsi Gratis Ambil Sendiri (Self Pick-up)   | |
| |                                                         | |
| | 3 Tombol Aksi Terpadu:                                  | |
| | [Salin Alamat] [Buka Google Maps] [Janji Temu via WA]   | |
| |                                                         | |
| | Frame Peta Embed Google Maps Interaktif (aspect-video)  | |
| +---------------------------------------------------------+ |
|                                                             |
| BANNER AKSI GANDA JEMBATAN KONVERSI (CTA, py-12):           |
| [H2: Tertarik Memiliki Karya Rajutan Tangan Kami?]          |
| [Sub: Jelajahi etalase atau konsultasikan rajutan kustom]   |
| [ Tombol: Buka Katalog Belanja ] [ Konsultasi Desain ]      |
|                                                             |
+-------------------------------------------------------------+
| FOOTER STUDIO                                               |
+-------------------------------------------------------------+
```

---

## 3. Skematik Wireframe Dashboard Admin

### 3.1. Halaman Login Admin (AdminLoginPage.jsx) - Mobile, Tablet & Desktop

Halaman masuk admin privat (`/admin/login`) dirancang terpusat (*centered card*) dengan dukungan autentikasi ganda (Google OAuth & Email/Password) serta estetika pastel lembut:

#### A. Tampilan Mobile (< 768px):
```text
+-------------------------------------------------------------+
|                                                             |
|  +-------------------------------------------------------+  |
|  | [Ikon Kunci / Lock]                                   |  |
|  | Masuk Admin Shafina                                   |  |
|  | Portal pengelola katalog, ulasan, FAQ & info usaha.   |  |
|  |                                                       |  |
|  | [ G  Tombol Penuh: Masuk dengan Google ] (h-12)       |  |
|  |                                                       |  |
|  | --------- atau masuk dengan email ---------           |  |
|  |                                                       |  |
|  | Email Admin:                                          |  |
|  | [ [Mail] admin@shafinacraft.com                     ] |  |
|  |                                                       |  |
|  | Kata Sandi:                                           |  |
|  | [ [Key] ****************                           ] |  |
|  |                                                       |  |
|  | [ Tombol Penuh: Masuk ke Dashboard ] (bg-primary-500) |  |
|  |                                                       |  |
|  | [ < Kembali ke Beranda Publik ]                       |  |
|  +-------------------------------------------------------+  |
|                                                             |
+-------------------------------------------------------------+
```

#### B. Tampilan Tablet & Desktop (>= 768px):
```text
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
|                               +-----------------------------------+                             |
|                               |       [Ikon Kunci / Lock]         |                             |
|                               |       Masuk Admin Shafina         |                             |
|                               |  Portal pengelola kriya & rajutan |                             |
|                               |                                   |                             |
|                               | [ G  Masuk dengan Google (OAuth)] |                             |
|                               |                                   |                             |
|                               |  ----- atau masuk dengan email ----|                             |
|                               |                                   |                             |
|                               | Email Admin:                      |                             |
|                               | [ [Mail] admin@shafinacraft.com ] |                             |
|                               |                                   |                             |
|                               | Kata Sandi:                       |                             |
|                               | [ [Key] **********************  ] |                             |
|                               |                                   |                             |
|                               | [ Masuk ke Dashboard Admin      ] |                             |
|                               |                                   |                             |
|                               |   [ < Kembali ke Katalog Publik ] |                             |
|                               +-----------------------------------+                             |
|                                                                                                 |
+-------------------------------------------------------------------------------------------------+
```

---

### 3.2. Dashboard Admin pada Ponsel (Mobile-First Thumb-Friendly)

```text
+-------------------------------------------------------------+
| Shafina Craft                                               |
| Katalog Produk   (nama halaman aktif; tanpa tombol Keluar)  |
+-------------------------------------------------------------+
| Ringkasan Usaha:                                            |
| [Total: 18 Produk]  [Ready: 8]  [PO: 10]  [Testimoni: 12]   |
+-------------------------------------------------------------+
| [ + Tombol Besar: Tambah Produk Baru ] (h-12, thumb-friendly)|
+-------------------------------------------------------------+
| Daftar Produk (Card-based Layout untuk Mobile):             |
| +---------------------------------------------------------+ |
| | [Thumbnail 64x64] Tas Selempang Rajut                   | |
| | Harga: Rp 150.000  |  Status: [ PO Rajutan (30 Hari) ]  | |
| | [ Edit Harga ]    [ Toggle Ready/PO ]    [ Hapus ]      | |
| +---------------------------------------------------------+ |
| +---------------------------------------------------------+ |
| | [Thumbnail 64x64] Gantungan Kunci Bunga                 | |
| | Harga: Rp 25.000   |  Status: [ Ready Stock ]           | |
| | [ Edit Harga ]    [ Toggle Ready/PO ]    [ Hapus ]      | |
| +---------------------------------------------------------+ |
+-------------------------------------------------------------+
| NAVIGASI BAWAH (4 tab, min-h-14, label utuh text-xs):       |
| [Produk]   [Galeri]   [Ulasan (2)]   [Lainnya]              |
+-------------------------------------------------------------+

Ketuk "Lainnya" -> lembar bawah (AdminMoreSheet, rounded-t-3xl):
+-------------------------------------------------------------+
|                     ---- (pegangan)                         |
| Menu lainnya                                          [X]   |
| [ikon] Kategori Produk                                 >    |
|        Kategori, jenis produk & lama PO                     |
| [ikon] Tanya Jawab FAQ                                 >    |
| [ikon] Pengaturan Usaha                                >    |
| ----------------------------------------------------------- |
| [ikon] Lihat Etalase                            tab baru    |
| [ikon] Keluar   (merah)                                     |
| Masuk sebagai admin@email.com                               |
+-------------------------------------------------------------+
Tab "Lainnya" tampil aktif bila halaman saat ini Kategori/FAQ/Pengaturan.
Tablet & desktop tetap menampilkan 6 menu (strip tab / sidebar).
```

---

### 3.3. Dashboard Admin pada Layar Tablet (Viewport 768px - 1023px, Breakpoint `md:`)

Pada tablet, dashboard menyajikan ringkasan metrik dalam 4 kartu horizontal dan tabel manajemen produk yang lebih komprehensif:

```text
+---------------------------------------------------------------------------------------+
| [LOGO Admin Shafina Craft]          [Katalog] [Testimoni] [FAQ] [Pengaturan]  [Keluar] |
+---------------------------------------------------------------------------------------+
| Ringkasan Usaha:                                                                      |
| +------------------+  +------------------+  +------------------+  +-----------------+ |
| | Total Produk: 18 |  | Ready Stock: 8   |  | Pre-Order: 10    |  | Testimoni: 12   | |
| +------------------+  +------------------+  +------------------+  +-----------------+ |
|                                                                                       |
| [ + Tombol: Tambah Produk Kriya Baru ]         [ Filter Kategori: Semua v ]           |
|                                                                                       |
| Tabel Manajemen Produk (md:block):                                                    |
| +---------+------------------------+-----------+------------+------------+----------+ |
| | Foto    | Nama Produk            | Kategori  | Harga      | Status     | Aksi     | |
| +---------+------------------------+-----------+------------+------------+----------+ |
| | [64x64] | Tas Selempang Pastel   | Rajutan   | Rp 150.000 | PO (30 hr) | [Edit][X]| |
| | [64x64] | Gantungan Kunci Bunga  | Aksesoris | Rp  25.000 | Ready      | [Edit][X]| |
| | [64x64] | Souvenir Dompet Rajut  | Souvenir  | Rp  35.000 | PO (14 hr) | [Edit][X]| |
| +---------+------------------------+-----------+------------+------------+----------+ |
+---------------------------------------------------------------------------------------+
```

---

### 3.4. Form Tambah / Edit Produk Mobile & Tablet

```text
+-------------------------------------------------------------+
| [ < Kembali ] Tambah Produk Kriya Baru                      |
+-------------------------------------------------------------+
| Upload Foto Produk (Langsung Kamera / Galeri HP):           |
| +---------------------------------------------------------+ |
| | [ Ikon: Kamera/Upload ]                                 | |
| | Ketuk untuk memilih foto dari galeri HP                 | |
| | (Otomatis kompresi WebP hemat data)                     | |
| +---------------------------------------------------------+ |
| Nama Produk     : [ Misal: Dompet Koin Rajut Pastel       ] |
| Kategori Produk : ( ) Souvenir   ( ) Aksesoris   (*) Rajutan|
| Status Barang   : (*) Pre-Order (PO)    ( ) Ready Stock     |
| Durasi PO       : [ 30 ] Hari (Bisa diubah)                 |
| Harga Produk    : [ Rp 45.000                             ] |
| Centang         : [x] Tampilkan label "Mulai dari Rp..."    |
| Deskripsi       : [ Rajutan handmade dengan benang katun..] |
+-------------------------------------------------------------+
| [ Tombol Penuh: Simpan & Publikasikan Produk ]              |
+-------------------------------------------------------------+
```

---

### 3.5. Dashboard Admin pada Layar Desktop (Viewport >= 1024px, Fixed Sidebar 260px)

```text
+-------------------------------------------------------------------------------------------------+
| SIDEBAR (260px):           | HEADER ATAS: Dashboard Pengelola Toko         [Profil Admin][Keluar]|
| [LOGO Shafina Craft Admin] |---------------------------------------------------------------------|
|                            | METRIK USAHA:                                                       |
| [Katalog Produk] (Aktif)   | [Total Produk: 18]   [Ready: 8]   [Pre-Order: 10]   [Testimoni: 12]     |
| [Manajemen Testimoni]      |---------------------------------------------------------------------|
| [Manajemen FAQ]            | [ + Tambah Produk Baru ]    [ Cari Produk... ]  [ Filter Kategori v ]|
| [Pengaturan Usaha & DP]    |                                                                     |
|                            | TABEL PRODUK LENGKAP:                                               |
| Status Toko:               | Foto   | Nama Produk          | Kategori  | Harga       | Status    | Aks|
| (*) Buka (Menerima Pesanan)| [80x80]| Tas Selempang Pastel | Rajutan   | Rp 150.000  | PO (30 hr)| .. |
| Versi: 2.0 (Supabase RLS)  | [80x80]| Gantungan Kunci Bunga| Aksesoris | Rp  25.000  | Ready Stk | .. |
+----------------------------+---------------------------------------------------------------------+
```

---

### 3.6. Manajemen FAQ Admin (AdminFaqsPage.jsx) - Mobile & Desktop

#### A. Tampilan Mobile (< 768px):
```text
+-------------------------------------------------------------+
| FAQ                                  [Muat ulang] [+ Tambah FAQ] |
| 3 FAQ aktif teratas tampil di Beranda; semuanya di Ketentuan |
+-------------------------------------------------------------+
| [Cari pertanyaan atau jawaban                             ] |
+-------------------------------------------------------------+
| +---------------------------------------------------------+ |
| | [Tampil di Beranda]                                     | |
| | Berapa lama estimasi pengerjaan rajutan custom?         | |
| | Pengerjaan rajutan handmade membutuhkan waktu sesuai    | |
| | jenis produk... (2 baris)  > Baca jawaban lengkap       | |
| | [Naik][Turun]        [Sembunyikan] [Edit] [Hapus]       | |
| +---------------------------------------------------------+ |
| +---------------------------------------------------------+ |
| | [Disembunyikan]   (latar abu lembut)                    | |
| | Bagaimana ketentuan Down Payment (DP) 20%?              | |
| | [Naik][Turun]          [Tampilkan] [Edit] [Hapus]       | |
| +---------------------------------------------------------+ |
| Semua tombol min 44x44px. Urutan tidak diketik manual.      |
| Tombol Naik/Turun nonaktif selama pencarian.                |
+-------------------------------------------------------------+
| [Toast] FAQ disembunyikan dari situs.        [Urungkan] [X] |
+-------------------------------------------------------------+
```

#### B. Tampilan Tablet & Desktop (>= 768px):
```text
+---------------------------------------------------------------------------------------+
| SIDEBAR (lg) / NAV BERTUMPUK (md) : Produk  Kategori  Ulasan [2]  FAQ  Pengaturan     |
+---------------------------------------------------------------------------------------+
| FAQ                                                   [Muat ulang] [ + Tambah FAQ ]   |
+---------------------------------------------------------------------------------------+
| Daftar kartu satu kolom yang sama dengan mobile (lebih lebar), tanpa kolom nomor urut. |
+---------------------------------------------------------------------------------------+
```

#### C. Modal Form Tambah / Edit FAQ (FaqModal.jsx):
```text
+-------------------------------------------------------------+
| Tambah FAQ                                         [Tutup X] |
+-------------------------------------------------------------+
| Pertanyaan                                                  |
| [ Contoh: Berapa DP untuk pesanan custom?                 ] |
| Jawaban                                                     |
| [ Tulis jawaban singkat dan ramah.                        ] |
| [x] Tampilkan di situs                                      |
+-------------------------------------------------------------+
| (menempel di bawah)                       [ Simpan FAQ ]    |
+-------------------------------------------------------------+
| FAQ baru otomatis diletakkan di urutan terakhir.            |
| Menutup modal dengan isian berubah -> "Buang perubahan?"    |
+-------------------------------------------------------------+
```

---

### 3.7. Pengaturan Usaha & Landing Page 4-Tab (AdminSettingsPage.jsx)
```text
+---------------------------------------------------------------------------------------+
| HEADER: Pengaturan Usaha & Landing Page                                               |
+---------------------------------------------------------------------------------------+
| TAB MENU: [1. Beranda & Seksi] [2. Navbar & Footer] [3. Workshop & Kontak] [4. Aturan]|
+---------------------------------------------------------------------------------------+
| TAB 1: HERO & SEKSI BERANDA                                                           |
| Judul utama         : [ Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita   ] |
| Kalimat pengantar   : [ Studio kerajinan tangan khas Kota Padang...                 ] |
| Teks tombol 1 & 2   : [ Jelajahi Koleksi   ]   [ Konsultasi Desain Custom            ] |
| Foto slide          : [ + Tambah Slide ] -> [Pilih dari Katalog] [Unggah Foto],        |
|                       Keterangan foto, Label pojok (opsional)                          |
|                       Pilih dari Katalog -> dialog cari + grid foto produk (2/3/4 kolom) |
|                       Hapus slide -> dialog konfirmasi, berlaku setelah Simpan         |
| Judul Seksi-Seksi   : Koleksi Pilihan, Ulasan Pelanggan, Cara Pesan, FAQ, Workshop    |
|                       tiap seksi: label "Judul seksi" [input] + "Deskripsi singkat" [3 baris] |
+---------------------------------------------------------------------------------------+
| TAB 2: NAVBAR & FOOTER                                                                |
| Brand & Slogan      : [ Shafina Craft               ] [ Kriya & Rajutan Padang      ] |
| Banner Promo Atas   : [x] Aktif  [ Gratis Ongkos Kirim untuk Seluruh Wilayah Padang!] |
| Medsos Resmi        : [ Instagram URL ] [ TikTok URL ] [ Facebook URL ]               |
+---------------------------------------------------------------------------------------+
| TAB 3: WORKSHOP & KONTAK PADANG (100% DINAMIS)                                        |
| Alamat Lengkap      : [ Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, ...         ] |
| Nomor WhatsApp      : [ 0812-xxxx-xxxx ]  Pratinjau: +62 812-...  [Uji tautan]        |
| Google Maps         : [ Tautan Bagikan Maps ]  [ Kode "Sematkan peta" ] (divalidasi)  |
+---------------------------------------------------------------------------------------+
| TAB 4: ATURAN PRE-ORDER & REKENING BANK                                               |
| Mode katalog        : ( Campuran ) ( Toko ) ( Galeri )  + penjelasan singkat tiap mode |
| DP Pre-Order        : 20% (aturan tetap usaha, tidak dapat diubah)                    |
| PO per kategori     : satu isian per kategori dari menu Kategori, misal               |
|                       Rajutan [ 30 hari ]  Aksesoris [ 14 hari ]  Bros [ 7 hari ] ... |
| Rekening Transfer   : [ + Tambah Rekening ] -> Bank, Nomor, Atas Nama, [Hapus 44px]   |
+---------------------------------------------------------------------------------------+
| BAR SIMPAN MENEMPEL (di atas bottom nav HP): status "Tersimpan ke server 10.24" /      |
| "Ada perubahan belum disimpan"                              [ Simpan Perubahan ]      |
| Hasil simpan / kesalahan isian tampil sebagai toast admin (bukan banner di atas).      |
| Menutup tab peramban saat ada perubahan -> peringatan bawaan peramban.                 |
+---------------------------------------------------------------------------------------+
```

---

### 3.8. Manajemen Kategori & Jenis Produk Multi-Induk (AdminCategoriesPage.jsx)
```text
+---------------------------------------------------------------------------------------+
| HEADER: Kategori                                              [ + Tambah Kategori ]   |
+---------------------------------------------------------------------------------------+
| TAB PILIHAN: [ Kategori (4) ]   [ Jenis Produk (7) ]                                  |
+---------------------------------------------------------------------------------------+
| DAFTAR JENIS PRODUK (Card):                                                           |
| +-----------------------------------------------------------------------------------+ |
| | Bros Rajutan                          PO ~7 hari  ·  dipakai 5 produk             | |
| | Kategori: [ Bros ] [ Rajutan ]                                                    | |
| | [Naik][Turun]                       [Sembunyikan] [Edit] [Hapus]  (semua 44px)    | |
| +-----------------------------------------------------------------------------------+ |
| Slug (/bros-rajutan) & nomor urut tidak ditampilkan; slug dibuat otomatis dari nama   |
| dan hanya bisa diubah di "Pengaturan lanjutan" pada modal.                             |
+---------------------------------------------------------------------------------------+
```

---

### 3.9. Galeri Pesanan Admin (AdminGalleryPage.jsx) - Mobile-First
```text
+-------------------------------------------------------------+
| Galeri Pesanan                  [Muat ulang] [+ Tambah Foto]|
| Tampil di /galeri bersama foto katalog, tidak di /katalog.  |
+-------------------------------------------------------------+
| (kuning) Ada 3 produk yang dulu dicentang "portofolio".     |
|          Pindahkan fotonya ke Galeri?        [ Pindahkan ]  |
+-------------------------------------------------------------+
| +--------------------------+  +--------------------------+  |
| | [Foto 1:1]               |  | [Foto 1:1] [Disembunyikan]| |
| | Souvenir nikah Rina&Andi |  | Bros wisuda 40 pcs       |  |
| | Souvenir                 |  | Bros                     |  |
| | [Naik][Turun]            |  | [Naik][Turun]            |  |
| |          [Edit] [Hapus]  |  |          [Edit] [Hapus]  |  |
| | [     Sembunyikan      ] |  | [      Tampilkan       ] |  |
| +--------------------------+  +--------------------------+  |
+-------------------------------------------------------------+
| MODAL TAMBAH/EDIT: Foto [Unggah] [Pilih dari Katalog],      |
| Judul pesanan, Keterangan (3 baris), Kategori (opsional),   |
| [x] Tampilkan di halaman Galeri        [ Simpan Foto ]      |
+-------------------------------------------------------------+
```

### 3.10. Hero Beranda Tanpa Slide (Kondisi Kosong)
```text
Mobile: Judul -> Subjudul -> Tombol -> 3 keunggulan (tanpa kotak foto).
Desktop: blok teks lebar penuh rata kiri (lg:col-span-9), kolom foto kanan tidak dirender.
Kotak abu-abu hanya tampil selama Pengaturan masih dimuat.
```

---

## 4. Spesifikasi Komponen Tambahan UI/UX

### 4.1. Tombol Melayang WhatsApp (*Floating Action Button / FAB*)
- **Penempatan:** Layar ponsel dan tablet (`fixed bottom-5 right-5 z-40`).
- **Dimensi:** `w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#1EBE5D] transition-all`.
- **Ikon:** `<FaWhatsapp className="w-7 h-7" />` dari `react-icons/fa6`.
- **Animasi Gerak:** Menerapkan efek **denyut mengambang lembut (*subtle floating pulse*)** berulang setiap 3.5 detik (`animate-float-pulse`), dengan perpindahan -4px pada sumbu Y dan pembesaran lembut ke skala 1.04 serta perpendaran bayangan hijau pastel. Animasi otomatis menjeda saat disentuh/hover (`hover:pause`) dan dinonaktifkan saat mode `motion-reduce` aktif.

### 4.2. Tombol Salin Satu-Klik (*One-Click Copy to Clipboard*)
- **Fungsi:** Menyalin nomor rekening toko di modal dan alamat workshop di peta.
- **Interaksi:**
  - Kondisi awal: Tombol dengan label *"Salin"* dan ikon `<Copy className="w-3.5 h-3.5" />`.
  - Setelah diklik: Teks berganti menjadi *"Tersalin!"* dengan ikon `<Check className="w-3.5 h-3.5 text-emerald-600" />` selama 2 detik dengan efek transisi skala lembut.

### 4.3. Skeleton Shimmer Placeholder
- **Fungsi:** Tampilan kartu sementara saat data ditarik dari Supabase.
- **Styling:** `bg-gradient-to-r from-[#FCEBEF]/60 via-white to-[#FCEBEF]/60 animate-pulse rounded-3xl`.

### 4.4. Warm Empty State
- **Fungsi:** Tampilan ramah saat kombinasi filter tidak menghasilkan produk.
- **Isi:** Ikon `<PackageOpen className="w-12 h-12 text-[#E89BA7] mx-auto mb-2" />`, pesan edukatif ramah, dan tombol CTA konsultasi kustom via WhatsApp.

### 4.5. Standarisasi Transisi Gerak Antarmuka (Motion Specifications)
- **Slide-Over Drawer (Keranjang Belanja & Menu Mobile):** Meluncur dari kanan (`translate-x-full` -> `translate-x-0`, durasi 300ms, kurva `--ease-soft-out`) dengan latar belakang backdrop blur melembut (`opacity-0` -> `opacity-100`).
- **Modal Dialog (Pemesanan & Konsultasi Desain):** Transisi zoom membesar dari tengah (`scale-95` -> `scale-100`, durasi 250ms, kurva `--ease-soft-out`) berpadu dengan fade-in.
- **Accordion FAQ:** Pembukaan jawaban melipat halus dengan rotasi ikon panah 180 derajat (`rotate-0` -> `rotate-180`, durasi 250ms).
- **Kartu Produk:** Terangkat lembut 4px saat hover kursor (`hover:-translate-y-1`, durasi 300ms) dengan bayangan modal pastel memikat.
- **Aksesibilitas Reduksi Gerak:** Seluruh efek di atas langsung beralih ke transisi instan tanpa efek gerak bagi pengguna yang mengaktifkan `prefers-reduced-motion`.
