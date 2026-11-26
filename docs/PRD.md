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

### 5.1. Arsitektur Halaman Publik Multi-Page

Sistem menerapkan arsitektur Multi-Page dengan routing deklaratif React Router:

#### A. Beranda Publik (HomePage — `/`)
Menerapkan alur Storytelling 7 Bab Kompak yang mengalir secara alami (*Compact Artisanal Storytelling Arc*):
- **Bab 1 - Hero Section & Branding:** Headline puitis Fraunces *"Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita"*, lalu slideshow foto langsung di bawah judul pada layar ponsel dengan cross-fade halus yang hanya tampil bila admin sudah menambah slide (bila kosong, bagian foto disembunyikan sama sekali dan teks Hero memakai lebar penuh), subjudul ringkas, tombol aksi ganda (*"Jelajahi Koleksi"* dan *"Konsultasi Desain Custom"*), tiga keunggulan ringkas, serta motif baris rajutan SVG (`StitchDivider`) sebagai penutup.
- **Bab 2 - Seksi Koleksi Pilihan Berharga Nyata (FeaturedProductsSection):** Grid 3-6 produk kurasi terbaik langsung di halaman Beranda dengan harga Rupiah pasti, status ketersediaan, serta tombol aksi ganda (Pesan Modal & Keranjang Cepat).
- **Bab 3 - Seksi Ulasan & Kepuasan Pelanggan (Testimonials):** Carousel interaktif ulasan pembeli asli dengan auto-play 4 detik, pause on hover/touch, swipe gesture di smartphone, rating bintang SVG, nama pemesan, kota asal, serta tombol formulir input ulasan mandiri bagi customer (`CustomerReviewModal` dengan dropdown produk/ketik manual dan unggah foto WebP) yang dimoderasi oleh admin.
- **Bab 4 - Seksi Cara Pemesanan & Alur Custom (HowToOrderSection):** Tab interaktif 2-mode:
  - *Tab 1: Beli Ready Stock (3 langkah cepat: Pilih Produk -> Bayar Lunas 100% -> Dikemas & Dikirim)*.
  - *Tab 2: Pesan Custom Pre-Order (4 langkah personalisasi: Tentukan Desain -> Sesuaikan Warna & Nama -> Konfirmasi DP 20% -> Dirajut Khusus)*.
- **Bab 5 - Souvenir Acara & Pesanan Banyak (EventOrderSection):** Jalur khusus panitia acara (pernikahan, aqiqah, wisuda, komunitas) berupa formulir singkat: nama pemesan, jenis acara, tanggal acara (dengan hitung mundur hari dan peringatan bila waktunya mepet), perkiraan jumlah pcs, anggaran per pcs (opsional), serta catatan model/warna. Ringkasan diteruskan ke WhatsApp admin sebagai pertanyaan Pre-Order (DP minimal 20%). Tidak menampilkan harga atau kapasitas karangan; kepastian waktu dan harga dikonfirmasi admin.
- **Bab 6 - Tanya Jawab Ringkas (HomeFaqSection):** Accordion Top 3 FAQ aktif dari tabel `faqs` (tanpa teks cadangan hardcoded) dengan tautan menuju `/ketentuan`.
- **Bab 7 - Informasi Workshop Studio Padang (HomeStudioSection):** Alamat, jam operasional, dan tautan Google Maps yang hanya tampil bila diisi admin di Pengaturan Usaha, opsi *self pick-up* gratis, CTA utama *"Atur Jadwal Kunjungan"* via WhatsApp, dan tautan menuju `/tentang`.
*(Catatan: Seksi redundan seperti Showcase Kategori, Cerita Filosofi Pengrajin, dan Kolase Galeri dieliminasi dari Beranda karena telah terlayani penuh pada halaman terdedikasi `/katalog`, `/tentang`, dan `/galeri`)*.

