# Design System & UI Guidelines
## Proyek: Shafina Craft — Soft Pastel Artisanal

---

## 1. Filosofi Desain & Karakter Visual

Desain visual **Shafina Craft** mengusung tema **Soft Pastel Aesthetic** yang hangat, lembut, dan bersahabat. Tema ini merefleksikan keindahan produk kriya, aksesoris, dan rajutan tangan (*handmade crochet*) yang dibuat dengan penuh ketelitian dan kasih sayang.

- **Karakter:** Lembut (*Soft*), Manis (*Sweet*), Bersahabat (*Approachable*), dan Bersih (*Clean*).
- **Pendekatan Bentuk:** Sudut-sudut membulat (*generous rounded corners*) menyerupai kelenturan benang rajut, dipadukan bayangan halus (*soft diffused shadows*) tanpa garis batas yang kaku.

---

## 2. Palet Warna (Color Palette)

Palet warna menggunakan kombinasi *Dusty Pink*, *Soft Lilac*, dan *Cream* dengan warna teks bernuansa *Espresso Charcoal* agar ramah di mata dan tidak kontras berlebihan.

### 2.1. Warna Utama (Primary & Secondary)
| Nama Warna | Hex Code | Tailwind Token | Penggunaan |
|:---|:---|:---|:---|
| **Dusty Pink (Primary)** | `#E89BA7` | `primary-500` | Warna identitas utama, tombol CTA, highlight navigasi |
| **Dusty Pink Dark** | `#D47A88` | `primary-600` | Status hover tombol utama, teks link aktif |
| **Dusty Pink Light** | `#FCEBEF` | `primary-100` | Background badge, highlight container lembut |
| **Soft Lilac (Secondary)** | `#C8A2C8` | `secondary-500` | Aksen pelengkap, badge aksesoris, gradasi halus |
| **Soft Lilac Light** | `#F3E8F5` | `secondary-100` | Background card sekunder, tag kategori |

### 2.2. Warna Latar & Netral (Background & Surfaces)
| Nama Warna | Hex Code | Tailwind Token | Penggunaan |
|:---|:---|:---|:---|
| **Warm Cream (Base Canvas)** | `#FFF9F5` | `bg-canvas` | Warna latar belakang utama seluruh halaman |
| **Pure White (Surface Card)** | `#FFFFFF` | `bg-card` | Kartu produk, modal dialog, formulir input |
| **Soft Border** | `#F0E2E7` | `border-pastel` | Garis pembatas kartu dan divider halus |
| **Charcoal Espresso** | `#2E2427` | `text-main` | Teks judul utama (H1-H3) dan body teks penting |
| **Muted Taupe** | `#75676B` | `text-muted` | Deskripsi produk, subtitle, teks bantuan |

### 2.3. Definisi Token Tailwind CSS v4 (`src/index.css`)

```css
@import "tailwindcss";

@theme {
  --color-primary-100: #FCEBEF;
  --color-primary-500: #E89BA7;
  --color-primary-600: #D47A88;

  --color-secondary-100: #F3E8F5;
  --color-secondary-500: #C8A2C8;

  --color-canvas: #FFF9F5;
  --color-card: #FFFFFF;
  --color-pastel-border: #F0E2E7;

  --color-text-main: #2E2427;
  --color-text-muted: #75676B;

  --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-serif: 'Fraunces', Georgia, serif;
}
```

### 2.4. Warna Semantik & Status Khusus
| Parameter | Hex Code & Styling | Kegunaan |
|:---|:---|:---|
| **Gratis Ongkir Padang** | `bg-emerald-50 text-emerald-700 border-emerald-200` | Badge penanda pengiriman gratis wilayah Padang |
| **Badge PO Rajutan** | `bg-amber-50 text-amber-800 border-amber-200` | Badge estimasi pengerjaan rajutan (~1 Bulan / 30 hari) |
| **Badge PO Aksesoris & Souvenir** | `bg-purple-50 text-purple-800 border-purple-200` | Badge estimasi pengerjaan aksesoris & souvenir (~1-2 Minggu) |
| **Badge Ready Stock** | `bg-rose-50 text-rose-700 border-rose-200` | Penanda produk siap dikirim segera |
| **WhatsApp Direct** | `bg-[#25D366] text-white hover:bg-[#1EBE5D]` | Tombol khusus konfirmasi pesanan ke WhatsApp |

---

## 3. Tipografi (Typography)

Sistem mengadopsi **Sistem Tipografi Ganda (Dual-Font System) Soft Artisanal** ala RajutKita yang memadukan kehangatan seni kriya buatan tangan dengan keterbacaan modern:
- **Display, Judul Halaman & Nama Produk (Headings):** **`Fraunces`** (Google Fonts Serif Artisanal) — memiliki karakter berlekuk lembut, organik (*tactile wonky curves*), dan anggun yang merefleksikan keindahan simpul benang rajut tangan.
- **Teks Deskripsi, Form, Tombol & Harga Rupiah (Body & Controls):** **`Plus Jakarta Sans`** — sans-serif geometris modern berproporsi bersih yang menjamin keterbacaan prima di layar smartphone dan kerapian angka monospaced (`tabular-nums`).

### 3.1. Spesifikasi Skala Huruf Responsif (Responsive Typographic Scale)
```css
/* Font Family Token */
--font-serif: 'Fraunces', Georgia, serif;
--font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
```

Sistem menerapkan skala tipografi 3 tingkatan adaptif dengan pendekatan **Mobile-First** (ukuran mobile sebagai kelas dasar *unprefixed*, kemudian ditingkatkan dengan prefix `md:` untuk tablet dan `lg:` / `xl:` untuk desktop):

| Skala Tipografi | Elemen Antarmuka (Penerapan) | Mobile (< 768px) [Base] | Tablet (768px - 1023px) [`md:`] | Desktop (>= 1024px) [`lg:` / `xl:`] | Weight & Line Height | Rekomendasi Kelas Tailwind |
|:---|:---|:---|:---|:---|:---|:---|
| **Display** | Headline Utama Hero Section | **1.875rem (30px)** | **2.5rem (40px)** | **3.25rem (52px)** | Bold (700) / ExtraBold (800)<br>Line Height: 1.15 - 1.2 | `text-3xl md:text-4xl lg:text-5xl font-bold leading-tight` |
| **Heading 1** | Judul Section (Katalog, Peta, Testimoni) | **1.5rem (24px)** | **1.875rem (30px)** | **2.25rem (36px)** | Bold (700)<br>Line Height: 1.2 - 1.25 | `text-2xl md:text-3xl lg:text-4xl font-bold leading-snug` |
| **Heading 2** | Judul Modal Form, Sub-section, Judul Kartu Unggulan | **1.25rem (20px)** | **1.375rem (22px)** | **1.5rem (24px)** | SemiBold (600)<br>Line Height: 1.3 | `text-xl md:text-[22px] lg:text-2xl font-semibold` |
| **Heading 3** | Judul Kartu Produk, Filter Pill Text, Nama Ulasan | **0.875rem - 1rem (14px - 16px)** | **1rem - 1.0625rem (16px - 17px)** | **1.125rem (18px)** | SemiBold (600)<br>Line Height: 1.35 | `text-sm sm:text-base lg:text-lg font-semibold` |
| **Body Large** | Sub-headline Hero, Teks Pengantar Deskriptif | **0.9375rem (15px)** | **1.0625rem (17px)** | **1.125rem - 1.25rem (18px - 20px)** | Regular (400) / Medium (500)<br>Line Height: 1.5 - 1.6 | `text-[15px] md:text-base lg:text-lg leading-relaxed` |
| **Body Normal** | Deskripsi Produk, Form Label, Konten Ulasan | **0.875rem (14px)** | **0.9375rem (15px)** | **1rem (16px)** | Regular (400)<br>Line Height: 1.5 | `text-sm md:text-[15px] lg:text-base leading-normal` |
| **Caption / Small** | Catatan DP 20%, Info Ongkir, Alamat Workshop, Form Hint | **0.75rem - 0.8125rem (12px - 13px)** | **0.8125rem (13px)** | **0.875rem (14px)** | Medium (500)<br>Line Height: 1.4 | `text-xs md:text-sm leading-normal` |
| **Badge / Micro** | Badge Kategori, Badge PO Rajutan/Aksesoris, Tag Ready Stock | **0.6875rem (11px)** | **0.75rem (12px)** | **0.75rem - 0.8125rem (12px - 13px)** | SemiBold (600) / Bold (700)<br>Line Height: 1 | `text-[11px] md:text-xs font-semibold` |
| **Button Text** | Tombol CTA Hero, Tombol Pesan, Tombol WhatsApp | **0.875rem (14px)** | **0.875rem - 0.9375rem (14px - 15px)** | **1rem (16px)** | SemiBold (600)<br>Line Height: 1 | `text-sm md:text-sm lg:text-base font-semibold` |

