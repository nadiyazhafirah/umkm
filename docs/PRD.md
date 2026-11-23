# Product Requirements Document (PRD)
## Proyek: Shafina Craft — Landing Page Katalog & Sistem Pemesanan

---

## 1. Ringkasan Eksekutif & Identitas Produk

- **Nama Brand:** Shafina Craft
- **Sektor Usaha:** UMKM Kriya (Souvenir, Aksesoris, dan Rajutan Handmade)
- **Basis Lokasi:** Kota Padang, Sumatera Barat
- **Target Pengguna:** Semua kalangan (individu pencari hadiah/aksesoris harian, komunitas, hingga pemesan souvenir acara)
- **Tujuan Produk:** Menyediakan landing page katalog modern dan interaktif untuk memperkenalkan karya Shafina Craft, memfasilitasi pemesanan produk ready stock (pembayaran langsung lunas 100% tanpa DP) maupun custom pre-order / PO (dengan kalkulasi DP minimal 20%) dan ongkos kirim yang transparan, serta dilengkapi dashboard admin berbasis web untuk memudahkan pembaruan katalog dan foto produk langsung dari perangkat mobile/desktop.
- **Dokumen Pendukung Terkait:**
  - Arsitektur & Database: [docs/ARCHTECTURE.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/ARCHTECTURE.md)
  - Desain Sistem: [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md)
  - Cetak Biru Wireframe: [docs/WIREFRAMES.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/WIREFRAMES.md)
  - Petunjuk Rekayasa: [AGENTS.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/AGENTS.md)
  - Panduan Instalasi Paket: [docs/INSTALLATION_GUIDE.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/INSTALLATION_GUIDE.md)
  - Panduan Langkah Kerja Implementasi: [docs/IMPLEMENTATION_STEPS.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/IMPLEMENTATION_STEPS.md)

---

## 2. Latar Belakang & Masalah (Problem Statement)

1. **Katalog Belum Terstruktur:** Produk kriya dan rajutan sering kali hanya dipajang di media sosial atau galeri chat, menyulitkan calon pelanggan membedakan mana produk yang siap kirim (*ready stock*) dan mana yang harus dipesan secara kustom (*pre-order*).
2. **Komunikasi Syarat PO yang Repetitif:** Pengerjaan kriya custom membutuhkan durasi yang bervariasi sesuai kategori produk (rajutan handmade membutuhkan estimasi standar 1 bulan, sedangkan souvenir dan aksesoris membutuhkan waktu 1-2 minggu) serta komitmen biaya minimal DP 20%. Menjelaskan hal ini berulang kali di chat manual memakan waktu admin.
3. **Ketentuan Ongkos Kirim Spesifik Wilayah:** Pengiriman di wilayah sekitaran Kota Padang digratiskan (*Free Ongkir*), sedangkan pengiriman ke luar kota ditanggung oleh pembeli melalui jasa ekspedisi. Ketentuan ini perlu diinformasikan sejak awal di halaman pemesanan.
4. **Fluktuasi Harga, Durasi PO, dan Pengaturan Usaha:** Harga produk kriya dan rajutan bisa berubah sewaktu-waktu tergantung bahan baku. Selain itu, antrean produksi bisa mempengaruhi durasi PO, dan informasi operasional (alamat, nomor WhatsApp, nomor rekening bank untuk DP) harus dapat dikelola langsung oleh pemilik UMKM secara fleksibel tanpa bantuan teknis pihak ketiga.

---

## 3. Solusi Produk & Nilai Tambah