#### B. Halaman Katalog Belanja Transparan Langsung (CatalogPage — `/katalog`)
Mengadopsi tata letak etalase langsung (*Direct Product Grid*) tanpa hambatan 2-tier drilldown:
- **Header Bersih & Ramah Mobile:** Judul dan deskripsi lugas yang menjelaskan etalase kriya siap kirim maupun pesan custom dengan estimasi transparan.
- **Filter Pills Horizontal Kategori:** Bilah tombol pills scrollable di HP (*Semua Produk*, *Rajutan*, *Aksesoris*, *Souvenir*) lengkap dengan counter jumlah produk aktif yang dapat digeser santai menggunakan jempol. Terintegrasi mulus dengan parameter URL `?kategori=[id]` dari halaman Beranda.
- **Pencarian Cepat & Filter Status:** Kolom pencarian instan nama/deskripsi karya berdampingan dengan pills status stok (*Semua Status*, *Ready Stock*, *Pre-Order*).
- **Bilah Ringkasan Hasil & Pengurutan Produk (Result Summary & Sort Bar):**
  - Sisi Kiri: Counter dinamis adaptif *"Menampilkan X dari Y karya kriya"* (dilengkapi catatan kata kunci pencarian bila filter pencarian aktif).
  - Sisi Kanan: Dropdown pengurutan anggun berikon `ArrowUpDown` dengan urutan default awal **Terbaru (`newest`)**, serta opsi **Paling Favorit (`featured`)**, **Harga: Termurah (`price_asc`)**, dan **Harga: Termahal (`price_desc`)**.
- **Grid Produk Adaptif (`ProductCard`):** Grid **2 kolom di ponsel**, 3 kolom desktop, 4 kolom layar lebar. Menampilkan harga transparan Rupiah, *"Mulai dari Rp..."*, atau teks *"Harga sesuai konsultasi"* dengan tombol *"Tanya Harga"*; tombol *"Pesan"* membuka `OrderModal` dan tombol keranjang 44px. Badge Terfavorit tampil sebagai ikon bintang di ponsel agar tidak menutupi badge status.
- **Kondisi Memuat & Gagal:** Skeleton kartu saat memuat; pesan ramah dengan tombol *"Coba Lagi"* bila data gagal dimuat (dibedakan dari kondisi kosong).
- **Penutup Tunggal:** Satu blok *"Tidak menemukan model yang dicari?"* berisi tombol Konsultasi Desain Custom, tautan pesanan souvenir acara (`/#souvenir-acara`), dan tautan ke `/galeri` (menggantikan dua banner terpisah dan label kecil di atas judul banner).

#### C. Halaman Galeri Karya (GalleryPage — `/galeri`)
- **Sumber Data Gabungan:** Halaman berjudul *"Galeri Karya"* menampilkan (1) foto pesanan custom dari tabel `gallery_items` (judul, keterangan singkat misal *"Souvenir aqiqah 80 pcs, warna sage"*, kategori opsional; dikelola di menu Admin > Galeri) lebih dulu dengan keterangan *"Pesanan custom"*, lalu (2) seluruh foto produk katalog. Pesanan custom tidak pernah tampil di `/katalog`, sehingga tidak ikut dijual. Subjudul hanya menyebut pesanan custom pelanggan bila memang ada fotonya. Estimasi PO pesanan serupa mengikuti durasi standar kategorinya.
- Filter pills horizontal responsif: *Semua* dan tombol kategori dinamis dari database lengkap dengan counter foto (disembunyikan selama memuat).
- **Tata Letak Masonry Grid ala Pinterest (Multi-Device):** CSS columns responsif (2 kolom HP, 3 kolom Tablet, 4 kolom Desktop) yang mempertahankan rasio alami foto. Setiap ubin adalah `<button>` yang bisa difokus keyboard, memesan tinggi minimum dengan skeleton sampai foto termuat (mencegah layout melompat), dan menampilkan keterangan karya di bawah foto (bukan hanya saat hover).
- **Lightbox Layar Penuh:**
  - Latar gelap penuh di ponsel, foto hingga `max-h-[70vh]` (`75vh` desktop), gestur geser kiri/kanan, tombol panah dan tutup 44px.
  - Semantik dialog (`role="dialog"`, `aria-modal`), Escape, fokus terkunci dan dikembalikan saat ditutup, serta panah keyboard.
  - Penghitung *"X / Y"*, keterangan portofolio, kategori, harga (bila tampil), dan estimasi PO + DP 20%.
  - Aksi di zona jempol: *"Pesan Model Ini"* (WhatsApp, menyertakan estimasi PO) dan *"Lihat di Katalog"*.
- **Penutup Tunggal:** Satu blok *"Punya model impian sendiri?"* dengan tombol *"Kirim Foto Referensi"* dan *"Buka Katalog"*.

