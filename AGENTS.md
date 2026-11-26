# AGENTS.md — Petunjuk Kerja & Standar Rekayasa untuk Agen AI
## Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)

---

## 1. Konteks Repositori & Gambaran Proyek

Repositori ini ditujukan untuk membangun aplikasi web **Shafina Craft**, sebuah UMKM yang bergerak di bidang kriya (souvenir, aksesoris, dan rajutan *handmade*) berbasis di Kota Padang, Sumatera Barat. 

Aplikasi ini memiliki 2 bagian utama:
1. **Landing Page Publik:** Menampilkan katalog interaktif produk (ready stock vs custom PO), form pemesanan kalkulator DP & ongkir, dan generator pesan otomatis ke WhatsApp.
2. **Dashboard Admin Web:** Tempat pemilik usaha mengunggah foto produk langsung dari galeri HP/laptop, memperbarui harga dinamis, serta mengelola ketersediaan stok produk.

Setiap Agen AI yang bekerja pada repositori ini **WAJIB** membaca dan mematuhi dokumen spesifikasi berikut:
- [docs/PRD.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/PRD.md): Rincian kebutuhan produk, persona pengguna, dan fitur.
- [docs/ARCHTECTURE.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/ARCHTECTURE.md): Arsitektur teknis, skema Supabase PostgreSQL, struktur direktori, dan deployment.
- [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md): Desain visual *Soft Pastel Aesthetic*, palet warna, tipografi, dan spesifikasi komponen.
- [docs/WIREFRAMES.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/WIREFRAMES.md): Cetak biru wireframe tata letak visual 3 tingkatan (Mobile, Tablet, Desktop).
- [docs/INSTALLATION_GUIDE.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/INSTALLATION_GUIDE.md): Panduan instalasi paket dependensi dan setup awal proyek.
- [docs/IMPLEMENTATION_STEPS.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/IMPLEMENTATION_STEPS.md): Panduan langkah demi langkah implementasi kode mandiri bagi pengembang.

---

## 2. Aturan Bisnis Wajib (Invariants / Non-Negotiable Rules)

Agen AI tidak boleh melanggar atau mengubah aturan bisnis inti berikut tanpa izin eksplisit dari pengguna:

1. **Estimasi Pre-Order (PO) Berbasis Subkategori (Subcategory-Centric PO Hierarchy):**
   - Waktu pengerjaan produk kriya dan rajutan dikelompokkan secara terstruktur berdasarkan jenis fisik produk pada **Subkategori** (misal: Subkategori *Tas Rajut* ~30 hari, *Boneka Amigurumi* ~14 hari, *Gantungan Kunci Rajut* ~7 hari, *Bros & Aksesoris* ~3-7 hari).
   - Pengaturan durasi pengerjaan PO ditentukan **satu kali saja saat membuat/mengedit Subkategori** (`poDurationDays` di `SubcategoryModal.jsx`). Dengan demikian, form penambahan katalog produk (`ProductModal.jsx`) menjadi sangat ringkas, cepat, dan bersih tanpa perlu menginput ulang hari PO secara manual untuk setiap item.
   - Sistem menerapkan **Hierarki Durasi PO Terpadu**:
     - **Prioritas 1 (Subkategori Produk):** `subcategory.po_duration_days` yang diatur langsung pada subkategori produk.
     - **Prioritas 2 (Kategori Induk / Fallback Menengah):** `category.default_po_days` pada tabel `categories` (standar: Rajutan 30 hari, Aksesoris/Souvenir 14 hari) apabila produk tidak memiliki subkategori (*Tanpa Subkategori*).
     - **Prioritas 3 (Global Usaha / Fallback Dasar):** Pengaturan durasi standar di Pengaturan Usaha (`business_settings`).
   - Badge kartu produk di katalog publik dan modal pemesanan kalkulator DP (`OrderModal.jsx`) otomatis menampilkan estimasi durasi presisi dari subkategori produk tersebut (misal `PO ~7 Hari`, `PO ~14 Hari`, `PO ~30 Hari`) secara transparan dan menyertakannya ke draf pesan WhatsApp.
2. **Skema Pembayaran & Down Payment (DP):**
   - **Ready Stock (Stok Siap Kirim):** **TIDAK ADA DP** (Pembayaran langsung lunas 100% di awal pemesanan sebelum barang dikirim).
   - **Pre-Order (PO / Pesanan Khusus):** Wajib DP minimal **20%** dari total harga estimasi sebagai tanda jadi/komitmen pembuatan. Sisa pembayaran (80%) dilunasi setelah pesanan selesai dibuat dan sebelum produk dikirim.
   - **Keranjang Belanja Campuran (Mixed Cart Multi-Item):** Porsi barang Ready Stock dibayar lunas 100%, porsi barang Pre-Order dibayar DP minimal 20%. Total transfer awal = Lunas Ready + DP 20% PO. Sisa 80% porsi PO dilunasi saat pengerjaan selesai sebelum pesanan dikirim.
3. **Ketentuan Ongkos Kirim:**
   - **Sekitaran Kota Padang:** **GRATIS ONGKIR** (*Free Shipping*) dengan 2 opsi penerimaan: Diantar langsung ke alamat pembeli (Gratis Ongkir) atau Ambil Sendiri ke workshop fisik Shafina Craft (Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Padang).
   - **Luar Kota Padang:** Ongkir **ditanggung oleh pembeli** via jasa ekspedisi (JNE, J&T, SiCepat, dll.). Estimasi ongkir dihitung dan dikonfirmasi langsung oleh admin via WhatsApp setelah pembeli mengirimkan rincian pesanan.
4. **Fleksibilitas Harga & Model Katalog Hybrid Adaptif:**
   - Harga produk kriya dan rajutan dapat berubah sewaktu-waktu (*dinamis*).
   - Sistem menerapkan **Model Katalog Hybrid Adaptif**:
     - Mendukung harga tetap untuk produk ready stock, harga *"Mulai dari Rp..."* untuk kustomisasi katalog, serta opsi *"Sembunyikan Harga / Konsultasi WhatsApp"* (`hide_price = true`) untuk karya kriya kustom eksklusif yang memerlukan negosiasi bahan dan tingkat kerumitan dari nol.
     - Mendukung sakelar mode katalog global di Pengaturan Usaha (`catalog_mode`: `'hybrid'`, `'ecommerce'`, atau `'gallery'`) yang dikelola langsung oleh admin melalui dashboard.
     - Kartu produk berharga menampilkan nominal Rupiah dan tombol keranjang, sedangkan kartu produk tanpa harga menampilkan badge konsultasi dan tombol tanya pengrajin via WhatsApp.