- **Katalog Visual Interaktif:** Menampilkan galeri produk dengan foto berkualitas tinggi, badge status yang jelas (*Ready Stock*, *PO Rajutan ~1 Bulan*, *PO Aksesoris & Souvenir ~1-2 Minggu*), dan kategori (Souvenir, Aksesoris, Rajutan).
- **Formulir Pemesanan Hybrid (Web to WhatsApp):** Calon pembeli memilih produk atau memasukkan spesifikasi custom, memilih lokasi pengiriman (Kota Padang vs Luar Padang), lalu sistem secara otomatis menghitung biaya pemesanan (pembayaran langsung lunas 100% tanpa DP untuk produk Ready Stock, atau kalkulasi otomatis DP minimal 20% dan sisa pelunasan 80% untuk produk Pre-Order sesuai durasi kategori). Rangkuman pesanan otomatis diformat dan diteruskan ke WhatsApp Admin untuk konfirmasi akhir dan transfer.
- **Dashboard Admin Web Komprehensif:** Memungkinkan pemilik UMKM mengunggah foto produk langsung dari galeri HP/laptop, mengubah harga dinamis, mengatur durasi PO per kategori, serta mengelola seluruh informasi profil bisnis (alamat workshop Padang, kontak WA, rekening transfer bank, dan tautan media sosial).

---

## 4. Profil Pengguna (User Persona)

### A. Calon Pelanggan (Customer)
- **Karakteristik:** Semua kalangan (remaja, dewasa muda, ibu rumah tangga, panitia acara).
- **Kebutuhan:** Melihat variasi produk rajutan & aksesoris, mengetahui apakah barang ready atau harus PO, memperkirakan budget & DP, serta memesan dengan cepat via WhatsApp tanpa harus mengunduh aplikasi tambahan.

### B. Pemilik Usaha / Admin (Shafina Craft)
- **Karakteristik:** Pelaku UMKM lokal di Padang yang mengelola produksi kriya dan pesanan pelanggan.
- **Kebutuhan:** Dapat mengunggah foto hasil rajutan terbaru langsung dari HP, memperbarui harga yang fleksibel, memantau permintaan custom yang masuk dengan format pesan rapi di WhatsApp.

---

## 5. Fitur & Spesifikasi Fungsional

### 5.1. Landing Page Publik

#### A. Hero Section & Branding
- Banner visual menampilkan keunggulan kerajinan handmade Shafina Craft.
- Value proposition: *"Kriya & Rajutan Handmade Berkualitas Asal Padang — Ready Stock & Custom Order"*.
- Call to Action (CTA) ganda: *"Jelajahi Katalog"* dan *"Konsultasi Custom Order"*.

#### B. Filter & Penjelajahan Katalog
- **Bilah Pencarian Cerdas (Search Bar):**
  - Input teks pencarian instan dengan ikon `<Search />` untuk menyaring produk berdasarkan kata kunci nama kriya (misal: "tas", "dompet", "bros", "gantungan kunci").
- **Filter Berdasarkan Kategori:**
  - Semua Produk
  - Souvenir
  - Aksesoris
  - Rajutan
- **Filter Berdasarkan Ketersediaan:**
  - Ready Stock (Siap Kirim)
  - Pre-Order / Custom (Menyesuaikan durasi PO tiap kategori)
- **Card Produk:**
  - Foto produk utama (WebP otomatis, lazy-loading)
  - Nama produk
  - Label kategori & badge tipe:
    - *Ready Stock*
    - *PO Rajutan ~1 Bulan* (atau sesuai durasi yang diatur admin)
    - *PO Aksesoris & Souvenir ~1-2 Minggu* (atau sesuai durasi yang diatur admin)
    - *Badge "Terfavorit"* (khusus produk kurasi admin berflag `is_featured = true`)
  - Label harga (harga tetap untuk ready stock, atau "Mulai dari Rp..." untuk custom)
  - Tombol aksi ganda: Tombol *"Pesan / Custom"* dan tombol *"+ Keranjang"*

#### C. Formulir Pemesanan Interaktif & Alur 3-Mode (Ready, Custom Katalog, Custom Bebas)
Sistem pemesanan Shafina Craft mengakomodasi 3 niat beli (*buyer intent*) pelanggan kriya:

1. **Skenario 1: Ready Stock Direct (Beli Langsung Produk Jadi):**
   - **Karakteristik:** Pembeli membeli produk fisik yang sudah tersedia di etalase tanpa modifikasi.
   - **Skema Pembayaran:** **Lunas 100% di awal (TIDAK ADA DP)** sebelum barang dikirim.
   - **Formulir:** Menampilkan foto produk, jumlah pesanan, dan pilihan wilayah kirim (Padang Gratis Ongkir / Luar Padang via Ekspedisi).
   - **Format WhatsApp:** Menghasilkan draf pesanan siap kirim lunas dengan rincian rekening transfer bank resmi toko.