#### D. Halaman Ketentuan & Panduan Pre-Order (TermsPage — `/ketentuan`)
- Halaman bacaan (mode Read) yang disusun berurutan dengan heading h1 -> h2 -> h3 yang benar, tanpa kartu bertumpuk:
- **Header:** H1 *"Ketentuan Pemesanan"* dan pengantar singkat.
- **Isi Ketentuan (`TermsSection`)** dalam 5 bagian:
  1. *Alur pesanan:* 4 langkah bernomor (Pilih produk -> Konfirmasi di WhatsApp -> Bayar -> Diterima).
  2. *Pembayaran:* Ready Stock lunas 100% tanpa DP, Pre-Order DP minimal 20% (sisa 80% sebelum dikirim), **aturan keranjang campuran** (transfer awal = Ready lunas + DP 20% PO), serta **contoh hitungan** ilustrasi Rp200.000 (DP Rp40.000, sisa Rp160.000) yang dihitung otomatis.
  3. *Lama pengerjaan Pre-Order:* tabel durasi yang dibaca langsung dari subkategori aktif (cadangan: durasi standar kategori). Tidak ada angka durasi yang ditulis tetap di kode.
  4. *Pengiriman:* Kota Padang gratis (diantar / ambil sendiri di workshop, alamat dari Pengaturan Usaha); luar Padang via ekspedisi, ongkir ditanggung pembeli.
  5. *Souvenir acara & pesanan banyak:* dihitung Pre-Order DP 20% dari total, lama pengerjaan dikonfirmasi admin, tautan ke formulir `/#souvenir-acara`.
- **Tanya Jawab (`FaqSection`):** Accordion fokus tunggal dari Supabase (`faqs`) berupa daftar bergaris pemisah (tanpa kartu di dalam kartu), dengan pesan ramah bila gagal dimuat.
- **Penutup:** *"Masih ada yang ingin ditanyakan?"* dengan tombol *"Tanya via WhatsApp"* (tampil hanya bila nomor resmi tersedia) dan *"Lihat Katalog"*, keduanya 48px.

#### E. Halaman Tentang Kami & Workshop Studio (AboutPage — `/tentang`)
- Halaman profil studio berbasis **Alur 4 Bab Terfokus**. Halaman ini **tidak memuat klaim tanggal, angka penjualan, atau sejarah yang belum dikonfirmasi pemilik** (PRODUCT.md, Evidence on Hand); timeline 2021/2023 dan klaim "ribuan karya" telah dihapus.
- **Bab 1 - Header & Cerita Studio:** H1 *"Tentang Shafina Craft"*, cerita singkat workshop rumahan di Kota Padang (rajutan tangan / *crochet*, personalisasi warna dan nama, benang katun susu / *milk cotton*), berdampingan dengan **kolase 3 foto karya asli** dari katalog (Terfavorit lebih dulu).
- **Bab 2 - Bagaimana Satu Karya Dibuat:** 4 langkah proses bernomor (memilih benang & warna, dirajut tangan, dirapikan & dicek, dikemas untuk dikirim) disusul 3 nilai studio dalam daftar berikon (Buatan tangan, Bisa dipersonalisasi, Dari Padang), tanpa kotak ikon di atas judul. Dipisahkan dari Bab 1 oleh motif `StitchDivider`.
- **Bab 3 - Workshop Fisik & Peta (LocationMapSection):**
  - Alamat, jam buka, dan tautan Maps **100% dari Pengaturan Usaha tanpa nilai cadangan di kode**; info gratis ongkir Padang (diantar maupun ambil sendiri).
  - Aksi: *"Atur Jadwal Kunjungan"* via WhatsApp (utama), *"Buka Google Maps"*, dan *"Salin Alamat"* dengan umpan balik berhasil/gagal.
  - Peta Google Maps embed dengan lapisan cadangan (pin, alamat, tautan Maps) yang tetap terbaca bila iframe gagal dimuat.
- **Bab 4 - Ajakan Penutup:** *"Ingin punya karya rajutan kami?"* dengan tombol *"Buka Katalog"* dan *"Konsultasi Desain Custom"*.
- *(Catatan: Seksi testimoni dihilangkan dari halaman Tentang untuk menjaga fokus penuh pada kisah studio dan menghindari duplikasi dengan Beranda Bab 3)*.