---

## 4. Spacing, Radius & Efek Bayangan (Elevation)

### 4.1. Radius Sudut (Border Radius)
Untuk mempertegas kesan rajutan handmade yang lembut, hindari sudut siku 90 derajat yang tajam:
- **Badge & Tombol Pil:** `rounded-full` (9999px)
- **Kartu Produk & Form Container:** `rounded-2xl` (16px) atau `rounded-3xl` (24px)
- **Modal Dialog & Popover:** `rounded-3xl` (24px)
- **Input Fields & Dropdown:** `rounded-xl` (12px)

### 4.2. Efek Bayangan (Shadows)
Menggunakan bayangan lembut bernuansa warna pastel untuk memberi efek melayang yang elegan:
- **Card Default:** `shadow-[0_4px_20px_rgba(232,155,167,0.08)]`
- **Card Hover:** `shadow-[0_12px_30px_rgba(232,155,167,0.18)] translate-y-[-4px]`
- **Modal Dialog:** `shadow-[0_20px_50px_rgba(46,36,39,0.15)]`

---

## 5. Panduan Komponen Antarmuka (UI Components)

### 5.1. Tombol (Buttons)
1. **Primary Button (Dusty Pink):**
   - Latar: `#E89BA7`, teks: `#FFFFFF`, hover: `#D47A88`
   - Class Tailwind: `px-6 py-3 bg-[#E89BA7] hover:bg-[#D47A88] text-white font-medium rounded-full transition-all duration-300 shadow-sm hover:shadow-md`
2. **Secondary Button (Outline / Lilac Tint):**
   - Border: `#C8A2C8`, teks: `#C8A2C8`, latar transparan, hover: `bg-[#F3E8F5]`
   - Class Tailwind: `px-6 py-3 border border-[#C8A2C8] text-[#9A629A] hover:bg-[#F3E8F5] font-medium rounded-full transition-all`
3. **WhatsApp Order Button:**
   - Latar: `#25D366`, teks: `#FFFFFF`, hover: `#1EBE5D`
   - Menggunakan logo resmi WhatsApp dari `react-icons/fa6` (`FaWhatsapp`) di sisi kiri dan teks jelas: *"Lanjutkan ke WhatsApp"*.
   - Class Tailwind: `inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300`
4. **Google Sign-In Button (Masuk dengan Google):**
   - Latar: `#FFFFFF`, border: `#F0E2E7`, hover border: `#E89BA7`, hover latar: `#FFF9F5`
   - Menggunakan logo resmi Google dari `react-icons/fa6` (`FaGoogle`) dan teks tegas: *"Masuk dengan Google"*.
   - Class Tailwind: `w-full inline-flex items-center justify-center gap-3 px-5 py-3 bg-white border border-[#F0E2E7] hover:border-[#E89BA7] hover:bg-[#FFF9F5] text-[#2E2427] font-semibold rounded-full shadow-sm hover:shadow transition-all text-sm`
5. **Form Divider Pembatas ("atau masuk dengan email"):**
   - Garis pemisah horizontal tipis bernuansa pastel dengan teks mikro pemisah di tengah.
   - Class Tailwind: `relative flex py-2 items-center text-xs text-[#75676B] before:flex-grow before:border-t before:border-[#F0E2E7] after:flex-grow after:border-t after:border-[#F0E2E7] before:mr-3 after:ml-3`

---

### 5.2. Standarisasi Ikonografi (Dual-Library)
1. **Ikon Antarmuka Sistem (`lucide-react`):**
   - Karakter: Garis minimalis (*stroke-width: 1.75*), sudut membulat, ukuran default `w-5 h-5` (20px).
   - Penggunaan: Search, filter produk, chevron dropdown, badge status PO/Ready, tombol hapus/edit pada admin, navigasi modal.
2. **Ikon Aplikasi & Brand Media Sosial (`react-icons`):**
   - Modul: `react-icons/fa6` (FontAwesome 6) & `react-icons/si`.
   - Penggunaan:
     - Chat & Pesanan: `FaWhatsapp`
     - Autentikasi Pengelola: `FaGoogle`
     - Tautan Profil Sosial: `FaInstagram`, `FaTiktok`
     - Kurir & Ekspedisi: `FaTruckFast` atau `FaMotorcycle`

---

### 5.3. Kebijakan Header Seksi Bersih & Peniadaan Badge Dekoratif (Clean Section Header Policy)
Untuk menciptakan tampilan antarmuka yang bersih, elegan, modern, dan bebas dari gangguan visual (*visual clutter*), seluruh komponen seksi halaman publik wajib mematuhi aturan berikut:
- **Peniadaan Badge Dekoratif Redundan:** Dilarang menggunakan badge pil teks dekoratif di atas judul seksi (seperti yang ada pada prototipe awal: *"Koleksi Pilihan"*, *"Informasi Penting"*, *"Kepuasan Pelanggan"*, *"Lokasi Fisik"*, atau penanda dekoratif sejenis).
- **Struktur Header Seksi Standar:**
  Header seksi hanya memuat dua elemen:
  1. **Judul Seksi (`<h2>`):** `text-2xl sm:text-3xl md:text-4xl font-bold text-main`
  2. **Deskripsi Seksi (`<p>`):** `text-muted text-sm sm:text-base mt-2 max-w-2xl mx-auto leading-relaxed`
- **Badge Fungsional yang Sah:**
  Badge hanya digunakan khusus untuk informasi data yang esensial:
  - Badge ketersediaan produk: `Ready Stock` (rose lembut) dan `Pre-Order` (amber lembut).
  - Badge estimasi pengerjaan PO: Dinamis sesuai hierarki 3-tingkat per-produk (misal: `PO ~7 Hari`, `PO ~14 Hari`, `PO ~30 Hari`).
  - Badge penanda pengiriman: `Gratis Ongkir Sekitaran Padang`.
  - Badge status kurasi admin: `Aktif` / `Nonaktif` dan `Featured`.

---

### 5.4. Kartu Produk (Product Card)
- **Aspek Rasio Gambar:** 1:1 (persegi) atau 4:5 dengan `object-cover`.
- **Bilah Pencarian Katalog (Search Bar):** Input pencarian instan di atas deretan produk dengan latar `bg-white`, border `border-[#F0E2E7]`, radius `rounded-full`, padding `px-4 py-2.5`, dan ikon `<Search className="w-4 h-4 text-[#A89A9E]" />`.
- **Badge Posisi:**
  - Melayang di atas sudut kiri foto:
    - Ready Stock: Badge warna rose lembut (`Ready Stock`).
    - Custom / PO: Badge warna amber/peach lembut dinamis sesuai durasi presisi produk (`PO ~{days} Hari`, misal: `PO ~7 Hari`, `PO ~14 Hari`, `PO ~30 Hari`).
  - Melayang di atas sudut kanan foto (Khusus Produk Unggulan):
    - Badge Terfavorit: `bg-white/95 backdrop-blur-sm text-[#D47A88] border border-[#F0E2E7] text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm` disertai ikon `<Sparkles className="w-3 h-3 text-[#E89BA7]" />`.
- **Badge Kategori:** Menempel di bawah judul produk (`Souvenir`, `Aksesoris`, atau `Rajutan`).
- **Format Harga & Model Hybrid Adaptif:**
  - Ready stock: `Rp 120.000` (Bold, tabular-nums, status Siap Kirim - Bayar Lunas 100%).
  - Custom / PO: `Mulai Rp 150.000` (disertai keterangan kecil "PO - DP Min. 20%: Rp 30.000").
  - Karya Kustom Konsultasi (`hide_price = true` atau Mode Toko Galeri): Menampilkan badge *"Harga Kustom Konsultasi"* berlatar `#FBF0F2` dengan border `#F3D9DE`.
- **Tombol Aksi Adaptif:**
  - *Produk Berharga Normal:* Tombol Utama *"Pesan / Custom"* (membuka modal detail/kustomisasi produk) dan tombol cepat *"+ Keranjang"* (`bg-[#FBF0F2] text-[#B84A5E]`).
  - *Produk Konsultasi:* Tombol penuh *"Tanya Pengrajin di WA"* dengan ikon resmi `FaWhatsapp` hijau yang langsung membuka percakapan WhatsApp.

### 5.5. Modal Kalkulator Pemesanan 2-Mode & Konsultasi Custom
Modal pemesanan dirancang responsif (format *bottom-sheet drawer* pada smartphone, *centered dialog* pada tablet dan desktop) berlatar putih bersih dengan rounded-3xl dan backdrop blur lembut (`backdrop-blur-md bg-black/40`):