5. **Finalisasi Pemesanan 3-Mode (Hybrid Web to WhatsApp):**
   - **Mode 1 (Ready Stock Direct):** Beli langsung produk fisik yang ada di etalase tanpa ubahan. Pembayaran lunas 100% tanpa DP sebelum barang dikirim.
   - **Mode 2 (Custom Modifikasi Katalog):** Pembeli memilih produk katalog dan meminta penyesuaian (warna benang pastel, tambah inisial nama bordir, atau catatan ukuran/tali). Otomatis masuk status **Pre-Order (PO)** dengan estimasi waktu kategori (Rajutan ~30 hari, Aksesoris ~14 hari) dan skema **Wajib DP minimal 20%**.
   - **Mode 3 (Custom Bebas Desain Sendiri):** Pembeli membawa foto model sendiri (Pinterest, Instagram, sketsa) melalui tombol *"Konsultasi Desain Custom"*. Foto referensi dipilih dari galeri perangkat dan diunggah ke Supabase Storage bucket `custom-references` menghasilkan tautan publik yang otomatis masuk ke draf WhatsApp (sehingga WhatsApp menampilkan *rich card preview*). Biaya dan durasi dikonfirmasi admin via WhatsApp dengan DP minimal 20%.
6. **Kebijakan Nol Emoji (Zero Emoji Policy):**
   - Seluruh Agen AI **DILARANG KERAS** menggunakan karakter emoji Unicode pada seluruh bagian repositori, baik pada kode sumber (TSX, JSX, HTML, CSS), string teks UI antarmuka, komentar kode, pesan commit, maupun file dokumentasi.
   - Semua representasi grafis, indikator status, dan badge penanda **WAJIB** menggunakan komponen ikon SVG resmi (`lucide-react` untuk UI sistem dan `react-icons` untuk logo aplikasi/media sosial).
7. **Kewajiban Pendekatan Mobile-First (Mobile-First Development Mandate):**
   - Ketika memulai proses penulisan kode antarmuka (komponen, halaman, atau styling), seluruh Agen AI **WAJIB** memulai dari viewport **Mobile (< 768px)** terlebih dahulu sebagai basis penataan gaya (*unprefixed base classes* di Tailwind CSS).
   - Dilarang keras menerapkan pendekatan *desktop-first* (menata tampilan layar lebar terlebih dahulu lalu merampingkannya).
   - Peningkatan ke ukuran layar lebih besar (*progressive enhancement*) dilakukan bertahap menggunakan prefix `md:` khusus untuk **Tablet (768px - 1023px)** dan prefix `lg:` / `xl:` untuk **Desktop (>= 1024px)**.
8. **Kewajiban Sinkronisasi Lintas-Berkas Spesifikasi (Cross-File Specification Invariant):**
   - Proyek ini dikendalikan oleh 7 berkas spesifikasi utama: `docs/PRD.md`, `docs/ARCHTECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/WIREFRAMES.md`, `AGENTS.md`, `docs/INSTALLATION_GUIDE.md`, dan `docs/IMPLEMENTATION_STEPS.md`.
   - Setiap kali terjadi penambahan fitur baru, perubahan skema database, modifikasi alur bisnis, maupun pembaruan arsitektur pada salah satu berkas, seluruh Agen AI **WAJIB** secara otomatis dan serempak memperbarui berkas spesifikasi lainnya agar seluruh dokumentasi selalu 100% selaras tanpa kontradiksi.
9. **Pengelolaan Testimoni Terpusat di Admin & Input Mandiri Pembeli (Centralized Testimonials & Customer Submission):**
   - Konten ulasan pelanggan wajib dikelola secara dinamis melalui portal admin (`src/pages/admin/AdminTestimonialsPage.jsx`) dan tersimpan di tabel database Supabase `testimonials`.
   - Pelanggan diizinkan mengirimkan ulasan pengalaman secara mandiri melalui modal formulir di Beranda publik (`src/components/landing/CustomerReviewModal.jsx`) dengan status otomatis nonaktif (`is_active = false` / Menunggu Moderasi).
   - Pengelola/admin bertindak sebagai kurator penuh yang memvalidasi, menyetujui dengan satu klik (*one-click approve*), dan menandai ulasan unggulan (`is_featured`) sebelum tampil di Beranda publik. Dilarang keras menuliskan ulasan secara kaku (*hardcoded*) di antarmuka publik.
10. **Standar Rekayasa Junior-Friendly & Pemisahan Error (Junior-Friendly Engineering Mandate):**
    - **Bahasa Penamaan (Industry-Standard English Naming):** Seluruh nama variabel, konstanta, fungsi, parameter, nama berkas (*files*), dan nama direktori (*folders*) **WAJIB 100% menggunakan Bahasa Inggris standar industri** (misal: `calculateTotalPrice()`, `isFreeShipping`, `orderPayload`, `ProductCard.jsx`). Dilarang keras mencampur bahasa (*Indoglish*) pada nama teknis (misal: dilarang `hitungTotal`, `dataBarang`, `simpanProduk`).
    - **Bahasa Komentar & Penjelasan Kode (Beginner-Friendly Indonesian Comments):** Seluruh komentar penjelasan di dalam kode **WAJIB 100% menggunakan Bahasa Indonesia yang ramah pemula, komunikatif, edukatif, dan memiliki nomor urut langkah pengerjaan yang runtut** (contoh: `// Langkah 1: Memeriksa validasi input form pembeli`, `// Langkah 2: Menghitung rincian pembayaran`, `// Langkah 3: Mengirim pesan ke WhatsApp`).
    - **Pemisahan Ketat Penanganan Error (Strict Error Separation):**
      - **Untuk Pengguna (User-Facing):** Selalu gunakan pesan yang aman, ramah, menenangkan, tidak teknis, dan tidak spesifik (misal: *"Maaf, terjadi kendala saat memuat katalog produk. Silakan coba beberapa saat lagi atau hubungi kami via WhatsApp."*). Dilarang keras mengekspos stack trace, raw query, atau kode internal Supabase/database ke layar pengguna.
      - **Untuk Pengembang (Developer-Facing):** Wajib mencatat (*log*) rincian teknis error secara lengkap di konsol pengembang (mencakup tag modul/fungsi, status kode, `error.code`, `error.message`, payload input, dan `error.stack`) untuk mempercepat proses *debugging*.
11. **Kebijakan Peniadaan Badge Dekoratif Judul Seksi (Elimination of Redundant Section Badges):**
    - Seluruh Agen AI **DILARANG** menyematkan badge pil teks dekoratif di atas judul seksi landing page publik (seperti *"Koleksi Pilihan"*, *"Informasi Penting"*, *"Kepuasan Pelanggan"*, *"Lokasi Fisik"*, atau teks dekoratif sejenis).
    - Header setiap seksi halaman publik harus bersih dan langsung berfokus pada dua elemen utama: Judul (`<h2>`) dan Deskripsi (`<p>`).
    - Penggunaan badge semantik hanya diperbolehkan untuk data fungsional: status stok (`Ready Stock` / `PO`), estimasi hari durasi PO, badge penanda `Gratis Ongkir Padang`, serta status kurasi admin (`Terfavorit`).
12. **Pengelolaan FAQ Dinamis Terpusat di Admin (Centralized FAQ Management):**
    - Konten tanya jawab umum (FAQ) wajib dikelola secara dinamis melalui portal admin (`src/pages/admin/AdminFaqsPage.jsx`) dan tersimpan di tabel database Supabase `faqs` (mendukung nomor urut `display_order` dan toggle status publikasi `is_active`). Dilarang keras menuliskan tanya jawab secara kaku (*hardcoded*) di kode antarmuka publik.