#### F. Komponen Navigasi Gulir Otomatis (ScrollToTop)
- Komponen utilitas terpasang pada root `<BrowserRouter>` di `App.jsx` (`ScrollToTop.jsx`) yang otomatis mereset koordinat gulir peramban ke puncak layar `(0, 0)` pada setiap transisi rute URL, serta mendukung scroll halus (*smooth scroll*) bila mendeteksi URL dengan hash target.

#### G. Formulir Pemesanan Interaktif & Alur 3-Mode (Ready, Custom Katalog, Custom Bebas)
Sistem pemesanan Shafina Craft mengakomodasi 3 niat beli (*buyer intent*) pelanggan kriya:

1. **Skenario 1: Ready Stock Direct (Beli Langsung Produk Jadi):**
   - **Karakteristik:** Pembeli membeli produk fisik yang sudah tersedia di etalase tanpa modifikasi.
   - **Skema Pembayaran:** **Lunas 100% di awal (TIDAK ADA DP)** sebelum barang dikirim.
   - **Formulir:** Menampilkan foto produk, jumlah pesanan, dan pilihan wilayah kirim (Padang Gratis Ongkir / Luar Padang via Ekspedisi).
   - **Format WhatsApp:** Menghasilkan draf pesanan siap kirim lunas dengan rincian rekening transfer bank resmi toko.

2. **Skenario 2: Custom Modifikasi dari Katalog (Portofolio Adaptif):**
   - **Karakteristik:** Pembeli menyukai model produk di katalog, tetapi ingin menyesuaikan warna benang, menambah inisial/nama, atau produk katalog tersebut sedang berstatus PO.
   - **Skema Pembayaran & Waktu:** Otomatis masuk status **Pre-Order (PO)** dengan estimasi durasi fleksibel sesuai tingkat kerumitan fisik produk (Hierarki 3-Tingkat: spesifik produk `po_duration_days`, atau default kategori `default_po_days`: Rajutan ~30 hari, Aksesoris/Souvenir ~14 hari) dan skema **Wajib DP minimal 20%** (sisa 80% dilunasi saat barang selesai dibuat sebelum dikirim).
   - **Formulir:** Menampilkan produk acuan, pilihan palet warna pastel toko / warna kustom, kolom input inisial nama bordir, serta catatan penyesuaian ukuran/tali.
   - **Format WhatsApp:** Menghasilkan draf pesanan PO kustom dengan rincian modifikasi, estimasi waktu presisi produk, rincian DP 20% & sisa 80%, serta nomor rekening DP.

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
    2. Ambil Sendiri ke Workshop Padang (Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam).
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

#### B. Manajemen Produk (CRUD Ringkas & Cepat)
- **Tambah / Edit Produk:**
  - Form nama produk, kategori utama (Souvenir, Aksesoris, Rajutan, dll.) dan subkategori cerdas.
  - Tipe ketersediaan: *Ready Stock* vs *Custom / Pre-Order*.
  - **Durasi PO Otomatis:** Modal produk dirancang ringkas tanpa input manual durasi PO; estimasi pengerjaan otomatis mengikuti subkategori yang dipilih (misal: Subkategori *Tas Rajut* ~30 hari, *Boneka* ~14 hari, *Gantungan Kunci* ~7 hari) atau default kategori utama jika tanpa subkategori.
  - Input harga dinamis (harga tetap, opsi "Mulai dari", atau centang *"Sembunyikan Harga / Wajib Konsultasi WA"*).
  - Upload file foto langsung dari galeri HP atau laptop (otomatis dikompresi ke WebP sebelum disimpan ke cloud storage).
  - Deskripsi singkat produk.
- **Edit Produk:** Memperbarui harga, mengganti foto, menyesuaikan subkategori, atau mengubah status ketersediaan sewaktu-waktu.
- **Hapus / Arsipkan Produk:** Menghilangkan produk yang sudah tidak diproduksi lagi dari katalog publik.