2. **Skenario 2: Custom Modifikasi dari Katalog (Portofolio Adaptif):**
   - **Karakteristik:** Pembeli menyukai model produk di katalog, tetapi ingin menyesuaikan warna benang, menambah inisial/nama, atau produk katalog tersebut sedang berstatus PO.
   - **Skema Pembayaran & Waktu:** Otomatis masuk status **Pre-Order (PO)** dengan estimasi durasi kategori (Rajutan ~30 hari, Aksesoris/Souvenir ~14 hari) dan skema **Wajib DP minimal 20%** (sisa 80% dilunasi saat barang selesai dibuat sebelum dikirim).
   - **Formulir:** Menampilkan produk acuan, pilihan palet warna pastel toko / warna kustom, kolom input inisial nama bordir, serta catatan penyesuaian ukuran/tali.
   - **Format WhatsApp:** Menghasilkan draf pesanan PO kustom dengan rincian modifikasi, estimasi waktu, rincian DP 20% & sisa 80%, serta nomor rekening DP.

3. **Skenario 3: Custom Bebas dengan Foto Referensi Sendiri (Bespoke Custom):**
   - **Karakteristik:** Pembeli membawa model/desain impian sendiri dari Pinterest, Instagram, atau sketsa pribadi melalui tombol *"Konsultasi Desain Custom"*.
   - **Mekanisme Penanganan Foto Referensi:**
     - Pembeli memilih foto contoh/model dari galeri ponsel/laptop (dengan pratinjau langsung di modal).
     - Foto referensi diunggah ke storage Supabase sementara (`custom-references`) sehingga menghasilkan tautan gambar publik yang aman dan permanen.
     - Tautan foto referensi otomatis disematkan ke dalam draf teks pesan WhatsApp admin (WhatsApp akan menampilkan *rich link preview* kartu bergambar di ruang chat).
     - Formulir juga menyajikan instruksi santun bagi pembeli untuk melampirkan file foto aslinya langsung di chat WhatsApp bila diinginkan.
   - **Skema Biaya & Konfirmasi:** Biaya dan estimasi waktu dihitung transparan oleh pengrajin Shafina Craft berdasarkan tingkat kerumitan model foto referensi. Pengerjaan dimulai setelah kesepakatan harga dan pembayaran komitmen DP minimal 20%.

- **Pemilihan Wilayah Pengiriman & Metode Serah Terima:**
  - *Sekitaran Kota Padang:* Menampilkan badge **"Gratis Ongkir"** dengan 2 pilihan metode serah terima:
    1. Diantar ke Alamat (Gratis Ongkir Sekitaran Padang).
    2. Ambil Sendiri ke Workshop Padang (Jl. Alai Parak Kopi No. 14).
  - *Luar Kota Padang:* Pilihan radio Luar Padang dengan keterangan **"Ongkir Ditanggung Pembeli (Via Ekspedisi JNE/J&T/SiCepat - Detail alamat dikonfirmasi admin via WhatsApp)"**.
- **Generator Pesanan WhatsApp 3-Cabang:**
  - Mengonversi data formulir secara otomatis ke dalam 3 template teks WhatsApp terstruktur bercabang (Ready Stock Lunas 100%, PO Modifikasi Katalog DP 20%, atau Konsultasi Custom Bebas dengan tautan foto referensi).
  - Membuka tautan direct chat ke nomor resmi WhatsApp Shafina Craft tanpa mencatat data inquiry mentah ke database untuk mencegah polusi data dari pengunjung yang hanya coba-coba.