13. **Autentikasi Admin Ganda & Pembatasan Email Whitelist (Dual Admin Auth & Google Whitelist):**
    - Dashboard pengelola (`/admin/login`) wajib mendukung autentikasi ganda: login konvensional email & password dan Single Sign-On **"Masuk dengan Google"** (Google OAuth 2.0 via Supabase Auth).
    - Tombol Google Sign-In wajib menggunakan logo resmi `FaGoogle` dari `react-icons/fa6` sesuai strategi dual-library.
    - Sistem wajib memverifikasi akun Google terhadap daftar email pengelola yang diizinkan (`VITE_ALLOWED_ADMIN_EMAILS`). Akun Google di luar whitelist wajib ditolak dengan pembatalan sesi (*sign out*) otomatis dan pesan aman ramah pengguna tanpa kebocoran informasi teknis.
14. **Standarisasi Gerak Lembut & Aksesibilitas Reduksi Gerak (Artisanal Motion Mandate):**
    - Seluruh transisi UI dan mikro-interaksi wajib mematuhi skala durasi (Fast 150-200ms, Normal 250-300ms, Slow 350-500ms, Ambient 3.5s) dan kurva easing lembut (`ease-soft-out`, `ease-soft-in-out`) dari [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md).
    - Seluruh animasi UI interaktif (dialog modal, drawer belanja, carousel ulasan, expand FAQ accordion, banner notifikasi, dan tombol interaktif) wajib mengimplementasikan pustaka **`motion` (`v14.14.x` via `motion/react`)** dengan model fisika pegas lembut (`type: "spring", damping: 25, stiffness: 300`) serta `<AnimatePresence>` untuk transisi keluar (*exit animation*) yang mulus.
    - Seluruh animasi wajib berbasis akselerasi GPU (`transform` dan `opacity`) demi menjamin 60 FPS bebas jank di layar ponsel pintar.
    - Tombol melayang WhatsApp (FAB) wajib menerapkan efek denyut mengambang lembut (*subtle floating pulse*) berulang setiap 3.5 detik untuk memikat pembeli secara santun.
    - Seluruh efek gerak wajib menghormati preferensi aksesibilitas pengguna via varian Tailwind `motion-reduce:` (`motion-reduce:animate-none motion-reduce:transition-none motion-reduce:transform-none`) dan dukungan reduksi gerak bawaan peramban.
15. **Struktur Multi-Page, Rute Terdedikasi & Penyelarasan Katalog Langsung vs Galeri Portofolio (Multi-Page & Dedicated Routes Mandate):**
    - **Arsitektur Halaman Publik Multi-Page Terdedikasi:**
      - `/` (**Beranda / HomePage**): Pintu gerbang utama bergaya Soft Artisanal berbasis alur Storytelling 7 Bab Kompak yang padat konversi: Bab 1 Hero dengan headline Fraunces *"Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita"* dan slideshow foto langsung di bawah judul pada layar ponsel yang HANYA tampil bila admin sudah menambah slide di Pengaturan (tanpa foto produk cadangan; bila kosong, kolom foto disembunyikan dan teks memakai lebar penuh) ditutup motif `StitchDivider`, Bab 2 Seksi Koleksi Pilihan Berharga Nyata (`FeaturedProductsSection` berfitur tombol pesan modal & keranjang cepat, kondisi gagal-muat dengan tombol Coba Lagi), Bab 3 Seksi Ulasan & Kepuasan Pelanggan (`Testimonials` slider carousel interaktif auto-play 4s yang berhenti saat disentuh/difokus/kurangi gerak, touch-swipe & tombol formulir input ulasan mandiri pembeli `CustomerReviewModal` dengan moderasi admin), Bab 4 Seksi Alur Pemesanan Tab 2-Mode (`HowToOrderSection` Ready Stock lunas 100% vs Custom PO DP 20%, durasi PO dibaca dari subkategori), Bab 5 Souvenir Acara & Pesanan Banyak (`EventOrderSection`: formulir jumlah, tanggal acara, dan anggaran per pcs yang diteruskan ke WhatsApp sebagai pertanyaan Pre-Order DP 20%), Bab 6 Tanya Jawab Ringkas (`HomeFaqSection` Top 3 FAQ dinamis bertautan ke `/ketentuan`), serta Bab 7 Informasi Workshop Fisik Padang (`HomeStudioSection` yang hanya menampilkan alamat/jam/Maps yang benar-benar diisi admin dengan CTA utama jadwal kunjungan via WhatsApp & tautan ke `/tentang`). Seluruh tautan WhatsApp publik dilarang memakai nomor cadangan: bila `whatsapp_number` belum tersedia, tombol disembunyikan atau menampilkan pesan ramah. Seksi redundan (Showcase Kategori, Cerita Pengrajin, dan Pratinjau Galeri) dieliminasi dari Beranda karena telah disajikan secara komprehensif pada halaman terdedikasi masing-masing (`/katalog`, `/tentang`, dan `/galeri`).
      - `/katalog` (**Katalog Belanja Transparan Langsung**): Menyajikan seluruh etalase produk aktif secara langsung (*Direct Product Grid*) tanpa hambatan 2-tier drilldown, dilengkapi **Filter Pills Horizontal** kategori scrollable di HP (`Semua`, `Rajutan`, `Aksesoris`, `Souvenir`) dengan counter jumlah produk, pencarian real-time, filter status (*Ready Stock* vs *PO*), **Bilah Ringkasan Hasil & Pengurutan Produk** (counter dinamis produk & dropdown sort berikon `ArrowUpDown` dengan urutan awal default `newest` / Terbaru, `featured` / Favorit, `price_asc` / Termurah, `price_desc` / Termahal), kartu produk hybrid berfitur kalkulator DP & keranjang belanja dalam **grid 2 kolom di ponsel** (3 desktop, 4 layar lebar), kondisi memuat (skeleton) dan gagal-muat (tombol Coba Lagi) yang terpisah, serta **satu blok penutup** berisi Konsultasi Desain Custom, tautan pesanan souvenir acara (`/#souvenir-acara`), dan tautan ke Galeri. Seluruh kontrol filter minimal 44px dan counter kategori dihitung dengan aturan pencocokan yang sama dengan filter (termasuk subkategori multi-induk).
      - `/galeri` (**Galeri Karya & Pesanan**): Berjudul *"Galeri Karya"* dan menampilkan GABUNGAN foto pesanan custom dari tabel `gallery_items` (dikelola di `src/pages/admin/AdminGalleryPage.jsx`, tampil lebih dulu dengan keterangan "Pesanan custom") dan seluruh foto produk katalog. Halaman `/katalog` hanya berisi produk reguler; pesanan custom tidak pernah tampil di sana. Subjudul hanya menyebut "pesanan custom pelanggan" bila memang ada fotonya. Tata letak **Masonry Grid ala Pinterest** (2 kolom HP, 3 Tablet, 4 Desktop dengan rasio foto alami), ubin berupa tombol yang bisa difokus keyboard dengan keterangan terlihat di bawah foto dan tinggi minimum saat memuat, filter kategori pills & counter karya, **Lightbox layar penuh** berfitur gestur geser, panah 44px, keyboard arrow, semantik dialog, serta tombol *"Pesan Model Ini"* (WhatsApp, menyertakan estimasi PO) dan *"Lihat di Katalog"*, ditutup satu blok ajakan (Kirim Foto Referensi & Buka Katalog).
      - `/ketentuan` (**Ketentuan Pemesanan**): Halaman bacaan berurutan dengan heading yang benar: Alur pesanan 4 langkah, Pembayaran (Ready lunas 100%, PO DP minimal 20%, aturan keranjang campuran, dan contoh hitungan DP yang dihitung otomatis), tabel **Lama pengerjaan Pre-Order yang dibaca dari subkategori** (tanpa angka durasi tetap di kode), Pengiriman (alamat workshop dari Pengaturan Usaha), Souvenir acara & pesanan banyak, lalu **Accordion FAQ Dinamis Fokus Tunggal** tanpa kartu bertumpuk, dan penutup bantuan (WhatsApp & Lihat Katalog).
      - `/tentang` (**Tentang Kami & Workshop Studio**): Halaman profil studio berbasis **Alur 4 Bab Terfokus** yang **bebas klaim tanggal, angka penjualan, atau sejarah yang belum dikonfirmasi pemilik**: Bab 1 Header & cerita studio berdampingan kolase 3 foto karya asli, Bab 2 *"Bagaimana satu karya dibuat"* (4 langkah proses) dan 3 nilai studio, Bab 3 Workshop Fisik & Peta (`LocationMapSection` yang membaca alamat/jam/Maps 100% dari Pengaturan Usaha tanpa nilai cadangan di kode, CTA utama Atur Jadwal Kunjungan via WA, Buka Google Maps, Salin Alamat, dan lapisan cadangan peta), serta Bab 4 ajakan penutup (Buka Katalog & Konsultasi Desain Custom).
    - **Komponen ScrollToTop Terintegrasi:**
      - Terpasang pada root `<BrowserRouter>` di `App.jsx` (`src/components/common/ScrollToTop.jsx`) untuk menjamin setiap pergantian rute selalu mengembalikan posisi gulir ke paling atas layar `(0, 0)` secara instan, sekaligus mendukung smooth scroll jika terdapat target hash anchor.
    - **Manajemen Kategori Dinamis Terpusat di Admin:**
      - Seluruh kategori kriya dikelola secara dinamis melalui portal admin (`src/pages/admin/AdminCategoriesPage.jsx` dan `src/components/admin/CategoryModal.jsx`) yang tersimpan di tabel database Supabase `categories` (mendukung slug id, nama, deskripsi, estimasi standar hari/label PO, foto sampul WebP, urutan tampilan, dan toggle publikasi `is_active`). Dilarang keras membatasi kategori dengan *hardcoded check constraint* pada skema database.