#### C. Manajemen Kategori Kriya (Category Management / CRUD)
Halaman khusus bagi pemilik usaha untuk mengelola kelompok dan kategori produk secara dinamis (`src/pages/admin/AdminCategoriesPage.jsx`):
- **Daftar Kategori:** Menampilkan seluruh kategori kriya dengan slug id, nama, deskripsi singkat, estimasi pengerjaan PO bawaan, foto sampul etalase WebP, urutan tampilan (*display order*), dan status publikasi aktif.
- **Tambah / Edit Kategori:** Form ID slug unik (huruf kecil tanpa spasi), nama kategori, deskripsi, estimasi standar hari PO, label teks durasi PO, unggah foto sampul kategori ke Supabase Storage, urutan angka, dan switch tampil di etalase (`isActive`).
- **Urutan Tampilan & Status Aktif:** Memungkinkan admin mengatur prioritas urutan kartu kategori di halaman beranda dan katalog, serta menyembunyikan kategori sementara saat tidak menerima pesanan.
- **Hapus Kategori:** Menghapus kategori kriya dengan konfirmasi aman (tanpa menghapus produk yang sudah ada di database).
- **Sistem Subkategori Dinamis Multi-Induk & Durasi PO Terpusat:**
  - Mengelola subkategori kriya terpadu dalam tab khusus di menu Manajemen Kategori.
  - Mendukung relasi multi-parent: sebuah subkategori (misal: "Bros Rajutan") dapat terhubung ke lebih dari satu kategori utama sekaligus ("Bros" dan "Rajutan").
  - Menetapkan estimasi pengerjaan PO per subkategori (`po_duration_days`), sehingga seluruh produk yang menggunakan subkategori ini otomatis menggunakan estimasi waktu tersebut secara konsisten.
  - Produk yang memilih subkategori multi-induk otomatis terasosiasi dan muncul di seluruh kategori induk yang terhubung pada halaman etalase katalog publik.

#### D. Pengaturan Usaha & Tampilan Landing Page Terpadu (4-Tab Layout)
Halaman khusus pengelola untuk mengontrol seluruh data operasional bisnis dan konten landing page dari Navbar hingga Footer melalui 4 Tab Menu terorganisir:
- **Tab 1: Tampilan Beranda & Seksi (`home_sections`):**
  - Teks Headline utama (font Fraunces), Sub-headline / Pengantar studio.
  - Teks tombol aksi CTA 1 ("Jelajahi Katalog") dan CTA 2 ("Konsultasi Custom").
  - Manajemen Foto Slide Beranda: foto dipilih dari katalog yang sudah ada ("Pilih dari Katalog", file disalin ke folder `hero-slides/` agar slide dan produk tidak saling bergantung) atau diunggah baru (WebP), ditambah keterangan foto (otomatis diisi nama produk bila kosong) dan satu label kecil opsional di pojok foto. Penghapusan slide wajib dikonfirmasi dan baru berlaku setelah Simpan.
  - Judul & Subjudul dinamis (setiap isian berlabel terlihat "Judul seksi" dan "Deskripsi singkat") untuk seluruh seksi Beranda: Seksi Koleksi Pilihan, Cerita & Ulasan, Cara Pemesanan, Tanya Jawab (FAQ), dan Workshop Studio.
- **Tab 2: Navbar & Footer (`navbar_footer`):**
  - Nama Brand studio (default: "Shafina Craft").
  - Subtitle Slogan Navbar (default: "Kriya & Rajutan Padang").
  - Banner Pengumuman Promo Atas (sakelar aktif/nonaktif dan teks promo gratis ongkir).
  - Deskripsi singkat studio di Footer.
  - Tautan Media Sosial Resmi: Instagram, TikTok, Facebook (`FaFacebook`), dan WhatsApp.
  - Teks Hak Cipta (*Copyright*).
- **Tab 3: Workshop Studio & Kontak (`workshop_contact`):**
  - Alamat Fisik Lengkap Workshop Padang (100% dinamis, nilai default: Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Kec. Koto Tangah, Kota Padang, Sumatera Barat 25176).
  - Nama Kota (default: "Kota Padang").
  - Satu Nomor WhatsApp toko yang divalidasi (format 08xx/62xx) dengan pratinjau dan tautan uji; penyimpanan diblokir bila nomor tidak valid.
  - Tautan Google Maps (dari tombol Bagikan) dan kode "Sematkan peta"; keduanya divalidasi sebelum disimpan.
  - Jam operasional studio kriya.