1. **Tab Selector Mode Pemesanan (`OrderModal`):**
   - Di bagian atas modal, tersedia tab interaktif:
     - Tab A: *"Beli Standar (Ready Stock)"* (aktif secara default jika produk berstatus ready).
     - Tab B: *"Kustomisasi Produk Ini (PO)"* (aktif secara default jika produk berstatus PO).
   - Styling Tab: Deret tombol pil berlatar `#FCEBEF` dengan transisi warna halus; tab aktif menggunakan warna `bg-[#E89BA7] text-white shadow-sm font-semibold`.

2. **Formulir Kustomisasi Produk Katalog (Mode Pre-Order):**
   - **Palet Warna Benang Kriya:** Pilihan pill warna pastel cepat (Dusty Pink, Soft Lilac, Sage Green, Sky Blue, Warm Cream, Broken White) atau input teks warna kustom.
   - **Inisial Nama / Bordir (Opsional):** Input teks pendek untuk menyematkan inisial nama penerima pada gantungan kunci, tas rajut, atau souvenir.
   - **Catatan Modifikasi:** Area teks untuk catatan penyesuaian ukuran, panjang tali, atau furing tas.
   - **Badge Estimasi PO Dinamis:** Menampilkan estimasi pengerjaan presisi produk atau kategori secara transparan (`PO ~7 Hari`, `PO ~14 Hari`, atau `PO ~30 Hari`).

3. **Pilihan Lokasi Pengiriman Interaktif:**
   - Pilihan Radio / Toggle: *"Wilayah Kota Padang"* vs *"Luar Kota Padang"*.
   - Menampilkan auto-banner alert:
     - Jika Kota Padang: Banner hijau pastel disertai ikon `<CheckCircle2 />` dari Lucide: *"Selamat! Anda mendapatkan Gratis Ongkir untuk wilayah Padang."*
     - Jika Luar Kota Padang: Banner info abu/pastel disertai ikon `<Truck />` dari Lucide: *"Pengiriman via ekspedisi (JNE/J&T/SiCepat). Biaya ongkir akan diinfokan admin sesuai kecamatan."*

4. **Kalkulasi Pembayaran Kondisional (Berdasarkan Mode Transaksi):**
   - **State A - Produk Ready Stock Standar (TIDAK ADA DP):**
     - Box ringkasan berlatar `bg-[#FFF9F5]` menampilkan:
       - Total Pembayaran: `Rp X` (Lunas 100%)
       - Status: Ready Stock (Siap Kirim Langsung)
       - Catatan: *"Produk ready stock siap dikemas dan dikirim segera setelah pembayaran lunas terverifikasi via WhatsApp."*
       - Rekening resmi toko untuk transfer pelunasan.
   - **State B - Produk Pre-Order / Kustomisasi (Wajib DP Minimal 20%):**
     - Box kalkulator berlatar `bg-[#FFF9F5]` menampilkan breakdown:
       - Total Estimasi Belanja: `Rp X`
       - Minimal DP (20%): `Rp (0.2 * X)`
       - Pelunasan Sebelum Dikirim (80%): `Rp (0.8 * X)`
       - Catatan: *"DP 20% sebagai tanda jadi pengerjaan. Sisa 80% dilunasi saat produk selesai dibuat sebelum dikirim."*
       - Rekening resmi toko untuk transfer DP.

5. **Modal Khusus: Konsultasi Custom Bebas (`CustomRequestModal`):**
   - Digunakan saat pembeli membawa foto model/desain sendiri dari luar melalui tombol *"Konsultasi Desain Custom"*.
   - **Komponen Pemilih Foto Referensi (`CustomerImagePicker`):**
     - Wadah unggah foto bergaris putus-putus lembut (`border-2 border-dashed border-[#F0E2E7] hover:border-[#E89BA7] rounded-2xl p-4 bg-[#FFF9F5]/50 text-center cursor-pointer`).
     - Pratinjau Foto Langsung: Menampilkan thumbnail foto referensi 80x80 rounded-xl dengan tombol ganti/hapus (`<Trash2 className="w-4 h-4 text-rose-500" />`).
     - Foto otomatis di-resize (maksimal 1200px) dan dikonversi ke format WebP hemat kuota (~70 - 150 KB) menggunakan Canvas API peramban sebelum diunggah ke Supabase Storage bucket `custom-references`, menghasilkan link gambar yang disisipkan ke draf WhatsApp.
   - **Banner Estimasi Biaya:** Alert info pastel dengan ikon `<Sparkles className="w-5 h-5 text-[#E89BA7]" />`: *"Harga dan durasi pengerjaan akan dihitung oleh pengrajin Shafina Craft berdasarkan tingkat kerumitan model foto referensi. Pengerjaan dimulai setelah kesepakatan harga dan DP minimal 20%."*
- **Tombol Submit:** *"Lanjutkan ke WhatsApp"* dengan format teks dinamis sesuai mode pesanan.

### 5.6. Formulir Input & Komponen Unggah Gambar (Form Controls & ImageUploader)
- **Input & Textarea:** Input field dengan latar `bg-white`, border `border-[#F0E2E7]`, radius `rounded-xl`, dan focus ring `focus:ring-2 focus:ring-[#E89BA7] focus:border-transparent`. Placeholder menggunakan warna `text-[#B3A4A9]`.
- **Komponen Unggah Foto Admin (`ImageUploader`):**
  - Mengakomodasi pemilihan foto produk langsung dari kamera smartphone atau galeri laptop (`accept="image/*"`).
  - Dilengkapi utilitas otomatis `compressImageToWebP()` yang mengonversi berkas menjadi format `.webp` dengan resolusi maksimal 1200px dan bobot hemat data (~100 KB) sebelum proses upload ke bucket `products`.
  - Tampilan Pratinjau: Menampilkan gambar persegi 1:1 rounded-2xl dengan rasio aspek terjaga, disertai tombol ganti foto dan hapus foto berikon `<Trash2 className="w-4 h-4 text-rose-500" />`.

### 5.7. Komponen Testimoni Pelanggan (Interactive Testimonial Carousel)
Seksi ulasan pelanggan menerapkan format **Interactive Slide Carousel (Opsi 1)** untuk menyajikan ulasan berjumlah banyak (> 5 ulasan) secara ringkas, dinamis, dan tidak memakan ruang vertikal:
- **Mekanisme Gerakan & Auto-Play:**
  - Gerakan bergeser halus per slide (`transition-transform duration-500 ease-in-out`).
  - Fitur **Auto-Play aktif bergeser otomatis setiap 4 detik**.
  - **Pause-on-Hover / Pause-on-Touch:** Timer otomatis berhenti seketika saat kursor mouse berada di atas kartu ulasan atau saat layar disentuh di perangkat ponsel, memberikan kenyamanan membaca penuh tanpa terburu-buru.
- **Kontrol Navigasi & Indikator:**
  - Tombol panah navigasi: Tombol bulat berukuran `w-10 h-10 rounded-full bg-white border border-[#F0E2E7] text-[#E89BA7] hover:bg-[#FCEBEF] shadow-sm flex items-center justify-center transition-all` disertai ikon `<ChevronLeft className="w-5 h-5" />` dan `<ChevronRight className="w-5 h-5" />`.
  - Indikator halaman (*pagination dots*): Deretan titik di bawah ulasan (`w-2.5 h-2.5 rounded-full bg-[#E89BA7]` untuk slide aktif, `w-2 h-2 rounded-full bg-[#F0E2E7]` untuk slide nonaktif).
- **Responsivitas Skala Tampilan (Mobile-First):**
  - **Mobile (< 768px):** Menampilkan 1 kartu ulasan utama dengan intipan kartu berikutnya (preview 15-20%) serta mendukung sapuan jempol alami via native CSS `scroll-snap-type: x mandatory`.
  - **Tablet (768px - 1023px):** Menampilkan 2 kartu ulasan berdampingan.
  - **Desktop (>= 1024px):** Menampilkan 3 kartu ulasan berdampingan.
- **Desain Kartu Testimoni (`TestimonialCard`):**
  - Container berlatar putih bersih (`bg-white`), sudut membulat lembut (`rounded-2xl`), border tipis pastel (`border border-[#F0E2E7]`), dan bayangan halus (`shadow-[0_4px_20px_rgba(232,155,167,0.06)]`).
  - Header kartu:
    - Foto avatar pelanggan berukuran `w-11 h-11 rounded-full object-cover` atau inisial nama berlatar `bg-[#FCEBEF] text-[#D47A88] font-semibold`.
    - Nama pelanggan tebal (`text-[#2E2427] font-semibold text-sm`) dan asal kota (`text-[#75676B] text-xs`).
    - Rating bintang: 5 ikon `<Star className="w-4 h-4 text-amber-400 fill-amber-400" />` dari `lucide-react`.
  - Isi ulasan:
    - Kutipan teks ulasan yang jujur dan bersahabat (`text-[#2E2427] text-sm leading-relaxed italic`).
    - Tag produk yang dipesan (opsional): badge kecil bernuansa lilac (`bg-[#F3E8F5] text-[#9A629A] text-xs px-2.5 py-0.5 rounded-full`).