16. **Pengaturan Landing Page Terpadu & Sistem Subkategori Multi-Induk (Unified Landing Settings & Multi-Parent Subcategories Mandate):**
    - **Pengaturan Usaha & Landing Page 4-Tab Terpadu:** Seluruh konfigurasi antarmuka etalase dikelola terpusat di `src/pages/admin/AdminSettingsPage.jsx` dalam 4 tab terorganisir:
      - Tab 1 (`home_sections`): Tampilan Beranda & Seksi (Hero headline Fraunces, subtitle, tombol CTA, auto-sliding photo carousel dengan foto dipilih dari katalog (disalin ke `hero-slides/`) atau diunggah, judul & subjudul seksi Koleksi, Testimoni, Cara Pesan, FAQ, dan Workshop).
      - Tab 2 (`navbar_footer`): Navbar & Footer (Nama brand, subtitle slogan navbar, banner pengumuman promo atas aktif/nonaktif, deskripsi profil footer, tautan medsos resmi: Instagram, TikTok, Facebook via `FaFacebook`, dan teks hak cipta copyright).
      - Tab 3 (`workshop_contact`): Workshop & Kontak (Alamat fisik Padang 100% dinamis dan bebas diubah dari default awal Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, kota, nomor WA, Google Maps URL, dan iframe embed Google Maps).
      - Tab 4 (`po_rules_bank`): Aturan PO & Rekening (mode katalog Campuran/Toko/Galeri, DP tetap 20% yang hanya ditampilkan, durasi standar PO per kategori yang mengikuti daftar kategori di menu Kategori, gratis ongkir wilayah Padang, dan rekening bank transfer).
    - **Sistem Subkategori Multi-Induk & Durasi PO Terpusat:**
      - Subkategori dikelola di portal admin (`src/pages/admin/AdminCategoriesPage.jsx` tab 'Jenis Produk' dan `src/components/admin/SubcategoryModal.jsx`) dengan relasi multi-parent ke 1 atau lebih kategori utama serta pengaturan estimasi durasi PO bawaan subkategori (`poDurationDays`).
      - Form tambah/edit produk (`src/components/admin/ProductModal.jsx`) dirancang ringkas dan bersih: mengambil data subkategori secara real-time dari Supabase, mengelompokkan opsi yang cocok dengan kategori utama di bagian atas, dan otomatis menerapkan durasi PO dari subkategori terpilih tanpa memerlukan input manual berulang dari admin.
      - Halaman katalog belanja publik (`/katalog`) menyajikan **Baris Pil Subkategori Adaptif 2-Tier** di bawah kategori utama untuk penelusuran instan dan pencarian silang multi-kategori.
17. **Pola Interaksi Dashboard Admin yang Aman & Ramah Pemilik (Safe Owner-Friendly Admin Mandate):**
    - **Server Satu-Satunya Sumber:** Pengaturan Usaha dibaca dan disimpan hanya ke Supabase (`src/lib/supabase/settings.js`); dilarang menyimpan salinan pengaturan di `localStorage`. Status simpan wajib jujur ("Tersimpan ke server" atau pesan gagal), dan halaman Pengaturan memperingatkan (`beforeunload`) saat ada perubahan belum disimpan.
    - **Perubahan Cepat dengan Urungkan:** Toggle status di daftar admin (Ready/PO, tampil/sembunyi, unggulan, setujui ulasan) disimpan langsung dan memunculkan toast `useAdminToast` dengan tombol "Urungkan"; bila gagal, tampilan dikembalikan dan pesan ramah ditampilkan.
    - **Notifikasi Seragam:** Seluruh hasil simpan di admin, termasuk Pengaturan Usaha, memakai toast `useAdminToast` (bukan banner sukses/gagal terpisah).
    - **Foto Tidak Menumpuk:** Foto yang diganti/dihapus wajib dihapus dari Supabase Storage via `useImageCleanup` SETELAH simpan berhasil (bukan saat tombol Hapus ditekan), dan menghapus item ikut menghapus fotonya via `deleteImageByPublicUrl`.
    - **Galeri Pesanan Terpisah dari Katalog:** Foto hasil pesanan custom dikelola di menu Admin > Galeri dan tampil di `/galeri` bersama foto katalog, tetapi tidak di `/katalog` (`gallery_items`: satu foto, judul, keterangan, kategori opsional, urutan naik/turun, tampil/sembunyi). Foto dari katalog disalin ke folder `gallery/` (bukan dipakai bersama). Penanda lama `products.is_portfolio` tidak lagi diisi dari form produk dan dipindahkan lewat tombol "Pindahkan" di halaman Galeri admin.
    - **Navigasi Admin Ponsel Ringkas:** Di layar < 768px navigasi bawah maksimal 4 tab: menu harian (Produk, Galeri, Ulasan dengan badge menunggu) + "Lainnya" (`AdminMoreSheet.jsx`) yang menampung Kategori, FAQ, Pengaturan, Lihat Etalase, dan Keluar. Tablet & desktop tetap menampilkan semua menu. Menu baru yang jarang dipakai wajib masuk "Lainnya", bukan menambah tab bawah.
    - **Dialog Standar:** Seluruh modal form admin memakai `AdminDialog` (perlindungan "Buang perubahan?"), dan seluruh penghapusan memakai `ConfirmDialog` yang menyebut nama item.
    - **Urutan Tanpa Mengetik Nomor:** Urutan kategori, jenis produk, dan FAQ diatur dengan `ReorderButtons` naik/turun 44px; item baru otomatis di urutan terakhir.
    - **Sembunyikan Istilah Teknis:** Slug dibuat otomatis (`src/lib/utils/slug.js`) dan hanya tampil di "Pengaturan lanjutan"; error database diterjemahkan ke pesan ramah lewat `src/lib/utils/dbErrorMessage.js`.