#### D. Sistem Keranjang Belanja Multi-Item (*Shopping Cart System*)
Untuk memenuhi kebutuhan pembelian lebih dari 1 jenis produk dalam 1 pesanan (misal: 1 tas rajut kustom PO ditambah 2 gantungan kunci ready stock), sistem menyediakan fitur keranjang belanja modern:
- **Penyimpanan State Persisten (`localStorage`):** Data keranjang belanja disimpan secara lokal di peramban pembeli tanpa perlu login/registrasi akun, sehingga tidak hilang saat halaman dimuat ulang.
- **Indikator Badge Keranjang:** Ikon tas belanja (`<ShoppingBag />`) pada navbar (mobile, tablet, desktop) dengan badge angka jumlah item yang terisi otomatis.
- **Drawer Keranjang Geser (*Slide-Over Cart Drawer*):**
  - Menampilkan ringkasan setiap barang yang dipilih (foto WebP, nama produk, status Ready/PO, opsi warna/inisial kustom, harga satuan, tombol `[ - ] [ Qty ] [ + ]`, dan tombol hapus).
  - Pilihan wilayah pengiriman gabungan (Padang Gratis Ongkir / Luar Padang via Ekspedisi 1 paket hemat).
- **Kalkulasi Pembayaran Campuran Cerdas (*Mixed Cart Calculation*):**
  - Barang Ready Stock: Dihitung lunas 100% di awal.
  - Barang Pre-Order: Dihitung minimal DP 20% tanda jadi pengerjaan.
  - Total Transfer Awal = `Subtotal Ready` + `(Subtotal PO x 20%)`.
  - Sisa Pelunasan = `Subtotal PO x 80%` (dilunasi setelah barang PO selesai sebelum seluruh paket dikirim).
- **Checkout Multi-Item ke WhatsApp:**
  - Tombol *"Checkout Seluruh Keranjang ke WhatsApp"* yang merangkum seluruh daftar item, rincian kustomisasi, pembagian DP, dan rekening resmi toko ke dalam 1 pesan WhatsApp rapi.

#### E. Bagian Edukasi Ketentuan & Kebijakan Pemesanan
- Penjelasan alur Pre-Order transparan:
  - Estimasi pengerjaan rajutan ~1 bulan.
  - Estimasi pengerjaan souvenir & aksesoris ~1-2 minggu.
  - Durasi dapat berubah sesuai antrean yang diperbarui admin.
- Kebijakan pembayaran transparan: Produk Ready Stock dibayar lunas 100% di awal tanpa DP, sedangkan produk Pre-Order wajib DP minimal 20% sebagai komitmen pengerjaan.
- Ketentuan pengiriman lokal Padang (Free Ongkir) dan luar kota (ekspedisi).
- Kebijakan perubahan harga bahan baku yang bersifat dinamis.

#### F. Seksi Tanya Jawab Populer (*Accordion FAQ*)
- Menyajikan jawaban ringkas seputar pertanyaan yang paling sering diajukan pembeli kriya rajutan guna memangkas pertanyaan berulang di chat WhatsApp.
- **Format Antarmuka:** Komponen accordion lipat lembut bersudut membulat dengan transisi buka/tutup halus berlatar putih bersih dan border pastel tipis.
- **Pengelolaan Terpusat di Admin:** Seluruh butir tanya jawab dikelola secara dinamis melalui portal admin (`src/pages/admin/AdminFaqsPage.jsx`) dan tersimpan di tabel database Supabase `faqs` (mendukung pengaturan urutan tampil `display_order` dan switch aktif/nonaktif `is_active`).
- **Topik Utama Standar:**
  1. Panduan pencucian dan perawatan produk rajutan handmade agar tidak melar dan warna tetap cerah.
  2. Batas waktu transfer komitmen DP 20% (1x24 jam untuk mengamankan antrean pengerjaan).
  3. Konfirmasi opsi ambil pesanan langsung ke workshop Padang (*self pick-up*).
  4. Penjelasan toleransi warna benang kriya handmade antar-lot pencelupan (*dye lot*).