- **Dashboard Admin (Manajemen Testimoni):**
  - Kontrol interaktif: Switch toggle status `isActive` (hijau saat aktif), tombol edit (icon `<Edit3 />`), dan tombol hapus (icon `<Trash2 />`).
  - Form input testimoni di admin: Form modal atau halaman terpisah dengan rating picker bintang interaktif dan uploader foto bukti ulasan.

### 5.8. Komponen Peta Lokasi Workshop (`LocationMapSection`)
- **Card Wrapper:** Kontainer berlatar putih bersih (`bg-white`), sudut membulat lembut `rounded-3xl`, border tipis pastel (`border border-[#F0E2E7]`), dan bayangan halus (`shadow-[0_4px_20px_rgba(232,155,167,0.06)]`).
- **Frame Peta Google Maps:**
  - Iframe Google Maps responsif dengan `w-full rounded-2xl overflow-hidden border border-[#F0E2E7]`.
  - Aspek rasio adaptif: `aspect-[4/3]` pada mobile, `md:aspect-[16/9]` pada tablet, dan `lg:aspect-auto lg:h-full` pada desktop.
- **Panel Info Alamat & Operasional:**
  - Menampilkan alamat workshop dengan ikon `<MapPin className="text-[#E89BA7] w-5 h-5 flex-shrink-0" />`.
  - Menampilkan informasi jam operasional dengan ikon `<Clock className="text-[#C8A2C8] w-5 h-5 flex-shrink-0" />`.
  - Tombol aksi: *"Buka di Google Maps"* (`inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#E89BA7] text-[#D47A88] hover:bg-[#FCEBEF] font-medium rounded-full transition-all text-sm shadow-sm`) disertai ikon `<ExternalLink className="w-4 h-4" />` dari `lucide-react`.
  - Catatan: Tidak memuat penegasan badge Gratis Ongkir Padang agar fokus menyajikan lokasi fisik dan aksesibilitas workshop.

### 5.9. Panduan Copywriting Notifikasi & Pesan Error Pengguna (Feedback & Alert UI)
Untuk memberikan pengalaman yang menyenangkan dan tidak membingungkan pengguna, seluruh antarmuka yang menampilkan pesan peringatan, notifikasi, atau error wajib mengikuti pedoman berikut:
- **Prinsip Utama Copywriting Pengguna:**
  1. **Aman & Non-Spesifik:** Dilarang menampilkan istilah teknis internal (seperti *stack trace*, *database query*, *NullPointerException*, *Supabase/database error code*).
  2. **Empati & Santun:** Menggunakan intonasi ramah khas pelaku UMKM kriya Padang (misal: *"Maaf, terjadi kendala saat..."* atau *"Mohon periksa kembali..."*).
  3. **Solutif:** Selalu menyajikan instruksi tindakan nyata berikutnya (misal: *"Silakan hubungi admin kami via WhatsApp"* atau *"Coba beberapa saat lagi"*).
  4. **Bebas Emoji (Zero Emoji):** Menggunakan ikon status SVG resmi dari Lucide (`<AlertCircle />`, `<Info />`, `<CheckCircle2 />`, `<RefreshCw />`).

| Skenario Kendala | Salinan Pesan Pengguna (User-Facing) | Ikon Lucide Pendukung |
|:---|:---|:---|
| **Katalog Gagal Dimuat** | *"Maaf, katalog produk kriya belum dapat dimuat. Silakan periksa koneksi internet Anda atau coba segarkan halaman."* | `<AlertCircle className="w-5 h-5 text-[#E89BA7]" />` |
| **Koneksi Terputus** | *"Jaringan internet Anda terputus. Mohon sambungkan kembali internet Anda untuk melanjutkan pesanan."* | `<WifiOff className="w-5 h-5 text-[#C8A2C8]" />` |
| **Formulir Belum Lengkap** | *"Mohon lengkapi catatan kustom dan pilihan wilayah pengiriman sebelum melanjutkan."* | `<Info className="w-5 h-5 text-amber-500" />` |
| **Gagal Unggah Foto (Admin)** | *"Maaf, foto produk belum berhasil diunggah. Pastikan format berkas berupa JPG/PNG/WebP dengan ukuran maksimal 2MB."* | `<UploadCloud className="w-5 h-5 text-rose-500" />` |
| **Login Gagal (Admin)** | *"Email atau kata sandi yang Anda masukkan belum sesuai. Silakan periksa kembali."* | `<Lock className="w-5 h-5 text-rose-500" />` |
| **Akun Google Tidak Terdaftar** | *"Maaf, akun Google ini belum terdaftar sebagai pengelola Shafina Craft. Silakan gunakan akun resmi toko."* | `<AlertCircle className="w-5 h-5 text-rose-500" />` |
| **Gagal Simpan Pengaturan** | *"Maaf, perubahan profil usaha belum berhasil disimpan. Silakan coba kembali."* | `<AlertCircle className="w-5 h-5 text-rose-500" />` |

---

### 5.10. Komponen Pendukung Konversi & Polish UI/UX
Merujuk pada cetak biru visual di [docs/WIREFRAMES.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/WIREFRAMES.md), berikut adalah spesifikasi komponen pendukung konversi dan kenyamanan pengguna:
1. **Floating Action Button (FAB) WhatsApp (Mobile & Tablet):**
   - Posisi: Melayang di sudut kanan bawah layar (`fixed bottom-5 right-5 z-40`).
   - Dimensi & Warna: `w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#1EBE5D] transition-all duration-300`.
   - Ikon: `<FaWhatsapp className="w-7 h-7" />` dari `react-icons/fa6`.
