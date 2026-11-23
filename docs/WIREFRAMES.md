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
| [LOGO Shafina Craft]               [Tas (2)] [WA] [Menu =]  |  <- Navbar Sticky (h-14, px-4, Bersih Tanpa Tombol Admin)
+-------------------------------------------------------------+
|                                                             |
| HERO SECTION (py-8 px-4)                                    |
| [Display Headline: Kriya & Rajutan Handmade Cantik Padang]  |
| [Body Subtitle: Ready stock siap kirim & custom pre-order]  |
|                                                             |
| Value Prop Points:                                          |
| (v) Gratis Ongkir Sekitaran Padang                          |
| (v) Minimal DP 20% Khusus Pre-Order                         |
| (v) Bisa Kustom Nama & Warna                                |
|                                                             |
| [ Tombol: Jelajahi Katalog ]   [ Tombol: Konsultasi Custom ]|  <- Stacked Full-Width Buttons
|                                                             |
| Showcase Card (rounded-3xl, aspect-[4/3]):                  |
| +---------------------------------------------------------+ |
| | [Foto Produk Unggulan: Tas Rajut Selempang]             | |
| | Judul: Tas Rajut Pastel          Badge: [ PO ~1 Bulan ] | |
| +---------------------------------------------------------+ |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| KATALOG PRODUK (py-10 px-4, Header Bersih Tanpa Badge)      |
| [H1: Katalog Produk & Kreasi Custom]                        |
| [Sub: Pilih ready stock atau pesan custom sesuai selera]    |
|                                                             |
| [Ikon: Search] Cari tas rajut, bros, gantungan kunci...     |  <- Bilah Pencarian Instan (rounded-full)
|                                                             |
| Filter Kategori (Horizontal Scrollable Pills, flex-nowrap): |
| [Semua Kategori] [Rajutan] [Aksesoris] [Souvenir]  -> swipe |
|                                                             |
| Filter Tipe (Ready vs PO):                                  |
| [ Semua Tipe ]  [ Ready Stock ]  [ Pre-Order (PO) ]         |
|                                                             |
| Grid Produk (2 Kolom Kompak, grid-cols-2 gap-3):            |
| +-------------------------+   +-------------------------+   |
| | [Foto (1:1, rounded-2xl)|   | [Foto (1:1, rounded-2xl)|   |
| | [Ready]   [Terfavorit *]|   | [Badge: PO ~1 Bulan]    |   |
| | Gantungan Kunci Rajut   |   | Tas Jinjing Lilac       |   |
| | Kategori: Aksesoris     |   | Kategori: Rajutan       |   |
| | Rp 35.000 (Lunas)       |   | Mulai Rp 180.000 (PO)   |   |
| | [ Pesan ] [ +Keranjang ]|   | [ Pesan ] [ +Keranjang ]|   |
| +-------------------------+   +-------------------------+   |
|                                                             |
| (Jika Filter Kosong / Empty State):                         |
| +---------------------------------------------------------+ |
| | [Ikon: PackageOpen] Belum ada produk untuk filter ini.  | |
| | Pesan custom kreasi impian Anda via WhatsApp!           | |
| | [ Tombol: Pesan Custom via WhatsApp ]                   | |
| +---------------------------------------------------------+ |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| KETENTUAN PEMESANAN (py-10 px-4, Header Bersih)             |
| [H1: Ketentuan Pemesanan Transparan]                        |
| [Sub: Pelayanan kriya yang jelas, aman, dan memuaskan]      |
|                                                             |
| 3 Kartu Vertikal Stack (rounded-3xl, p-5):                  |
| 1. [Ikon: Percent]  Down Payment (DP) 20%                   |
|    Khusus Pre-Order, cukup DP 20% tanda jadi komitmen.      |
| 2. [Ikon: Clock]    Estimasi PO Berbasis Kategori           |
|    Rajutan ~1 bulan, Souvenir & Aksesoris ~1-2 minggu.      |
| 3. [Ikon: Truck]    Gratis Ongkir Sekitaran Padang          |
|    Padang Gratis Ongkir, luar Padang via kurir ekspedisi.   |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| TANYA JAWAB POPULER / FAQ (py-10 px-4, Header Bersih)       |
| [H1: Pertanyaan yang Sering Diajukan]                       |
| [Sub: Jawaban ringkas seputar kriya rajutan & pesanan]      |
|                                                             |
| 4 Accordion Items (rounded-2xl, p-4, bg-white):             |
| [v] Bagaimana cara mencuci & merawat tas rajut agar awet?   |
|     Cuci lembut dengan tangan dan air dingin, hindari mesin |
|     cuci, dan jemur mendatar di tempat teduh.               |
| [>] Berapa batas waktu transfer DP 20% komitmen antrean?    |
| [>] Apakah pesanan Padang bisa diambil langsung ke workshop?|
| [>] Apakah warna benang bisa berbeda sedikit dari foto?     |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| TESTIMONI PELANGGAN (py-10 px-4, Header Bersih)             |
| [H1: Cerita dari Pembeli Kami]                              |
| [Sub: Ulasan jujur dari pelanggan setia Shafina Craft]      |
|                                                             |
| Interactive Slide Carousel (Scroll Snap, Touch-Swipe):      |
| +------------------------------------+  +-----------------+ |
| | [Avatar] Rina S. (Kota Padang)     |  | [Avatar] Maya   | | <- 1 Card Full
| | [Rating: 5 Bintang]                |  | [Rating: 5 Bint | |    + 20% Preview
| | "Tas rajutnya rapi sekali dan      |  | "Souvenir gant  | |    Intipan
| | warnanya pastel manis. Suka!"      |  | pengerjaan tep  | |
| | Tag: [Tas Selempang Pastel]        |  | Tag: [Gantungan | |
| +------------------------------------+  +-----------------+ |
|                                                             |
| Navigasi & Dots:                                            |
| [< Prev]                   (o) ( ) ( ) ( )           [Next >|
| *(Auto-play tiap 4 detik, otomatis pause saat disentuh)*    |
|                                                             |
+-------------------------------------------------------------+
|                                                             |
| WORKSHOP & PETA LOKASI (py-10 px-4, Header Bersih)          |
| [H1: Kunjungi Workshop Shafina Craft]                       |
| [Sub: Lihat langsung material benang kriya di Padang]       |
|                                                             |
| Container Kartu Terpadu (rounded-3xl, p-5):                 |
| +---------------------------------------------------------+ |
| | [Ikon: MapPin] Alamat Workshop:                         | |
| | Jl. Alai Parak Kopi No. 14, Kota Padang 25139           | |
| | [ Tombol: Salin Alamat ]                                | |
| |                                                         | |
| | [Ikon: Clock] Jam Operasional:                          | |
| | Senin - Sabtu: 09.00 - 17.00 WIB                        | |
| |                                                         | |
| | Frame Peta Responsif (aspect-[4/3], rounded-2xl):       | |
| | [ Google Maps Iframe Embed Alai Parak Kopi Padang ]     | |
| |                                                         | |
| | [ Tombol: Buka Petunjuk Arah di Google Maps ]           | |
| +---------------------------------------------------------+ |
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
| Alamat: Jl. Alai Parak Kopi No. 14, Kota Padang 25139       |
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
|     [ ] Ambil Langsung ke Workshop Jl. Alai Parak Kopi      |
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
| [Ikon: Clock] Estimasi PO: 30 Hari (1 Bulan)                |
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
| [LOGO Shafina Craft]   Beranda  Katalog  Ketentuan  Testimoni  Lokasi  [Tas (2)] [WA] |  <- Navbar Tablet Sticky (h-16, px-6)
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
| [MapPin] Jl. Alai Parak Kopi No. 14, Padang      |                                  | |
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
| [LOGO Shafina Craft]    Beranda   Katalog   Ketentuan   Testimoni   Lokasi   [Tas Belanja (2)] [WA] |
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
| [MapPin] Jl. Alai Parak Kopi No. 14 Padang       |                                            | |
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
| [LOGO Admin Shafina]                 [Halo, Admin] [Keluar] |
+-------------------------------------------------------------+
| Menu Tab Cepat:                                             |
| [ Produk ]   [ Testimoni ]   [ FAQ ]   [ Pengaturan Toko ]  |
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
| [LOGO Admin]                                       [Keluar] |
+-------------------------------------------------------------+
| Menu Tab: [Produk]  [Testimoni]  [FAQ (Aktif)]  [Pengaturan]|
+-------------------------------------------------------------+
| [ + Tombol: Tambah Pertanyaan FAQ ] (h-12, thumb-friendly)  |
+-------------------------------------------------------------+
| Daftar FAQ (Card Layout):                                   |
| +---------------------------------------------------------+ |
| | [DragHandle] Urutan: 1  |  Status: [Aktif / Switch On]  | |
| | T: Berapa lama estimasi pengerjaan rajutan custom?      | |
| | J: Pengerjaan rajutan handmade membutuhkan waktu 30 hr..| |
| | [ Edit FAQ ]                       [ Hapus FAQ ]        | |
| +---------------------------------------------------------+ |
| +---------------------------------------------------------+ |
| | [DragHandle] Urutan: 2  |  Status: [Aktif / Switch On]  | |
| | T: Bagaimana ketentuan Down Payment (DP) 20%?           | |
| | J: Untuk pesanan Pre-Order / kustomisasi wajib DP 20%.. | |
| | [ Edit FAQ ]                       [ Hapus FAQ ]        | |
| +---------------------------------------------------------+ |
+-------------------------------------------------------------+
```

#### B. Tampilan Tablet & Desktop (>= 768px):
```text
+---------------------------------------------------------------------------------------+
| SIDEBAR / MENU: [Katalog]  [Testimoni]  [FAQ (Aktif)]  [Pengaturan]                   |
+---------------------------------------------------------------------------------------+
| HEADER: Manajemen Tanya Jawab (FAQ)                 [ + Tambah FAQ Baru ]             |
| Kelola daftar pertanyaan yang sering diajukan pembeli pada landing page               |
+---------------------------------------------------------------------------------------+
| TABEL FAQ (md:block):                                                                 |
| +--------+------------------------------------+-------------------+---------+-------+ |
| | Urutan | Pertanyaan                         | Kategori / Topik  | Status  | Aksi  | |
| +--------+------------------------------------+-------------------+---------+-------+ |
| |   1    | Berapa lama estimasi pengerjaan?   | Durasi PO         | [Aktif] |[E] [X]| |
| |   2    | Bagaimana ketentuan DP 20%?        | Pembayaran        | [Aktif] |[E] [X]| |
| |   3    | Apakah Padang benar-benar gratis?  | Pengiriman        | [Aktif] |[E] [X]| |
| |   4    | Bisakah pesan model Pinterest?     | Kustom Bebas      | [Aktif] |[E] [X]| |
| +--------+------------------------------------+-------------------+---------+-------+ |
+---------------------------------------------------------------------------------------+
```

#### C. Modal Form Tambah / Edit FAQ (FaqModal.jsx):
```text
+-------------------------------------------------------------+
| [Tutup X]               Tambah / Edit Pertanyaan FAQ        |
+-------------------------------------------------------------+
| Pertanyaan (Question):                                      |
| [ Misal: Berapa lama estimasi pengerjaan rajutan custom?  ] |
|                                                             |
| Jawaban (Answer):                                           |
| [ Jelaskan secara ramah, jelas, dan transparan...         ] |
|                                                             |
| Nomor Urut Tampil : [ 1 ]                                   |
| Status Publikasi  : [x] Tampilkan di Landing Page (Aktif)   |
+-------------------------------------------------------------+
| [ Batal ]                          [ Simpan Pertanyaan ]    |
+-------------------------------------------------------------+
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