#### G. Galeri Portofolio & Ulasan Pelanggan (Interactive Testimonial Carousel)
- Menampilkan foto hasil karya rajutan, aksesoris, dan souvenir yang pernah diproduksi.
- Ulasan/testimoni dari pelanggan untuk membangun kepercayaan calon pembeli baru, dimuat secara dinamis dari database Supabase (PostgreSQL) yang dikurasi dan dikelola langsung oleh admin.
- **Format Tampilan Carousel Interaktif (Opsi 1):** Menggunakan slider horizontal responsif yang bergeser otomatis setiap 4 detik (Auto-Play) dengan jeda otomatis saat kursor mouse/sentuhan aktif (*pause-on-hover*), navigasi panah kiri/kanan, indikator titik halaman (*dots*), dan dukungan sapuan jempol (*touch swipe*) pada layar ponsel pintar. Header seksi bersih tanpa badge dekoratif redundan.

#### H. Lokasi Workshop & Peta Interaktif (Google Maps Embed)
- Menampilkan frame peta interaktif Google Maps responsif yang menunjukkan lokasi fisik workshop Shafina Craft di Kota Padang.
- Menampilkan alamat lengkap fisik, patokan lokasi, dan jam operasional workshop.
- Tombol aksi *"Buka di Google Maps"* yang langsung menghubungkan pengunjung ke aplikasi Google Maps di perangkat mereka untuk penunjuk rute.

#### I. Footer & Informasi Kontak
- Alamat lengkap workshop / domisili usaha di Padang, Sumatera Barat.
- Tautan Google Maps untuk memudahkan pelanggan lokal menemukan workshop.
- Tautan media sosial (Instagram, TikTok) dan kontak WhatsApp.
- Hak cipta & identitas Shafina Craft.

---

### 5.2. Dashboard Admin Web

#### A. Autentikasi Pengelola
- **Metode Autentikasi Ganda (Dual Authentication):**
  - **Login Single Sign-On Google (Google OAuth 2.0):** Pemilik usaha dapat masuk ke dashboard admin hanya dengan satu kali klik menggunakan akun Google resmi toko (misal: `shafinacraft@gmail.com`) via Supabase Auth tanpa repot mengetik kata sandi dari ponsel pintar atau laptop.
  - **Login Email & Kata Sandi (Fallback):** Tetap tersedia form login konvensional berbasis email dan kata sandi terenkripsi sebagai alternatif cadangan jika terjadi kendala pada layanan pihak ketiga.
- **Pengamanan Akses Berbasis Whitelist Email (Admin Email Whitelist):**
  - Menerapkan verifikasi ketat terhadap akun Google yang melakukan autentikasi; hanya alamat email pengelola yang terdaftar dalam whitelist resmi toko yang diizinkan mengakses dashboard admin.
  - Akun Google lain yang tidak terdaftar otomatis dibatalkan sesinya (*sign out*) dan diarahkan kembali dengan notifikasi ramah tanpa kebocoran informasi teknis internal.
- **Sesi Login Terenkripsi:** Menggunakan token sesi JWT aman dari Supabase Auth dengan listener status sesi otomatis (`onAuthStateChange`).

#### B. Manajemen Produk (CRUD)
- **Tambah Produk Baru:**
  - Form nama produk, kategori (Souvenir, Aksesoris, Rajutan).
  - Tipe ketersediaan: *Ready Stock* vs *Custom / Pre-Order*.
  - Pengaturan durasi PO: Secara default mengikuti estimasi kategori (Rajut: 30 hari, Aksesoris/Souvenir: 14 hari), dengan opsi kustom jika produk membutuhkan waktu khusus.
  - Input harga dinamis (harga tetap atau opsi "Mulai dari").
  - Upload file foto langsung dari galeri HP atau laptop (otomatis disimpan ke cloud storage).
  - Deskripsi singkat produk.
- **Edit Produk:** Memperbarui harga, mengganti foto, menyesuaikan durasi PO, atau mengubah status ketersediaan sewaktu-waktu.
- **Hapus / Arsipkan Produk:** Menghilangkan produk yang sudah tidak diproduksi lagi dari katalog publik.

#### C. Pengaturan Usaha Lengkap (Comprehensive Business Settings)
Halaman khusus pengelola untuk mengontrol seluruh data operasional bisnis tanpa menyentuh kode:
- **Profil & Identitas Brand:**
  - Nama Brand (default: "Shafina Craft").
  - Slogan / Tagline usaha.
  - Deskripsi singkat usaha / bio toko.
  - Upload / ubah Logo Usaha.