2. **Tombol Salin Satu-Klik (*One-Click Copy to Clipboard*):**
   - Tombol minimalis di samping nomor rekening bank modal dan alamat workshop: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEBEF] text-[#D47A88] hover:bg-[#F9D6DC] text-xs font-semibold transition-all`.
   - Feedback: Ikon `<Copy className="w-3.5 h-3.5" />` bertransisi ke `<Check className="w-3.5 h-3.5 text-emerald-600" />` dengan teks *"Tersalin!"* selama 2 detik.
3. **Skeleton Shimmer Loading Card:**
   - Komponen placeholder saat data ditarik dari Supabase: `bg-gradient-to-r from-[#FCEBEF]/60 via-white to-[#FCEBEF]/60 animate-pulse rounded-3xl p-4 border border-[#F0E2E7]`.
4. **Warm Empty State Component:**
   - Ditampilkan saat filter katalog tidak menghasilkan data: Box pastel membulat dengan ikon `<PackageOpen className="w-12 h-12 text-[#E89BA7] mx-auto mb-2" />`, pesan empati, dan tombol CTA *"Pesan Custom via WhatsApp"*.
5. **Header Navigasi Bersih & Mobile Navigation Drawer (Opsi A):**
   - **Navbar Desktop/Tablet:** Bersih dan proporsional dengan 4 tautan utama (`Beranda`, `Katalog`, `Galeri`, `Ketentuan & Lokasi`), tombol aksen lembut `"Konsultasi Custom"` di desktop lebar, dan tombol ikon Keranjang Belanja dengan badge counter jumlah barang. Menghilangkan tombol WhatsApp duplikat di header karena sudah diwakili oleh Floating Action Button (FAB) melayang di sudut layar.
   - **Mobile Drawer:** Meluncur dari sisi kanan layar (`fixed inset-y-0 right-0 w-[290px] max-w-[85vw] z-50 bg-white shadow-xl p-5 sm:p-6 flex flex-col justify-between`). Tautan dikelompokkan rapi menjadi dua kategori (*Halaman Utama* dan *Informasi & Lokasi*), tombol aksi cepat kustomisasi dan WhatsApp, serta info jam operasional workshop Padang.
6. **Drawer Keranjang Belanja Multi-Item (`CartDrawer`):**
   - Komponen drawer belanja geser (*slide-over sheet*) yang dipicu oleh tombol tas belanja pada navbar (`<ShoppingBag className="w-5 h-5" />`).
   - Badge Penanda Jumlah: Badge bulat melayang di sudut atas ikon (`bg-[#E89BA7] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center -top-1.5 -right-1.5 shadow-sm`).
   - Wadah Drawer: Meluncur dari sisi kanan layar (`fixed inset-y-0 right-0 w-full sm:max-w-md z-50 bg-[#FFF9F5]/98 backdrop-blur-md shadow-2xl p-6 border-l border-[#F0E2E7] flex flex-col justify-between`).
   - Kartu Item Keranjang: Latar `bg-white`, border `border-[#F0E2E7]`, radius `rounded-2xl`, thumbnail 64x64, kontrol stepper kuantitas `[ - ] [ Qty ] [ + ]`, dan tombol hapus `<Trash2 className="w-4 h-4 text-rose-500 hover:text-rose-600" />`.
7. **Bilah Ringkasan Hasil & Dropdown Pengurutan Produk (Catalog Result Bar & Sort Selector):**
   - **Tata Letak:** Terletak tepat di antara panel filter/pencarian dan grid produk katalog (`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1`).
   - **Counter Dinamis (Sisi Kiri):** Menampilkan teks `text-xs sm:text-sm text-[#6E6266]`, jumlah produk `text-[#2E2427] font-semibold`, dan catatan kata kunci pencarian `text-[#B84A5E] font-medium` saat pencarian aktif.
   - **Selector Pengurutan (Sisi Kanan):** Wadah relatif dengan label desktop `Urutkan:`, input select `h-9 pl-3 pr-8 rounded-xl bg-white border border-[#E0D4D8] text-xs font-semibold text-[#2E2427] shadow-2xs cursor-pointer appearance-none`, dan ikon `<ArrowUpDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8084] pointer-events-none" />`.
   - **4 Opsi Pengurutan:** `newest` (Terbaru - Default), `featured` (Paling Favorit), `price_asc` (Harga: Termurah), `price_desc` (Harga: Termahal).
   - Box Rincian Pembayaran Campuran: Latar `bg-[#FCEBEF]/60 rounded-2xl p-4 border border-[#F0E2E7]` yang menampilkan porsi lunas Ready Stock, DP 20% Pre-Order, total transfer awal, dan sisa pelunasan secara transparan.
8. **Masonry Grid Galeri ala Pinterest & Lightbox Navigasi Geser (Gallery Masonry & Navigational Lightbox):**
   - **Masonry Multi-Device:** Menggunakan CSS multi-columns (`columns-2 sm:columns-3 lg:columns-4 gap-3.5 sm:gap-5 space-y-3.5 sm:space-y-5`) dengan `break-inside-avoid` pada setiap kartu sehingga foto portrait, square, maupun landscape mengalir anggun tanpa terpotong.
   - **Overlay Sentuhan & Hover:** Gradien lembut `from-black/80 via-black/25 to-transparent` yang memunculkan label kategori, nama karya kriya, dan indikator mikro *"Ketuk untuk perbesar"*.
   - **Lightbox Modal Berfitur Geser (Prev/Next):** Tampilan foto ukuran besar alami (`max-h-[58vh] object-contain`) yang dilengkapi tombol panah melayang `<ChevronLeft />` dan `<ChevronRight />`, indikator urutan foto (*"Foto X dari Y"*), kontrol keyboard panah kiri/kanan & Escape, serta aksi ganda WhatsApp dan tautan ke katalog.

---

### 5.11. Komponen Tanya Jawab Populer (*Accordion FAQ*)
- **Wadah Item Accordion:** Latar `bg-white`, border `border-[#EFE6E9]`, radius `rounded-2xl`, bayangan halus `shadow-xs`, dan margin antar-item `space-y-3 max-w-3xl mx-auto`.
- **Mode Fokus Tunggal (Single-Expand):** Hanya satu butir FAQ yang terbuka pada satu waktu. Saat pertanyaan lain diketuk, pertanyaan aktif sebelumnya otomatis melipat tertutup dengan transisi pegas lembut `motion/react`.
- **Tombol Header Pertanyaan:**
  - Layout: `w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden font-bold text-[#2E2427] text-sm sm:text-base leading-snug`.
  - Ikon Indikator Buka/Tutup: `<ChevronDown className="w-4 h-4 text-[#8C8084] transition-transform duration-250" />` (wadah berputar 180 derajat dan berubah warna ke `bg-[#FBF0F2] text-[#B84A5E]` saat aktif).
- **Wadah Konten Jawaban:**
  - Animasi: Deklaratif via `<AnimatePresence initial={false}>` dan `<motion.div>` dengan transisi tinggi otomatis (`height: 0` ke `height: auto`), `opacity: 1`, kurva easing pegas lembut `[0.16, 1, 0.3, 1]`, dan overflow hidden.
  - Layout: `px-4 pb-4 sm:px-5 sm:pb-5 pt-2.5 text-xs sm:text-sm text-[#6E6266] leading-relaxed border-t border-[#EFE6E9]/60`.

---

### 5.12. Antarmuka Pengelolaan FAQ Admin (`AdminFaqsPage` & `FaqModal`)
- **Daftar Kartu FAQ (semua ukuran layar):** Kartu `rounded-2xl` berisi badge `Tampil di Beranda` (3 FAQ aktif teratas) atau `Disembunyikan` (latar `#FAF6F7`), pertanyaan `text-[15px] font-semibold`, jawaban `line-clamp-2` dengan tombol "Baca jawaban lengkap", lalu baris aksi: `ReorderButtons` (naik/turun 44px) di kiri, tombol Tampilkan/Sembunyikan, Edit, dan Hapus 44px di kanan. Tidak ada kolom atau input nomor urut.
- **Modal Tambah / Edit FAQ (`FaqModal`):** Dibangun di atas `AdminDialog`; input pertanyaan, textarea jawaban, dan checkbox "Tampilkan di situs". FAQ baru otomatis di urutan terakhir.

### 5.12.1. Pola Dasar Dialog, Konfirmasi & Toast Admin
- **`AdminDialog`:** Bottom sheet `rounded-t-3xl` di ponsel, dialog tengah di tablet/desktop; tombol simpan menempel di kaki dialog (`form="<id>"`), dan dialog "Buang perubahan?" bila isian sudah berubah.
- **`ConfirmDialog`:** Judul menyebut nama item ("Hapus ulasan Rina?"), tombol utama "Ya, hapus" berwarna `#8F2939`, error ditampilkan di dalam dialog (bukan di halaman).
- **Toast Admin (`AdminToastProvider`):** Satu pesan sekaligus, 6 detik, `bottom-[88px] md:bottom-6` (di atas bottom nav ponsel), tombol aksi opsional "Urungkan" dan tombol tutup 44px; nada `error` memakai latar `#FDF4F5` teks `#8F2939`.
- **Pemilih Foto Katalog (`ProductPhotoPicker`):** Dibangun di atas `AdminDialog`; kolom cari 44px, grid ubin foto `aspect-square rounded-2xl` 2/3/4 kolom (HP/tablet/desktop) dengan nama produk `line-clamp-2` di bawah foto; ubin yang dipilih menampilkan lapisan "Menyiapkan foto..." selama file disalin. Di kartu slide, tombol "Pilih dari Katalog" sejajar dengan tombol unggah/ganti/hapus (`ImageUploader` prop `extraActions`).
- **Navigasi Admin Ponsel:** Bawah layar hanya 4 tab `flex-1 min-h-14` (Produk, Galeri, Ulasan dengan `PendingBadge`, Lainnya), ikon dalam pil `px-4 py-1 rounded-full` berlatar `#FBF0F2` saat aktif, label `text-xs` utuh. "Lainnya" membuka `AdminMoreSheet`: lembar `rounded-t-3xl` naik dengan spring (damping 25, stiffness 300), latar `#2E2427/40`, baris menu `min-h-14` dengan ikon dalam kotak 36px, keterangan `text-xs`, lalu Lihat Etalase dan Keluar (`#9A3849`). Tanpa gerak bila pengguna memilih kurangi gerak.
- **Kontras Teks Admin:** Teks sekunder `#5E5256`, placeholder `#75676B`; `#8C8084` dan `#A89CA0` tidak lagi dipakai di admin. Ukuran teks terkecil `text-[11px]` (badge), input `text-base md:text-sm` agar iOS tidak memperbesar layar.

---

### 5.13. Komponen Showcase Kategori & Filter Pills Horizontal 2-Tier (`CatalogPage` & `CategoryModal`)
- **Filter Pills 2-Tier Horizontal di Katalog:**
  - **Tingkat 1 (Kategori Utama):** Wadah `flex items-center gap-2 overflow-x-auto pb-2 px-1 sm:justify-center no-scrollbar`. Tombol pill aktif `bg-[#2E2427] text-white` (untuk 'Semua') atau `bg-[#B84A5E] text-white` (untuk kategori terpilih), tombol pill non-aktif `bg-white text-[#6E6266] border border-[#EFE6E9]`. Masing-masing dilengkapi badge angka counter jumlah produk.
  - **Tingkat 2 (Subkategori Adaptif Multi-Induk):** Wadah `flex items-center gap-1.5 overflow-x-auto pb-1 px-1 sm:justify-center` yang hanya muncul dinamis jika kategori terpilih memiliki subkategori. Tombol subkategori aktif `bg-[#B84A5E] text-white shadow-2xs`, non-aktif `bg-white text-[#6E6266] border border-[#EFE6E9]`, radius lembut `rounded-lg` dengan counter spesifik.
- **Banner Jembatan Silang Antar-Halaman (Cross-Linking Banners):** Wadah `bg-white rounded-3xl border border-[#EFE6E9] p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6` dengan tombol aksi sekunder rounded-2xl.
- **Ritme Tata Letak Beranda (Alternating Background Flow):** Beranda 7 Bab menerapkan ritme warna selang-seling alami tanpa garis batas antar-seksi: Bab 1 Hero (`bg-[#FFF9F5]` Warm Cream, ditutup `StitchDivider`) -> Bab 2 Featured Products (`bg-white`) -> Bab 3 Testimonials (`bg-[#FFF9F5]`) -> Bab 4 How To Order (`bg-white`) -> Bab 5 Souvenir Acara (`bg-[#F3E8F5]` Soft Lilac `secondary-100`, satu-satunya seksi berlatar lilac sebagai momen khas) -> Bab 6 Home FAQ (`bg-[#FFF9F5]`) -> Bab 7 Home Studio (`bg-white`). Seluruh judul seksi Beranda rata kiri secara konsisten.
- **Motif Baris Rajutan (`StitchDivider`):** SVG pola tusukan "V" berulang (`stroke #E89BA7`, opasitas 0.55, tinggi 16px, `aria-hidden`) yang menutup Hero sebagai isyarat material rajutan. Dipakai hemat (satu kali per halaman) agar tetap bermakna.
- **Token Warna Aksi Pekat:** `--color-primary-700: #B84A5E` (teks & tombol aksi utama, kontras >= 4.5:1 di atas putih/krem) dan `--color-primary-800: #9A3849` (hover tombol & teks penekanan). Teks sekunder memakai `#5E5256`/`#6E6266` (kontras >= 5:1), bukan `#8C8084`.
- **Warna Tombol WhatsApp:** Tombol berteks yang membuka WhatsApp (OrderModal, CartDrawer, CustomRequestModal, MobileDrawer, Ketentuan, Galeri, Tentang) memakai aksi utama Dusty Pink pekat `#B84A5E` + teks putih + ikon `FaWhatsapp`, karena teks putih di atas hijau `#25D366` hanya 2.0:1. Hijau WhatsApp hanya dipakai pada FAB ikon (ikon `#0B3D1F`), yang disembunyikan selama tombol aksi hero (`#hero-actions`) terlihat.
- **Kartu Produk Ponsel:** Grid 2 kolom; badge status `Ready` / `PO ~N hari` di kiri atas, Terfavorit berupa ikon bintang (label teks mulai `md:`); baris aksi `flex` dengan tombol *Pesan* `flex-1` dan tombol keranjang `w-11 h-11` agar tidak terpotong.
- **Dialog & Drawer:** Semua modal/drawer memakai hook `useDialogA11y` (role dialog, Escape, fokus terkunci & dikembalikan) dan tampil sebagai *bottom sheet* `rounded-t-3xl` di ponsel; stepper jumlah dan tombol tutup 44px, isi teks `text-sm md:text-[15px]`.
- **Permukaan Bawaan Peramban:** `::selection` berwarna `primary-700` dengan teks putih, `caret-color` `primary-700`, cincin fokus global `:focus-visible` 2px `primary-700` dengan offset 3px, serta `MotionConfig reducedMotion="user"` di `App.jsx` dan blok `@media (prefers-reduced-motion: reduce)` di `index.css`. Judul `h1-h3` memakai `text-wrap: balance` dan paragraf `text-wrap: pretty` secara global; panjang baris bacaan dibatasi `max-w-xl` (sekitar 75 karakter).

---

### 5.14. Komponen Galeri Pesanan & Lightbox (`GalleryPage`, `AdminGalleryPage`, `GalleryItemModal`)
- **Sumber Data:** Gabungan foto pesanan custom (`gallery_items`, lebih dulu) dan foto katalog, judul "Galeri Karya". Baris keterangan kecil di bawah judul ubin dan di lightbox: "Pesanan custom · Kategori" untuk foto pesanan, "Kategori" untuk foto katalog (teks biasa, bukan badge dekoratif).
- **Masonry Publik:** CSS columns `columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-5`, ubin `<button>` `rounded-2xl border border-[#EFE6E9]` dengan rasio foto alami, tinggi minimum skeleton saat memuat, dan judul + kategori terlihat di bawah foto.
- **Lightbox:** Latar `bg-[#1A1416]/95` layar penuh di ponsel, foto `max-h-[70vh]`, panah & tutup 44px, gestur geser; panel putih berisi judul pesanan (Fraunces), keterangan, kategori, estimasi PO + DP 20%, tombol *"Pesan Model Ini"* (`#B84A5E` + `FaWhatsapp`) dan *"Lihat di Katalog"*.
- **Kartu Admin Galeri:** Grid `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3`, foto `aspect-square`, badge `Disembunyikan` di pojok, judul `line-clamp-2`, baris aksi `flex-wrap` (naik/turun, Edit, Hapus 44px) dan tombol lebar penuh Tampilkan/Sembunyikan. Banner kuning `#FFF8E6` untuk tombol "Pindahkan" data portofolio lama.

---

### 5.15. Komponen Manajemen Kategori Admin (`AdminCategoriesPage` & `CategoryModal`)
- **Kartu Kategori & Jenis Produk Admin:** Foto sampul WebP, nama, durasi PO dalam "hari", jumlah produk yang memakai, tombol `ReorderButtons` naik/turun 44px, serta tombol Tampilkan/Sembunyikan (`Eye`/`EyeOff` dengan `aria-label` bernama), Edit, dan Hapus 44px. Slug dan nomor urut tidak ditampilkan.
- **Modal Kategori:** Dibangun di atas `AdminDialog`: nama kategori, durasi PO standar (hari kalender), deskripsi, foto sampul via `ImageUploader`, dan toggle publikasi. Slug dibuat otomatis dari nama (`toUniqueSlug`) dan hanya bisa diubah di `<details>` "Pengaturan lanjutan". Kategori baru otomatis di urutan terakhir.

---

### 5.16. Modal Formulir Ulasan Mandiri Pembeli (`CustomerReviewModal`)
- **Pemicu:** Tombol `+ Tulis Ulasan` berikon `MessageSquareQuote` di seksi Testimoni Beranda.
- **Formulir:** Rating bintang 1-5 interaktif SVG, Nama Lengkap, Asal Kota, Dropdown Produk Terkait (dengan opsi `Lainnya / Tulis Sendiri...` yang memunculkan input teks manual), Textarea Ulasan (max 500 karakter dengan counter), serta Unggah Foto Opsional (otomatis kompres ke WebP via `imageCompressor.js`).
- **Alur Moderasi:** Data tersimpan dengan status `is_active = false` (menunggu moderasi admin di dashboard) dan memunculkan layar feedback sukses yang menenangkan.

---

## 6. Tata Letak Responsif (Responsive Breakpoints & Layout Tiers)

Sistem tata letak Shafina Craft dirancang dengan pendekatan *Mobile-First* yang adaptif di berbagai resolusi layar, dibagi menjadi 3 tingkatan (*tiers*) utama:

### 6.1. Spesifikasi Breakpoint Sistem (Tailwind CSS v4)
| Tingkatan Layout | Rentang Resolusi | Tailwind Prefix | Karakteristik Perangkat |
|:---|:---|:---|:---|
| **Mobile** | `< 768px` | Default / `sm:` (`640px`) | Smartphone (layar sentuh vertikal, orientasi portrait) |
| **Tablet** | `768px - 1023px` | `md:` (`768px`) | iPad, Galaxy Tab, tablet portrait/landscape, layar lipat |
| **Desktop** | `>= 1024px` | `lg:` (`1024px`), `xl:` (`1280px`) | Laptop, layar monitor desktop, workstation |

---

### 6.2. Rincian Tata Letak Tiap Tingkatan

#### 1. Layout Mobile (< 768px)
- **Container & Padding:** `px-4` (16px), lebar fluida 100%.
- **Tipografi & Skala Teks Mobile (Base Unprefixed):**
  - Display (Hero Headline): `text-3xl` (30px), line-height 1.2
  - Heading 1 (Section Title): `text-2xl` (24px), line-height 1.25
  - Heading 2 (Modal / Sub-section): `text-xl` (20px), line-height 1.3
  - Heading 3 (Product Title / Filter): `text-sm sm:text-base` (14px - 16px)
  - Body Large (Hero Subtitle): `text-[15px]` (15px), line-height 1.5
  - Body Normal (Card Body / Form): `text-sm` (14px), line-height 1.5
  - Caption / Small (DP Note / Shipping Hint): `text-xs` (12px), line-height 1.4
  - Badge / Tag Text: `text-[11px]` (11px)
  - Menjamin judul tidak memakan baris berlebihan (*line-wrap*) dan menjaga elemen CTA tetap terlihat di atas lipatan layar (*above the fold*).
- **Header & Navigasi:**
  - Header ramping (`h-14`) dengan logo Shafina Craft di sisi kiri, tombol pintas chat WhatsApp (ikon), serta tombol Burger Menu (`<Menu className="w-6 h-6" />`) di sisi kanan.
  - Saat tombol burger ditekan, memicu terbukanya *Mobile Slide-Over Navigation Drawer* lembut untuk akses instan ke seluruh seksi halaman (Beranda, Katalog, Ketentuan DP, Testimoni, Lokasi Workshop). Bebas dari tombol/tautan admin publik demi menjaga kesan retail profesional; akses admin privat secara eksklusif via rute langsung `/admin`.
  - Filter kategori ditampilkan dalam bentuk *horizontal scrollable pill buttons* yang dapat digeser menggunakan jempol tangan.
- **Hero Section:**
  - Susunan vertikal 1 kolom terpusat.
  - Headline ringkas, pengantar singkat, dan tombol WhatsApp CTA berukuran penuh (*full-width*).
  - Foto produk rajutan unggulan ditempatkan di bawah tombol aksi.
- **Grid Katalog Produk:**
  - 1 kolom untuk kartu vertikal penuh atau 2 kolom ringkas (*compact 2-column grid*, `grid-cols-2 gap-3`).
- **Section Testimoni:**
  - Carousel geser horizontal (*swipeable cards*) atau kartu bertumpuk 1 kolom ringkas dengan navigasi swipe jempol.
- **Section Peta Lokasi:**
  - Susunan vertikal 1 kolom bertumpuk: Panel ringkasan alamat di atas, frame peta responsif tinggi 280px-320px di bawah, dan tombol *"Buka di Google Maps"* berukuran penuh (*full-width*).
- **Modal Pemesanan & Pembayaran/DP:**
  - Berperilaku sebagai *bottom-sheet dialog* atau modal layar penuh bersudut membulat di bagian atas (`rounded-t-3xl`), memudahkan input dengan satu tangan.
- **Tombol WhatsApp Melayang:**
  - Floating action bubble di pojok kanan bawah (`bottom-5 right-4 z-40`).

#### 2. Layout Tablet (768px - 1023px / Breakpoint `md:`)
- **Container & Padding:** `px-6` (24px) hingga `px-8` (32px), lebar konten `max-w-4xl`.
- **Tipografi & Skala Teks Tablet (Prefix `md:`):**
  - Display (Hero Headline): `md:text-4xl` (40px), line-height 1.15
  - Heading 1 (Section Title): `md:text-3xl` (30px), line-height 1.2
  - Heading 2 (Modal / Sub-section): `md:text-[22px]` (22px), line-height 1.3
  - Heading 3 (Product Title / Filter): `md:text-base` (16px)
  - Body Large (Hero Subtitle): `md:text-base` (16px - 17px)
  - Body Normal (Card Body / Form): `md:text-[15px]` (15px)
  - Caption / Small (DP Note / Shipping Hint): `md:text-sm` (13px - 14px)
  - Badge / Tag Text: `md:text-xs` (12px)
  - Memberikan proporsi visual seimbang untuk orientasi portrait maupun landscape.
- **Header & Navigasi:**
  - Header navigasi horizontal lengkap yang proporsional (`h-16`, Logo di kiri, deretan tautan teks Beranda, Katalog, Ketentuan, Testimoni, Lokasi di tengah, dan tombol Chat WA di sisi kanan).
  - Filter kategori disajikan dalam bentuk deret tombol pil dengan pembungkusan otomatis (*wrapping flex pills*, `flex-wrap gap-2.5`).
- **Hero Section:**
  - Layout adaptif seimbang:
    - Mode portrait: Susunan vertikal dengan proporsi visual seimbang.
    - Mode landscape: Layout 2 kolom adaptif (teks & CTA di kiri, foto produk unggulan di kanan).
- **Grid Katalog Produk:**
  - Menggunakan **2 hingga 3 kolom** (`md:grid-cols-2 md:gap-5` atau `grid-cols-3` untuk varian compact), memastikan kartu produk memiliki dimensi ideal untuk menampilkan foto, badge estimasi PO, dan tombol kalkulator.
- **Section Testimoni:**
  - Grid 2 kolom kartu ulasan (`md:grid-cols-2 md:gap-4.5`).
- **Section Peta Lokasi:**
  - Susunan proporsional terpadu: Panel informasi alamat dan jam buka berdampingan harmonis dengan frame peta aspek rasio `16:9` (tinggi peta ~360px).
- **Modal Pemesanan & Pembayaran/DP:**
  - Modal melayang di tengah layar (*centered modal*) berukuran sedang (`max-w-xl`), dilengkapi efek bayangan lembut dan backdrop blur.
- **Dashboard Admin (Tablet):**
  - Sidebar navigasi dapat disembunyikan (*collapsible sidebar*) atau berupa navbar atas dengan tombol drawer, memberikan ruang maksimal bagi tabel daftar produk kriya dan ulasan testimoni.

#### 3. Layout Desktop (>= 1024px / Breakpoint `lg:` & `xl:`)
- **Container & Padding:** `max-w-7xl mx-auto px-8` (32px) hingga `px-12` (48px).
- **Tipografi & Skala Teks Desktop (Prefix `lg:` & `xl:`):**
  - Display (Hero Headline): `lg:text-5xl xl:text-[52px]` (48px - 52px), line-height 1.15
  - Heading 1 (Section Title): `lg:text-4xl` (36px), line-height 1.2
  - Heading 2 (Modal / Sub-section): `lg:text-2xl` (24px), line-height 1.3
  - Heading 3 (Product Title / Filter): `lg:text-lg` (18px)
  - Body Large (Hero Subtitle): `lg:text-lg` (18px - 20px), line-height 1.6
  - Body Normal (Card Body / Form): `lg:text-base` (16px), line-height 1.6
  - Caption / Small (DP Note / Shipping Hint): `text-sm` (14px), line-height 1.4
  - Badge / Tag Text: `text-xs` (12px - 13px)
  - Menghadirkan kontras hierarki visual berkelas khas karya kriya handmade premium.
- **Header & Navigasi:**
  - Header navbar permanen dengan logo di kiri, tautan navigasi utama di tengah, dan tombol aksi WhatsApp di kanan.
  - Bar pencarian interaktif dan filter kategori tertata rapi di atas katalog produk.
- **Hero Section:**
  - Layout 2 kolom penuh (*asymmetrical 2-column grid*, rasio 55:45):
    - Sisi kiri: Headline besar (*Display font 48px*), narasi kriya rajutan Padang, badge keunggulan (*Handmade*, *Gratis Ongkir Padang*, *Kustom Nama*), dan tombol aksi ganda.
    - Sisi kanan: Kolase foto produk rajutan unggulan bersudut membulat estetis (`rounded-3xl`) dengan ornamen pastel melayang.
- **Grid Katalog Produk:**
  - Menggunakan **3 hingga 4 kolom** (`lg:grid-cols-3 xl:grid-cols-4 gap-6`), memaksimalkan visibilitas produk dalam satu bidang pandang monitor.
- **Section Testimoni:**
  - Grid 3 kolom kartu ulasan (`lg:grid-cols-3 gap-6`), menampilkan variasi rating dan review pelanggan secara harmonis.
- **Section Peta Lokasi:**
  - Grid 2 kolom asimetris berdampingan (rasio 38:62): Panel info workshop dan jam operasional di sisi kiri, frame peta interaktif Google Maps luas di sisi kanan berbingkai `rounded-3xl`.
- **Modal Pemesanan & Pembayaran/DP:**
  - Modal dialog luas di tengah layar (`max-w-2xl` atau layout 2 panel: panel ringkasan produk di kiri, form kalkulator pembayaran/DP & pengiriman di kanan).
- **Dashboard Admin (Desktop):**
  - Tata letak dua kolom tetap (*fixed two-column layout*): Sidebar navigasi vertikal permanen di sisi kiri (260px) dan area konten utama luas di sisi kanan untuk tabel CRUD produk, tabel manajemen testimoni, form upload foto, dan pengaturan profil toko.

---

## 7. Sistem Gerak & Mikro-Interaksi (Motion & Micro-Interactions System)

Untuk memperkuat citra karya kriya handmade yang tenang, hangat, dan teliti, sistem antarmuka Shafina Craft mengintegrasikan pustaka deklaratif **`motion` (`^14.14.x` via `motion/react`)** dan standarisasi CSS modern berbasis akselerasi GPU yang ringan, mulus 60 FPS, dan elegan.

### 7.1. Nilai Inti Gerak (Motion Core Principles)
1. **Gentle & Artisanal (Lembut & Anggun):**
   - Gerakan tidak boleh mengejutkan, tajam, atau terlalu cepat.
   - Transisi mengalir anggun dengan akselerasi yang halus, merefleksikan ketelatenan merajut benang dan membuat kerajinan tangan.
2. **Purposeful & Informative (Bermakna & Responsif):**
   - Setiap animasi bertujuan memberi umpan balik instan (*visual affordance*) atas aksi pengguna (misal: penekanan tombol, konfirmasi penyalinan, atau penambahan barang ke keranjang).
   - Menghindari animasi dekoratif yang tidak fungsional dan berlebihan.
3. **GPU-Accelerated & Performant (Ringan & 60 FPS):**
   - Seluruh animasi wajib 100% menggunakan properti yang diakselerasi perangkat keras grafis (GPU), yaitu `transform` dan `opacity`.
   - Menghindari manipulasi properti berat seperti `height`, `margin`, atau `padding` secara berulang yang dapat memicu *layout reflow/repaint* lambat pada ponsel pintar.

---

### 7.2. Skala Token Durasi & Kurva Easing Standar

| Tingkat Kecepatan | Rentang Durasi | Peruntukan Komponen | Model Easing / Fisika Pegas |
|:---|:---|:---|:---|
| **Fast** | 150ms - 200ms | Tombol tekan, checkbox, switch, badge pop, feedback salin | `whileTap={{ scale: 0.95 }}` / `ease-soft-out` |
| **Normal** | 250ms - 300ms | Modal dialog popup, banner notifikasi, kartu lift hover | `type: "spring", damping: 25, stiffness: 300` |
| **Slow** | 350ms - 500ms | Slide-over drawer keranjang, mobile navigation drawer | `type: "spring", damping: 28, stiffness: 280` |
| **Ambient** | 3.5s - 4s loop | Efek denyut melayang tombol WA (FAB), auto-play ulasan | `cubic-bezier(0.4, 0, 0.2, 1)` (`animate-float-pulse`) |

---

### 7.3. Spesifikasi Mikro-Interaksi Komponen UI

1. **Umpan Balik Sentuhan Tombol (Button Tap Feedback):**
   - Menggunakan `motion.button` / `motion.a` dengan `whileHover={{ scale: 1.02 }}` dan `whileTap={{ scale: 0.96 }}` atau utilitas CSS `active:scale-95 transition-all duration-150 ease-out`.
2. **Elevasi Kartu Produk & Testimoni (Card Hover/Active Lift):**
   - Kartu sedikit terangkat dan bayangan melembut saat diarahkan kursor:
   - Implementasi: `motion.div` dengan `whileHover={{ y: -4 }}` atau class Tailwind `transition-all duration-300 ease-soft-out hover:-translate-y-1 hover:shadow-pastel-modal`.
3. **Drawer Geser Keranjang & Menu Mobile (Slide-Over Drawer):**
   - Wadah drawer meluncur dari sisi kanan layar (`x: "100%"` ke `x: 0`) dengan transisi pegas:
   - Panel Drawer: `<motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 280 }}>`.
   - Backdrop Gelap / Blur: `<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>`.
4. **Modal Dialog Pemesanan & Dashboard (Modal Popup):**
   - Kotak modal muncul membesar lembut dari skala 95% ke 100% berpadu dengan efek fade-in:
   - Kontainer Dialog: `<motion.div initial={{ scale: 0.95, opacity: 0, y: 16 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 16 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}>`.
   - Backdrop Gelap: `<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>`.
5. **Accordion FAQ Buka/Tutup Dinamis:**
   - Panel jawaban melipat/membuka dengan mulus menggunakan interpolasi tinggi otomatis tanpa layout shift patah:
   - Konten: `<AnimatePresence initial={false}>{isOpen && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }}>...</motion.div>}</AnimatePresence>`.
   - Rotasi Ikon Panah: `transition-transform duration-250 ease-soft-in-out` (`rotate-0` ke `rotate-180`).
6. **Tombol Melayang WhatsApp / FAB (Efek Denyut Mengambang / Floating Pulse):**
   - Tombol mengapung lembut di sudut layar dengan denyut berulang setiap 3.5 detik untuk memikat calon pembeli secara santun:
   - Animasi Token: `animate-float-pulse` (menggunakan keyframe `@keyframes float-pulse` dengan elevasi bayangan dinamis hijau lembut) dipadukan dengan `motion.a` saat pertama kali muncul (`initial={{ scale: 0, opacity: 0 }}` ke `animate={{ scale: 1, opacity: 1 }}`).
7. **Banner Notifikasi & Error Alert:**
   - Notifikasi sukses atau error muncul turun lembut dari atas:
   - Kontainer Alert: `<motion.div initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.2 }}>`.
8. **Slide Banner Foto Hero Otomatis:**
   - Transisi antar foto pada slider hero menggunakan pergantian cross-fade mulus:
   - Kontainer Slide: `<AnimatePresence mode="wait"><motion.img key={currentIndex} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: "easeInOut" }} /></AnimatePresence>`.

---

### 7.4. Pola Implementasi Motion di React 19

Seluruh komponen yang membutuhkan transisi state deklaratif wajib mengimpor pustaka dari sub-modul modern:

```jsx
// Pola resmi impor di React 19
import { motion, AnimatePresence } from "motion/react";

// 1. Pola Modal Dialog Ber-Exit Animation
export function AppModal({ isOpen, onClose, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl p-5 shadow-xl"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

---

### 7.5. Aksesibilitas & Standar Reduksi Gerak (Prefers-Reduced-Motion)

Aplikasi wajib menghormati preferensi pengguna yang mengaktifkan mode reduksi gerak pada sistem operasi mereka (misalnya pengguna yang mengalami *vestibular disorder* atau sensitivitas pusing akibat gerakan berulang):

1. **Aturan Global:**
   - Seluruh animasi berulang (seperti denyut FAB WhatsApp `animate-float-pulse` dan shimmer) wajib berhenti seketika saat terdeteksi media query `(prefers-reduced-motion: reduce)`.
   - Pustaka `motion` secara bawaan mendeteksi preferensi sistem dan mereduksi durasi animasi menjadi instan.
2. **Penerapan Tailwind CSS:**
   - Terapkan varian `motion-reduce:` pada kelas elemen:
   - Contoh: `motion-reduce:animate-none motion-reduce:transition-none motion-reduce:transform-none`
   - Transisi modal dan drawer beralih menjadi transisi instan tanpa efek zoom atau slide yang memusingkan.

---

## 8. Pola Navigasi Multi-Page & Scroll UX (ScrollToTop Pattern)

Untuk menjamin pengalaman berselancar yang mulus dan bebas kendala visual (seperti posisi layar tersangkut di bagian bawah saat berpindah rute):

1. **Konsistensi Navigasi 5 Rute Publik Utama:**
   - Seluruh tautan publik menggunakan elemen `<Link to="...">` dari React Router DOM:
     - Beranda (`/`)
     - Katalog (`/katalog`)
     - Galeri (`/galeri`)
     - Ketentuan &amp; FAQ (`/ketentuan`)
     - Tentang Kami &amp; Studio (`/tentang`)
   - Dilarang keras menggunakan tag `<a href="/#section">` yang rapuh terhadap kegagalan lintas rute (*cross-route hash failure*).
2. **Pola Pemulihan Posisi Layar Otomatis (`ScrollToTop`):**
   - Komponen `src/components/common/ScrollToTop.jsx` disematkan tepat di dalam `<BrowserRouter>` pada `App.jsx`.
   - Mengamati perubahan `pathname` dan `hash` melalui hook `useLocation()`.
   - **Tanpa Hash:** Melakukan `window.scrollTo(0, 0)` seketika sehingga pengguna selalu disambut dari puncak halaman yang bersih.
   - **Dengan Hash:** Mencari elemen DOM target (`document.getElementById(id)`) dan menjalankan `element.scrollIntoView({ behavior: "smooth" })` setelah DOM selesai dirender.