- **Tab 4: Aturan Pre-Order & Rekening (`po_rules_bank`):**
  - Pilihan Mode Tampilan Katalog Toko (Model Bisnis): *Hybrid Adaptif*, *Toko E-Commerce*, atau *Galeri Portofolio*.
  - Down Payment / DP ditampilkan tetap 20% sebagai aturan usaha (tidak dapat diubah dari dashboard).
  - Lama pengerjaan PO per kategori ditampilkan sebagai satu isian untuk setiap kategori yang dibuat admin di menu Kategori (tersimpan di `categories.default_po_days`), bukan tiga isian tetap Rajutan/Aksesoris/Souvenir.
  - Estimasi Default Durasi PO per Kategori (Rajutan ~30 hari, Aksesoris ~14 hari, Souvenir ~14 hari).
  - Cakupan wilayah Gratis Ongkir (default: "Sekitaran Kota Padang").
  - Daftar Rekening Bank Transfer resmi (Bank BCA, Mandiri, BRI, BNI, BSI, dll.) untuk pembayaran DP.

#### E. Manajemen Testimoni Pelanggan (Testimonials Management / CRUD)
Halaman khusus bagi pemilik usaha untuk mengelola ulasan kepuasan pelanggan yang tampil di landing page publik:
- **Daftar Testimoni:** Melihat seluruh testimoni masuk dengan ringkasan nama pembeli, rating bintang, cuplikan ulasan, tanggal, dan status aktif.
- **Tambah Testimoni Baru:**
  - Form nama pelanggan dan kota asal opsional (misal: "Padang", "Bukittinggi", "Jakarta"); bila kosong, kota tidak ditampilkan (tanpa isian otomatis "Kota Padang").
  - Skor rating ulasan (skala bintang 1 sampai 5).
  - Teks ulasan / feedback kepuasan produk kriya/rajutan.
  - Keterangan produk yang dibeli (opsional).
  - Upload foto profil pembeli atau screenshot bukti kepuasan dari chat WhatsApp / media sosial ke Supabase Storage.
- **Edit & Moderasi:** Mengoreksi teks atau memperbarui status testimoni sewaktu-waktu. Bila ada ulasan baru, halaman terbuka langsung di tab "Menunggu" dengan tombol utama 44px "Setujui & Tampilkan"; jumlah ulasan menunggu tampil sebagai badge di navigasi admin.
- **Kontrol Publikasi:**
  - Switch `isActive`: Menentukan apakah ulasan tampil di landing page publik.
  - Switch `isFeatured`: Menjadikan ulasan tampil di deretan terdepan / carousel utama.
- **Hapus Testimoni:** Menghapus testimoni yang tidak diinginkan beserta file fotonya dari storage secara otomatis.

#### F. Manajemen Tanya Jawab / FAQ (FAQ Management / CRUD)
Halaman khusus bagi pemilik usaha untuk menambah, mengedit, dan mengatur butir tanya jawab yang tampil pada accordion FAQ di landing page publik (`src/pages/admin/AdminFaqsPage.jsx`):
- **Daftar FAQ:** Menampilkan seluruh pertanyaan, jawaban ringkas 2 baris (ketuk untuk membaca semua), penanda "Tampil di Beranda" untuk 3 FAQ aktif teratas, dan tombol Tampilkan/Sembunyikan.
- **Tambah / Edit FAQ:** Form pertanyaan (`question`), jawaban lengkap (`answer`), dan status publikasi (`is_active`). `display_order` tidak diketik manual: FAQ baru otomatis ditempatkan di urutan terakhir.
- **Urutan Tampilan:** Tombol naik/turun 44px; urutan dinormalkan menjadi 1..n sehingga tidak ada nomor ganda.
- **Hapus FAQ:** Menghapus butir FAQ yang sudah usang atau tidak relevan lagi.

#### F.1. Manajemen Galeri Pesanan (AdminGalleryPage — `/admin/gallery`)
- **Daftar Foto:** Grid kartu foto (2 kolom HP, 3 tablet, 4 desktop) berisi judul, kategori, keterangan, tombol naik/turun 44px, Edit, Hapus, dan Tampilkan/Sembunyikan dengan toast Urungkan.
- **Tambah / Edit:** Satu entri = satu foto. Foto diunggah dari galeri HP atau dipilih dari katalog ("Pilih dari Katalog", file disalin ke folder `gallery/`), lalu judul pesanan, keterangan opsional, kategori opsional, dan status tampil. Foto baru otomatis di urutan terakhir.
- **Hapus:** Konfirmasi bernama; file foto di Storage ikut dihapus.
- **Pindahkan Data Lama:** Bila masih ada produk berpenanda lama `is_portfolio`, halaman menampilkan tombol "Pindahkan" yang menyalin foto & keterangannya ke Galeri lalu melepas penandanya. Produk tetap ada di katalog.