- **Kontak & Pesanan:**
  - Nomor WhatsApp Utama (penerima pesanan pelanggan).
  - Nomor WhatsApp Cadangan (opsional).
  - Kustomisasi template teks WhatsApp generator.
- **Alamat & Lokasi Workshop:**
  - Alamat Lengkap Workshop/Toko di Kota Padang (nama jalan, nomor, kelurahan, kecamatan, kode pos).
  - Tautan URL Google Maps / Lokasi GPS untuk pelanggan lokal.
  - Tautan URL Iframe Embed Google Maps untuk tampilan peta interaktif di landing page.
  - Informasi jam operasional dan patokan workshop.
- **Ketentuan Pengiriman & Ekspedisi:**
  - Definisi cakupan wilayah Gratis Ongkir (default: "Sekitaran Kota Padang").
  - Daftar opsi kurir/ekspedisi untuk pengiriman luar Padang (JNE, J&T, SiCepat, dll.).
  - Catatan kebijakan pengiriman.
- **Aturan Transaksi, PO, & Pembayaran:**
  - Persentase minimal Down Payment / DP (default: 20%).
  - Estimasi Default Durasi PO per Kategori:
    - Kategori Rajutan (default: 30 hari / 1 bulan).
    - Kategori Aksesoris (default: 14 hari / 1-2 minggu).
    - Kategori Souvenir (default: 14 hari / 1-2 minggu).
  - Daftar Rekening Bank & E-Wallet Resmi (Nama Bank/Platform, Nomor Rekening, Nama Pemilik) untuk pembayaran DP.
- **Media Sosial:**
  - Tautan profil Instagram resmi.
  - Tautan profil TikTok resmi.
  - Tautan marketplace tambahan (opsional).

#### D. Manajemen Testimoni Pelanggan (Testimonials Management / CRUD)
Halaman khusus bagi pemilik usaha untuk mengelola ulasan kepuasan pelanggan yang tampil di landing page publik:
- **Daftar Testimoni:** Melihat seluruh testimoni masuk dengan ringkasan nama pembeli, rating bintang, cuplikan ulasan, tanggal, dan status aktif.
- **Tambah Testimoni Baru:**
  - Form nama pelanggan dan kota asal (misal: "Padang", "Bukittinggi", "Jakarta").
  - Skor rating ulasan (skala bintang 1 sampai 5).
  - Teks ulasan / feedback kepuasan produk kriya/rajutan.
  - Keterangan produk yang dibeli (opsional).
  - Upload foto profil pembeli atau screenshot bukti kepuasan dari chat WhatsApp / media sosial ke Supabase Storage.
- **Edit & Moderasi:** Mengoreksi teks atau memperbarui status testimoni sewaktu-waktu.
- **Kontrol Publikasi:**
  - Switch `isActive`: Menentukan apakah ulasan tampil di landing page publik.
  - Switch `isFeatured`: Menjadikan ulasan tampil di deretan terdepan / carousel utama.
- **Hapus Testimoni:** Menghapus testimoni yang tidak diinginkan beserta file fotonya dari storage secara otomatis.

#### E. Manajemen Tanya Jawab / FAQ (FAQ Management / CRUD)
Halaman khusus bagi pemilik usaha untuk menambah, mengedit, dan mengatur butir tanya jawab yang tampil pada accordion FAQ di landing page publik (`src/pages/admin/AdminFaqsPage.jsx`):
- **Daftar FAQ:** Menampilkan seluruh pertanyaan dan jawaban dengan nomor urut tampilan (*display order*) dan switch status aktif.
- **Tambah / Edit FAQ:** Form pertanyaan (`question`), jawaban lengkap (`answer`), urutan angka (`display_order`), dan status publikasi (`is_active`).
- **Urutan Tampilan:** Memungkinkan admin menaikkan pertanyaan yang paling mendesak/sering ditanyakan ke posisi paling atas.
- **Hapus FAQ:** Menghapus butir FAQ yang sudah usang atau tidak relevan lagi.

---

## 6. Aturan Bisnis (Business Logic)