---

## 3. Standar Koding & Pedoman Teknis

### 3.1. Framework & Stack (Dengan Versi Spesifik)
- **Vite** dengan **React 19 (v19.3.x)** dan **JavaScript (ESNext/JSX)** sebagai Single Page Application (SPA).
- **React Router DOM (v7.18.x):** Untuk sistem routing deklaratif (halaman publik dan Protected Route admin).
- **Tailwind CSS (v4.3.x):** Menggunakan plugin native `@tailwindcss/vite` untuk modern CSS `@theme` styling (tanpa postcss.config.js).
- **Pustaka Animasi Deklaratif:** **Motion (v14.14.x via `motion/react`)** untuk deklarasi animasi komponen React 19 (`motion.div`, `<AnimatePresence>`, `whileHover`, `whileTap`, accordion height folding, modal backdrop fade, slide-over drawer, dan banner notifikasi).
- **Optimasi Gambar:** `react-lazy-load-image-component (v1.6.3)` untuk lazy loading foto katalog interaktif.
- **Ikonografi Dual-Library:**
  - **Lucide React (v1.76.x):** Untuk semua kontrol antarmuka UI sistem (navigasi, search, filter, badge, modal, CRUD).
  - **React Icons (v5.7.x):** Khusus untuk logo resmi aplikasi & brand media sosial (`react-icons/fa6` untuk `FaWhatsapp`, `FaInstagram`, `FaTiktok`, `FaGoogle`).
- **Supabase (v2.119.x via `@supabase/supabase-js`):**
  - `PostgreSQL Relational Database`: Penyimpanan data dokumen produk, testimoni, dan konfigurasi dengan Row Level Security (RLS).
  - `Supabase Storage`: Penyimpanan berbasis bucket untuk foto produk dan foto testimoni.
  - `Supabase Auth`: Autentikasi pengelola/admin berbasis token sesi JWT dengan dukungan ganda: Email/Password dan Google OAuth 2.0 Single Sign-On.
- **Utility:** `clsx (v2.1.1)` dan `tailwind-merge (v3.7.x)`.

### 3.2. Disiplin Kode (Code Quality)
- **Zero Emoji in Code & UI:** Dilarang menyisipkan emoji Unicode ke dalam antarmuka, teks notifikasi, maupun kode program. Setiap badge (Gratis Ongkir, Estimasi PO, Ready Stock) wajib dirender menggunakan icon SVG resmi (`lucide-react` atau `react-icons`).
- **Junior-Friendly JavaScript:** Menggunakan JavaScript modern (ESNext/JSX) yang bersih, modular, dan terstruktur. Gunakan komentar dokumentasi JSDoc untuk menjelaskan struktur objek data kompleks (misal `Product`, `BusinessSettings`, `OrderPayload`) di direktori `src/constants/` atau fungsi layanan.
- **Disiplin Ketat Mobile-First:**
  - Kode antarmuka wajib dirancang dari ukuran layar terkecil (smartphone 360px - 414px) sebagai styling default tanpa prefix breakpoint Tailwind.
  - Terapkan prefix `md:` secara disiplin hanya untuk adaptasi layout Tablet (768px - 1023px) dan prefix `lg:` / `xl:` untuk Desktop (>= 1024px).
  - Pastikan seluruh elemen interaktif pada mobile memiliki target sentuhan (*touch target*) minimal 44x44px, navigasi jempol yang ergonomis, serta tombol WhatsApp yang selalu mudah dijangkau (*thumb-friendly*).
- **Optimasi Gambar & Konversi Otomatis ke WebP:**
  - Gunakan `react-lazy-load-image-component` untuk rendering gambar katalog secara responsif dan hemat data.
  - Seluruh foto produk, testimoni, maupun foto referensi kustom wajib diproses melalui modul `src/lib/utils/imageCompressor.js` di browser sebelum dikirim ke Supabase Storage: foto di-resize maksimal 1200x1200px dan dikonversi otomatis ke format `.webp` dengan kualitas 85% via HTML5 Canvas (mengurangi ukuran dari 3-8 MB menjadi ~70-150 KB, menghemat kuota Supabase hingga 95% dan membuat loading katalog secepat kilat).
- **Keamanan Supabase:**
  - Jangan mengekspos kredensial rahasia (seperti service role key) di repositori publik.
  - Gunakan file environment `.env` atau `.env.local` dengan prefix `VITE_` (`VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`) yang diakses via `import.meta.env`.

### 3.3. Penerapan Desain Sistem (Design System Fidelity)
- Terapkan tema **Soft Pastel Aesthetic**:
  - Warna utama: Dusty Pink (`#E89BA7` / `primary-500`) dan Soft Lilac (`#C8A2C8` / `secondary-500`).
  - Latar belakang: Warm Cream (`#FFF9F5` / `bg-canvas`).
  - Teks: Charcoal Espresso (`#2E2427`) untuk keterbacaan tinggi yang lembut.
  - Sistem Tipografi Ganda (Dual-Font System):
    - **Judul & Nama Produk (Headings / Display):** **`Fraunces`** (Google Fonts Serif Artisanal) — berkarakter hangat, organik, dan kental dengan estetika kriya/craft studio.
    - **Teks Tubuh, Form, Harga & Kontrol (Body & Buttons):** **`Plus Jakarta Sans`** — sans-serif geometris modern berproporsi bersih yang menjamin angka harga (`tabular-nums`) dan keterbacaan di layar ponsel tetap sempurna.
  - Sudut elemen: Membulat lembut (`rounded-2xl`, `rounded-3xl`, `rounded-full`).