#### G. Pola Interaksi Seragam Dashboard Admin
- **Perubahan Cepat dengan Urungkan:** Toggle status (Ready/PO, tampil/sembunyi, unggulan, setujui ulasan) disimpan langsung dan memunculkan toast 6 detik dengan tombol "Urungkan"; bila gagal, tampilan dikembalikan dan pesan ramah ditampilkan.
- **Konfirmasi Hapus Bernama:** Setiap penghapusan memakai dialog yang menyebut nama item; error penghapusan tampil di dalam dialog.
- **Perlindungan Isian Belum Disimpan:** Modal form menanyakan "Buang perubahan?" sebelum ditutup; halaman Pengaturan memperingatkan saat tab peramban ditutup sebelum menyimpan.
- **Pengaturan dari Server Saja:** Pengaturan Usaha tidak disimpan di localStorage; status "Tersimpan ke server" atau pesan gagal selalu ditampilkan secara jujur.
- **Notifikasi Simpan Seragam:** Hasil simpan Pengaturan (berhasil maupun gagal validasi/server) tampil sebagai toast yang sama dengan halaman Produk, Kategori, Ulasan, dan FAQ.
- **Foto Tidak Menumpuk:** Foto yang diganti atau dihapus di formulir dihapus dari Supabase Storage setelah simpan berhasil; unggahan di formulir yang dibatalkan ikut dihapus; menghapus produk, kategori, atau ulasan ikut menghapus fotonya.
- **Navigasi Ponsel Ringkas:** Navigasi bawah admin di HP hanya 4 tab (Produk, Galeri, Ulasan, Lainnya). Menu yang jarang dipakai (Kategori, FAQ, Pengaturan) beserta Lihat Etalase dan Keluar ada di lembar "Lainnya", sehingga label tidak perlu disingkat dan target sentuh lega.
- **Istilah Ramah Pemilik:** Slug dibuat otomatis dan tersembunyi di "Pengaturan lanjutan"; tab Subkategori diberi label "Jenis Produk".

---

## 6. Aturan Bisnis (Business Logic)

| No | Parameter | Aturan Bisnis |
|:---|:---|:---|
| 1 | **Kategori Produk** | Souvenir, Aksesoris, Rajutan. |
| 2 | **Estimasi Waktu PO Berbasis Subkategori** | Menerapkan **Hierarki Durasi Terpadu**:<br>1. **Prioritas 1 (Subkategori Produk):** Mengikuti nilai `po_duration_days` pada subkategori produk (misal: Tas Rajut 30 hari, Boneka 14 hari, Gantungan Kunci 7 hari).<br>2. **Prioritas 2 (Kategori Induk / Fallback):** Nilai `default_po_days` pada tabel kategori (Rajutan 30 hari, Aksesoris/Souvenir 14 hari) untuk produk tanpa subkategori.<br>3. **Prioritas 3 (Global Usaha):** Pengaturan durasi standar di Pengaturan Usaha (`business_settings`). |
| 3 | **Skema Pembayaran & DP** | **Ready Stock:** **TIDAK ADA DP** (Pembayaran langsung lunas 100% di awal sebelum dikirim).<br>**Pre-Order (PO):** Wajib Down Payment (DP) minimal **20%** dari total estimasi harga, dengan sisa pelunasan (80%) dilakukan setelah produk selesai dibuat sebelum pengiriman. |
| 4 | **Ketentuan Ongkos Kirim** | **Gratis Ongkir** untuk wilayah sekitaran Kota Padang. Di luar Kota Padang, tarif ekspedisi ditanggung oleh pemesan (JNE/J&T/SiCepat). |
| 5 | **Sifat Harga & Model Katalog Hybrid** | Fleksibel / Dinamis (*Price subject to change*). Menerapkan Model Hybrid Adaptif (Opsi C): mendukung harga tetap, harga rentang *"Mulai dari Rp..."*, serta opsi sembunyikan harga (*"Harga Kustom Konsultasi"*) per produk atau mode toko global (*hybrid*, *ecommerce*, *gallery*). |
| 6 | **Kelengkapan Profil Usaha** | Seluruh data operasional (Nama brand, subtitle slogan navbar, deskripsi, alamat lengkap Padang, link Google Maps, kontak WA, rekening transfer bank, dan link medsos) dikelola penuh oleh admin melalui dashboard. |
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