| No | Parameter | Aturan Bisnis |
|:---|:---|:---|
| 1 | **Kategori Produk** | Souvenir, Aksesoris, Rajutan. |
| 2 | **Estimasi Waktu PO Berbasis Kategori** | - **Rajutan:** Standar pengerjaan default adalah **1 bulan** (30 hari).<br>- **Aksesoris & Souvenir:** Standar pengerjaan default adalah **1-2 minggu** (7-14 hari).<br>- *Catatan:* Nilai estimasi dapat diubah secara global melalui Pengaturan Usaha di Admin Dashboard atau ditentukan secara khusus per produk. |
| 3 | **Skema Pembayaran & DP** | **Ready Stock:** **TIDAK ADA DP** (Pembayaran langsung lunas 100% di awal sebelum dikirim).<br>**Pre-Order (PO):** Wajib Down Payment (DP) minimal **20%** dari total estimasi harga, dengan sisa pelunasan (80%) dilakukan setelah produk selesai dibuat sebelum pengiriman. |
| 4 | **Ketentuan Ongkos Kirim** | **Gratis Ongkir** untuk wilayah sekitaran Kota Padang. Di luar Kota Padang, tarif ekspedisi ditanggung oleh pemesan (JNE/J&T/SiCepat). |
| 5 | **Sifat Harga** | Fleksibel / Dinamis (*Price subject to change* berdasarkan spesifikasi custom dan harga bahan baku). |
| 6 | **Kelengkapan Profil Usaha** | Seluruh data operasional (Nama brand, tagline, deskripsi, alamat lengkap Padang, link Google Maps, kontak WA, rekening transfer bank, dan link medsos) dikelola penuh oleh admin melalui dashboard. |
| 7 | **Finalisasi Transaksi** | Dilakukan via WhatsApp Admin untuk konfirmasi detail desain, validasi bukti transfer pembayaran/DP, dan update progres pengerjaan kriya. |
| 8 | **Manajemen Testimoni Terpusat** | Konten ulasan pelanggan dikelola secara dinamis melalui dashboard admin (bukan hardcoded), dengan kontrol kurasi, rating bintang, asal kota, dan upload bukti ulasan. |
| 9 | **Standar Rekayasa Junior-Friendly & Pemisahan Error** | Identifier teknis 100% Bahasa Inggris standar industri. Komentar kode 100% Bahasa Indonesia edukatif bernomor langkah. Pesan error antarmuka pengguna wajib aman, ramah, dan bebas kebocoran teknis, sedangkan pencatatan teknis pengembang mencatat log lengkap untuk debugging. |
| 10 | **Tipografi Responsif Tiga Tingkatan** | Skala huruf wajib adaptif berdasarkan matriks Mobile-First (Display 30px -> 40px -> 52px; Body 14px -> 15px -> 16px; Badge 11px -> 12px) untuk menjaga keterbacaan, ergonomi satu tangan di smartphone, dan estetika visual di layar lebar. |
| 11 | **Peniadaan Badge Dekoratif Seksi** | Meniadakan penggunaan badge pil teks dekoratif di atas judul seksi (seperti *"Koleksi Pilihan"*, *"Informasi Penting"*, *"Kepuasan Pelanggan"*, *"Lokasi Fisik"*) demi menyajikan antarmuka yang bersih, fokus, dan bebas clutter visual. Badge hanya diperuntukkan bagi informasi data fungsional (status Ready/PO, estimasi PO, gratis ongkir Padang). |
| 12 | **Autentikasi Pengelola & Whitelist Google** | Dashboard admin mendukung login ganda: Email/Password dan Google OAuth 2.0. Akses via akun Google wajib melewati filter daftar email terdaftar (*whitelist*). Jika email akun Google tidak termasuk dalam daftar pengelola resmi toko (`VITE_ALLOWED_ADMIN_EMAILS`), sesi otomatis dibatalkan (*sign out*) dan sistem menampilkan pesan ramah tanpa kebocoran informasi teknis. |
| 13 | **Sistem Gerak & Pustaka Motion (Artisanal Motion Mandate)** | Seluruh transisi UI dan mikro-interaksi wajib mematuhi standar gerak lembut (*Gentle & Artisanal*) 60 FPS berbasis akselerasi GPU (`transform` dan `opacity`). Antarmuka menggunakan pustaka **`motion` (`v14.14.x` via `motion/react`)** dengan konfigurasi fisika pegas (`damping: 25, stiffness: 300`) serta `<AnimatePresence>` untuk transisi keluar (*exit animation*) dialog modal, slide-over drawer, accordion FAQ, dan banner notifikasi. Tombol melayang WhatsApp menerapkan efek denyut mengambang (*subtle floating pulse*) berulang setiap 3.5 detik untuk meningkatkan konversi, dengan kewajiban mematuhi preferensi sistem reduksi gerak (*prefers-reduced-motion*). |