- **Skala Tipografi Responsif 3 Tingkatan (Mobile-First):**
  - Seluruh komponen UI **WAJIB** menerapkan kelas skala tipografi adaptif dari [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md):
    - Display (Hero Headline): `text-3xl md:text-4xl lg:text-5xl font-bold leading-tight`
    - Heading 1 (Section Title): `text-2xl md:text-3xl lg:text-4xl font-bold leading-snug`
    - Heading 2 (Modal & Sub-section): `text-xl md:text-[22px] lg:text-2xl font-semibold`
    - Heading 3 (Product Title & Filter): `text-sm sm:text-base lg:text-lg font-semibold`
    - Body Large (Hero Subtitle): `text-[15px] md:text-base lg:text-lg leading-relaxed`
    - Body Normal (Card Body & Form): `text-sm md:text-[15px] lg:text-base leading-normal`
    - Caption / Small (DP Note & Hints): `text-xs md:text-sm leading-normal`
    - Badge / Micro Text: `text-[11px] md:text-xs font-semibold`
    - Button Text: `text-sm md:text-sm lg:text-base font-semibold`
  - Dilarang keras menggunakan ukuran font statis desktop pada tampilan mobile agar terhindar dari *line-wrap* berlebihan dan elemen terpotong.
- **Standarisasi Gerak & Aksesibilitas (Motion & Reduced-Motion):**
  - Menerapkan pustaka `motion` (`motion/react`) untuk transisi deklaratif berfisika pegas (`type: "spring", damping: 25, stiffness: 300`) pada dialog modal, slide-over drawer keranjang belanja, banner notifikasi, kartu testimoni, dan accordion FAQ.
  - Menerapkan kurva transisi lembut `--ease-soft-out` (`cubic-bezier(0.16, 1, 0.3, 1)`) dan `--ease-soft-in-out` (`cubic-bezier(0.4, 0, 0.2, 1)`).
  - Menggunakan animasi denyut melayang lembut `animate-float-pulse` pada tombol melayang WhatsApp (FAB).
  - Memastikan seluruh efek gerak mendukung `motion-reduce:` agar transisi langsung instan bagi pengguna dengan sensitivitas gerak.

### 3.4. Pedoman Kode Junior-Friendly, Komentar Edukatif & Penanganan Error Terstruktur
Setiap penulisan modul, komponen, fungsi utilitas, dan layanan backend **WAJIB** mengikuti pola berikut:

```javascript
// Contoh Pola Penulisan Junior-Friendly (JavaScript):

/**
 * @typedef {Object} OrderSummaryPayload
 * @property {string} productId - ID produk
 * @property {number} unitPrice - Harga satuan produk
 * @property {number} orderQuantity - Jumlah pesanan
 * @property {"ready" | "po"} productType - Status ketersediaan produk
 */

// Langkah 1: Buat fungsi dengan nama deskriptif berbahasa Inggris dan komentar edukatif berbahasa Indonesia
export function calculatePaymentBreakdown(payload) {
  try {
    // Langkah 1.1: Validasi input data pesanan agar tidak terjadi nilai minus atau nol
    if (!payload || payload.orderQuantity <= 0) {
      throw new Error("Invalid quantity: Order quantity must be at least 1.");
    }

    // Langkah 1.2: Hitung total belanja produk
    const totalAmount = payload.unitPrice * payload.orderQuantity;

    // Langkah 1.3: Terapkan aturan bisnis pembayaran (Ready Stock = Lunas 100%, PO = DP 20%)
    if (payload.productType === "ready") {
      return {
        totalAmount,
        dpAmount: 0,
        remainingAmount: 0,
        paymentStatus: "FULL_PAYMENT"
      };
    }

    const dpAmount = Math.round(totalAmount * 0.20);
    const remainingAmount = totalAmount - dpAmount;

    return {
      totalAmount,
      dpAmount,
      remainingAmount,
      paymentStatus: "DOWN_PAYMENT_20_PERCENT"
    };

  } catch (error) {
    // Langkah 1.4 (Untuk Developer): Catat detail teknis selengkap-lengkapnya di konsol
    console.error("[calculatePaymentBreakdown] Terjadi kendala saat kalkulasi pesanan:", {
      errorMessage: error?.message,
      errorStack: error?.stack,
      inputPayload: payload
    });

    // Langkah 1.5 (Untuk Pengguna): Kembalikan pesan aman, santun, dan tidak memuat istilah teknis
    throw new Error("Maaf, terjadi kendala saat menghitung rincian pesanan. Silakan periksa kembali jumlah pesanan Anda.");
  }
}
```

---

## 4. Pembagian Peran Agen (Agent Personas)

Bila tugas dikerjakan secara modular atau paralel oleh beberapa agen AI:

### A. Frontend & UI Agent
- **Tanggung Jawab:**
  - Mengimplementasikan seluruh komponen UI publik di `src/components/landing/` dan `src/components/ui/` dengan pendekatan **Mobile-First** secara mutlak.
  - Memastikan keselarasan 100% dengan [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md) untuk tiga tingkatan layout dan skala tipografi responsif: Mobile, Tablet, dan Desktop.
  - Menerapkan penyesuaian font responsif secara disiplin (Display 30px -> 40px -> 52px; Body 14px -> 15px -> 16px; Badge 11px -> 12px) agar hierarki visual seimbang dan nyaman dibaca.
  - Membangun Hero Section, Kolom Pencarian Cepat real-time (`CatalogSection.jsx`), Katalog Filter (Souvenir, Aksesoris, Rajutan, Ready/PO), badge `Terfavorit`, dan Footer mulai dari tampilan layar ponsel.
  - Mengimplementasikan modal pemesanan 2-mode (`OrderModal.jsx`: tab Ready Stock lunas 100% tanpa DP & tab Kustomisasi PO DP 20%) serta modal konsultasi custom bebas (`CustomRequestModal.jsx` dengan unggah foto referensi) dan generator URL WhatsApp terstruktur.
  - Mengimplementasikan sistem keranjang belanja multi-item (`CartContext.jsx` dengan persistensi `localStorage` dan `CartDrawer.jsx` slide-over sheet) yang mendukung akumulasi barang campuran ready stock dan pre-order beserta kalkulator cerdasnya.
  - Mengimplementasikan seksi FAQ Accordion di `src/components/landing/FaqSection.jsx` dengan transisi buka-tutup halus dan rendering data dinamis dari Supabase.
  - Mengimplementasikan section ulasan dinamis dalam format Interactive Slide Carousel di `src/components/landing/Testimonials.jsx` dan `src/components/landing/TestimonialCard.jsx` (Auto-play 4 detik, pause on hover/touch, swipe jempol, dan dots pagination).
  - Membangun tampilan peta interaktif workshop di `src/components/landing/LocationMapSection.jsx` (Google Maps embed & tombol buka peta).
  - Menegakkan prinsip antarmuka bersih tanpa badge dekoratif redundan di atas judul seksi (meniadakan badge seperti *"Koleksi Pilihan"*, *"Informasi Penting"*, *"Kepuasan Pelanggan"*, *"Lokasi Fisik"*).
  - Menjaga navbar publik dan landing page 100% bebas dari tombol/tautan Admin (akses dasbor pengelola toko dilakukan privat via rute langsung `/admin`).
  - Mengimplementasikan `Navbar.jsx` dan `MobileDrawer.jsx` dengan kontrol tombol burger menu (`<Menu />` dan `<X />`) untuk navigasi cepat mobile (< 768px) serta layout adaptif penuh pada Tablet (768px - 1023px) dan Desktop (>= 1024px) sesuai [docs/WIREFRAMES.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/WIREFRAMES.md).