---

## 7. Metrik Keberhasilan (Success Metrics)

- **Conversion Rate:** Tingginya persentase pengunjung landing page yang mengklik tombol pemesanan/konsultasi ke WhatsApp.
- **Akurasi Leads:** 90%+ pesan WhatsApp yang masuk sudah berisi spesifikasi lengkap, kategori produk, lokasi pengiriman, status pembayaran (Lunas 100% untuk Ready Stock atau rincian DP 20% untuk PO), dan estimasi durasi PO kategori yang relevan.
- **Kemudahan Pengelolaan:** Pemilik Shafina Craft dapat memperbarui katalog, foto produk, durasi PO, dan data alamat/rekening toko dalam waktu kurang dari 3 menit melalui smartphone.
- **Zero Broken Image:** Foto produk dimuat dengan cepat dan andal menggunakan penyimpanan cloud modern.
- **Kenyamanan Membaca & Responsivitas Visual (Visual Readability Score):** Teks pada ponsel pintar (< 768px) tidak mengalami line-wrap berlebihan ataupun teks terpotong pada kartu 2-kolom, memastikan navigasi jempol yang ergonomis dan rasio kontras visual yang seimbang di seluruh perangkat.
- **Keterbacaan Kode & Maintainability:** Arsitektur kode terstruktur ramah pengembang junior dengan konvensi penamaan Bahasa Inggris standar industri dan dokumentasi komentar Bahasa Indonesia bernomor urut langkah.
- **Keamanan Informasi Error (Zero Technical Leaks):** Tidak ada kebocoran pesan teknis mentah (stack trace, pesan internal Supabase/database, error code) ke layar pengguna demi kenyamanan pembeli dan keamanan aplikasi.
- **Kelancaran Gerak & Aksesibilitas (Smoothness & Motion Accessibility Score):** Seluruh animasi berjalan mulus pada 60 FPS tanpa jeda (*zero jank*) di perangkat mobile dan dinonaktifkan secara aman saat pengguna mengaktifkan mode *prefers-reduced-motion*.

---

## 8. Roadmap Pengembangan

- **Fase 1 (MVP Saat Ini):**
  - Landing page responsif katalog produk (Souvenir, Aksesoris, Rajutan).
  - Filter kategori & badge dinamis (Ready Stock, PO Rajutan ~1 Bulan, PO Aksesoris/Souvenir ~1-2 Minggu).
  - Form pemesanan interaktif + kalkulator pembayaran adaptif (Ready Stock lunas 100% / PO DP 20%) + generator chat WhatsApp terstruktur.
  - Tampilan Peta Interaktif (Google Maps Embed) lokasi workshop Padang pada Landing Page.
  - Dashboard Admin Web (Autentikasi Ganda Email/Password & Google OAuth, Upload foto langsung dari galeri HP, CRUD produk, serta Pengaturan Usaha Lengkap).
  - Modul Manajemen Testimoni Pelanggan di Dashboard Admin dan integrasi tampilan dinamis pada Landing Page.
- **Fase 2 (Pengembangan Masa Depan):**
  - Halaman Cek Status PO (pelanggan memasukkan nomor nota/HP untuk melihat status: *Antrean -> Sedang Dibuat -> Selesai -> Dikirim*).
  - Integrasi katalog Instagram Feed otomatis.
  - Pilihan Payment Gateway instan (QRIS).