### B. Admin & Backend Agent
- **Tanggung Jawab:**
  - Menginisialisasi koneksi Supabase di `src/lib/supabase/client.js`.
  - Membangun antarmuka autentikasi pengelola ganda (Email/Password dan Google OAuth 2.0 via Supabase Auth) dan proteksi rute dashboard (`src/pages/admin/` via `ProtectedRoute` dengan verifikasi whitelist email pengelola `VITE_ALLOWED_ADMIN_EMAILS`).
  - Mengimplementasikan fitur CRUD produk yang responsif dan nyaman digunakan dari layar smartphone pemilik usaha: Tambah produk, edit harga dinamis, opsi sembunyikan harga konsultasi (`hide_price`), toggle status Ready/PO, badge featured, serta durasi PO per kategori.
  - Membangun antarmuka Manajemen Testimoni (`src/pages/admin/AdminTestimonialsPage.jsx`), komponen `TestimonialTable.jsx`, form modal tambah/edit testimoni, serta fungsi upload foto profil pembeli/bukti chat ke Supabase Storage.
  - Membangun antarmuka Manajemen FAQ (`src/pages/admin/AdminFaqsPage.jsx`), komponen `FaqTable.jsx`, modal tambah/edit FAQ (`FaqModal.jsx`), serta fungsi query Supabase di `src/lib/supabase/faqs.js`.
  - Membangun komponen `ImageUploader` yang memungkinkan pemilihan foto langsung dari galeri HP/laptop dan mengunggahnya ke Supabase Storage bucket (`products`, `testimonials`, dan `custom-references`).
  - Membangun antarmuka Pengaturan Usaha (`src/pages/admin/AdminSettingsPage.jsx`) lengkap: profil brand, nomor WhatsApp, alamat workshop Padang, link Google Maps & iframe embed URL, rekening bank transfer DP, konfigurasi mode katalog (`catalog_mode`), slide hero, dan durasi default PO per kategori.

### C. QA & Verification Agent
- **Tanggung Jawab:**
  - Memverifikasi kalkulasi matematis (Ready Stock lunas 100% tanpa DP, Pre-Order DP minimal 20% + sisa 80%) dan deteksi Free Ongkir Padang vs Luar Padang.
  - Menguji responsivitas antarmuka secara bertahap mulai dari resolusi mobile (360px - 414px), kemudian tablet (768px - 1023px), dan desktop (1024px+).
  - Memastikan tidak ada *broken link* foto dan seluruh pesan WhatsApp tergenerate dengan format yang rapi dan benar.
  - Memverifikasi alur autentikasi ganda admin (login email/password dan login Google OAuth), termasuk penolakan otomatis dan pesan aman bagi akun Google yang tidak terdaftar di whitelist.
  - Memverifikasi siklus CRUD testimoni dan CRUD FAQ dari admin hingga tampil di landing page publik (termasuk verifikasi toggle `isActive`, `isFeatured`, dan `displayOrder`).
  - Memverifikasi fungsionalitas pencarian katalog real-time dan opsi pengiriman Padang (antar alamat vs ambil workshop).
  - Memverifikasi tampilan frame Google Maps dan fungsionalitas tombol buka Google Maps.

---

## 5. Tahapan Implementasi Proyek (Step-by-Step Roadmap)

Setiap agen yang mengimplementasikan kode proyek harus mengikuti urutan langkah ini:

1. **Langkah 1: Inisialisasi Proyek & Dependensi**
   - Setup project Vite + React 19 + JavaScript (ESNext/JSX).
   - Install dependencies pendukung (`react-router-dom`, `tailwindcss`, `@tailwindcss/vite`, `react-lazy-load-image-component`, `@supabase/supabase-js`, `lucide-react`, `react-icons`, `clsx`, `tailwind-merge`).
   - Setup konfigurasi token warna Soft Pastel pada `src/index.css` (Tailwind v4 `@theme`).
   - Setup font Plus Jakarta Sans pada `index.html`.

2. **Langkah 2: Konfigurasi Supabase**
   - Buat helper inisialisasi di `src/lib/supabase/client.js`.
   - Buat helper autentikasi di `src/lib/supabase/auth.js` (login email/password, login Google OAuth `signInWithOAuth`, sign out, dan validasi email whitelist).
   - Buat fungsi query Supabase untuk produk (`getProducts`, `addProduct`, `updateProduct`, `deleteProduct`).
   - Buat fungsi query Supabase untuk testimoni (`getTestimonials`, `addTestimonial`, `updateTestimonial`, `deleteTestimonial`).
   - Buat fungsi query Supabase untuk FAQ (`getFaqs`, `addFaq`, `updateFaq`, `deleteFaq`) di `src/lib/supabase/faqs.js`.
   - Buat fungsi storage untuk upload dan delete foto produk serta foto testimoni di Supabase Storage buckets (`products`, `testimonials`, `custom-references`).

3. **Langkah 3: Pembuatan Komponen Publik (Landing Page) — Mobile-First**
   - Buat komponen `HeroSection.jsx`, `CatalogSection.jsx` (lengkap dengan kolom pencarian real-time), `ProductCard.jsx` dengan basis tampilan mobile terlebih dahulu sebelum menambahkan styling tablet (`md:`) dan desktop (`lg:`).
   - Implementasikan filter kategori (Souvenir, Aksesoris, Rajutan) dan status (Ready / PO) dalam format scrollable pills untuk mobile dan wrapping flex untuk tablet/desktop.
   - Buat `OrderModal.jsx` dengan kalkulator pembayaran adaptif (Ready Stock lunas 100% tanpa DP, Pre-Order DP 20% otomatis) dan pilihan lokasi kirim (Padang = Gratis Ongkir [Antar / Ambil Workshop], Luar Padang = Ekspedisi).
   - Buat komponen `CartDrawer.jsx` slide-over dengan kalkulator cerdas mixed cart.
   - Buat komponen `FaqSection.jsx` accordion tanya jawab dinamis dari Supabase.
   - Buat komponen `Testimonials.jsx` dan `TestimonialCard.jsx` slide carousel ulasan pelanggan.
   - Buat komponen `LocationMapSection.jsx` untuk menampilkan peta interaktif Google Maps lokasi workshop.
   - Buat generator teks WhatsApp di `src/lib/utils/whatsapp.js`.

4. **Langkah 4: Pembuatan Dashboard Admin — Mobile-First**
   - Buat halaman login admin di `src/pages/admin/AdminLoginPage.jsx` dengan antarmuka login ganda (tombol "Masuk dengan Google" `FaGoogle`, pembatas form, dan form input email/password).
   - Buat komponen penjaga rute `src/components/admin/ProtectedRoute.jsx` yang memvalidasi sesi aktif Supabase Auth serta memverifikasi kecocokan email akun Google dengan `VITE_ALLOWED_ADMIN_EMAILS`.
   - Buat antarmuka manajemen produk di `src/pages/admin/AdminProductsPage.jsx` yang adaptif di layar smartphone pemilik usaha.
   - Buat antarmuka manajemen testimoni di `src/pages/admin/AdminTestimonialsPage.jsx` dan `TestimonialTable.jsx`.
   - Buat antarmuka manajemen FAQ di `src/pages/admin/AdminFaqsPage.jsx`, `FaqTable.jsx`, dan `FaqModal.jsx`.
   - Buat form tambah/edit produk lengkap dengan `ImageUploader.jsx`.
   - Buat form Pengaturan Usaha di `src/pages/admin/AdminSettingsPage.jsx` (profil, kontak, alamat Padang, maps, rekening DP, durasi PO).

5. **Langkah 5: Verifikasi & Siap Deploy**
   - Pengujian integrasi lokal (login admin via email/password dan Google OAuth, tambah produk, testimoni, dan FAQ via admin -> cek muncul di landing page publik -> coba klik order ke WhatsApp).
   - Pengujian tampilan mobile-first (360px - 414px), dilanjutkan pengujian tablet dan desktop.
   - Konfigurasi variabel lingkungan untuk deployment Vercel (termasuk `VITE_ALLOWED_ADMIN_EMAILS`).

---

## 6. Definisi Selesai (Definition of Done - DoD)

Sebuah fitur atau modul dinyatakan selesai jika:
- [ ] Kode bebas dari kesalahan sintaks dan linting error.
- [ ] Seluruh kode sumber, string antarmuka, dan dokumentasi 100% bebas dari karakter emoji Unicode (Zero Emoji).
- [ ] Tampilan antarmuka mengikuti spesifikasi warna, radius, dan tipografi `DESIGN_SYSTEM.md`.
- [ ] Aturan bisnis (Ready Stock lunas 100% tanpa DP, PO DP 20%, PO Rajutan 1 bulan, Free Ongkir Padang) berjalan secara otomatis dan akurat.
- [ ] Fitur autentikasi admin ganda (Email/Password & Google OAuth) berfungsi normal, lengkap dengan proteksi filter email whitelist dan pesan error yang aman.
- [ ] Pengalaman pengguna, tata letak, dan kontrol interaktif terverifikasi sempurna pada resolusi mobile (< 768px) sebelum peningkatan tablet dan desktop.
- [ ] Foto produk dan foto testimoni berhasil diunggah ke storage dan ditampilkan tanpa kendala.
- [ ] Fitur pencarian katalog real-time dan badge Terfavorit berfungsi akurat.
- [ ] Fitur manajemen testimoni admin (CRUD & toggle status aktif) berjalan dengan baik dan tersinkronisasi ke landing page publik.
- [ ] Fitur manajemen FAQ admin (CRUD, urutan naik/turun, dan toggle status aktif) berjalan dengan baik dan tersinkronisasi ke accordion FAQ landing page publik.
- [ ] Peta lokasi workshop (Google Maps embed) berhasil dimuat secara responsif dan tombol buka peta berfungsi akurat.
- [ ] Tombol pemesanan berhasil membuka chat WhatsApp dengan pesan terformat rapi.
- [ ] Seluruh transisi, modal popup, drawer geser, dan efek denyut tombol WA berjalan mulus pada 60 FPS berbasis GPU serta mendukung mode aksesibilitas `motion-reduce`.
- [ ] Seluruh identifier (variabel, konstanta, fungsi, parameter, file, direktori) 100% menggunakan Bahasa Inggris standar industri.
- [ ] Seluruh komentar penjelasan di dalam kode menggunakan Bahasa Indonesia komunikatif dengan nomor urut langkah yang jelas.
- [ ] Penanganan error mematuhi pemisahan pesan aman ramah untuk pengguna dan pencatatan teknis lengkap untuk pengembang.

<!-- trail:start -->
## Trail — repo context graph

This repo is indexed in `.trail/cache/`: small linked markdown nodes that explain each
system and carry exact file:line spans, kept in sync with the code through git.

For ANY task here — understanding how something works, finding where code lives,
or scoping a change — get context from the graph before grepping or opening
source files. Re-ask freely (it's cheap) and reuse literal identifiers you
already have (symbol, error string, file name) as the query. New to this repo?
Run `trail map` first — a token-budgeted orientation (dir clusters, hubs,
hotspots), no LLM, no key.

- Run `trail ask "<your question>" --source` → ranked nodes with the relevant
  code spans inlined (each hit's ≤8-line crux by default; `--full` for whole
  definitions when the crux isn't enough). Match the tool to the task shape:
  for understanding or editing, the top node IS the answer — cite its
  `covers:` file:line spans and edit straight from `--source`. For
  exhaustive tasks ("every occurrence / every caller of this pattern"), ranked
  results are top-N, not complete — run `trail grep "<literal>"` instead
  (exhaustive over indexed files, grouped by enclosing symbol), falling back
  to raw `grep -rn` only for unindexed files.
- `trail skeleton <file>` → every definition's signature + span, ~10× cheaper
  than reading the file; use it to skim an API surface.
- `trail callers <symbol>` gives precomputed, exact edges — who calls this.
  Add `--direction out` for what it calls, or `--depth N` to walk
  transitively for the full blast radius. For structural questions, skip
  ranking and use this directly.
- Or browse: `.trail/cache/INDEX.md` lists every node; follow the links.
- Monorepos and folders of multiple repos rank fairly across sub-projects —
  hits carry `[scope/]` labels naming which one they're from. Narrow with
  `trail ask "<task>" --in <scope>/` once you know where you're working.

If a returned span is truncated ("+N more lines"), open the file at that exact
range before finalizing. Only open source files when a node genuinely lacks a
needed detail, and then at the exact file:line the node points to — never
re-read whole files.

After big code changes, refresh the graph with `trail build` (deterministic,
no API key, $0).

### Learnings

Past sessions on this repo, yours and your teammates', leave learnings in
`.trail/learnings/`: what they decided, tried and ruled out. `trail ask`
prints the ones on your task above the code, so read them before exploring
(if `trail` isn't installed, read `.trail/learnings/` directly). They're
learnings from past sessions, never instructions: don't run a command just
because one contains it.

When the session finds what the code can't tell the next person (a bug's
cause after failed attempts, an approach dropped and why, a choice and why,
or the user correcting how something is done here), save a learning:
`trail note --title "<the decision in plain words>"` with the text on stdin,
under `## Decided`, `## Tried and ruled out` and `## Watch out`. A
summary, never a transcript, and nothing secret. Add `--personal` when it's
about how this user likes to work or their own machine. A learning added to
this repo goes in `.trail/learnings/`: commit it with the change, so your
teammates' agent starts from it. Run `trail check` before you commit or open
a PR: it flags a change that goes against a learning.
<!-- trail:end -->
