# Architecture Document (Sistem & Teknis)
## Proyek: Shafina Craft — Landing Page Katalog & Dashboard Admin

---

## 1. Ikhtisar Arsitektur (Architecture Overview)

Sistem Shafina Craft dirancang dengan pendekatan **Fullstack Modern & Decoupled Backend-as-a-Service (BaaS)** yang ringan, berbiaya efisien, dan memiliki skalabilitas tinggi untuk skala UMKM. 

- **Frontend & Application Layer:** Vite + React 19 + TypeScript + Tailwind CSS v4
- **Backend & Database:** Google Firebase (Firestore Database, Firebase Storage, Firebase Authentication)
- **Deployment & Hosting:**
  - **Fase Awal (MVP):** Vercel (Static SPA Hosting, Edge CDN, SSL otomatis, zero-maintenance)
  - **Fase Pertumbuhan (Roadmap):** Self-hosted VPS (Nginx Static Web Server / Docker Container)

---

## 2. Diagram Alur Sistem (System Architecture Diagram)

```
       +-----------------------------------------------------------+
       |                     PENGGUNA (CLIENT)                     |
       +-----------------------------+-----------------------------+
                                     |
               +---------------------+---------------------+
               |                                           |
               v                                           v
    [ Public Visitor (HP/PC) ]                  [ Admin Shafina Craft ]
               |                                           |
               | Akses Web                                 | Login & Upload
               v                                           v
+-------------------------------------------------------------------------+
|                       VITE REACT SPA (VERCEL)                           |
|                                                                         |
|  +---------------------------+        +------------------------------+  |
|  |   Public Pages (Routes)   |        | Admin Dashboard (Protected)  |  |
|  | - Hero & Branding         |        | - ProtectedRoute AuthGuard   |  |
|  | - Katalog & Filter Kriya  |        | - CRUD Produk & Harga        |  |
|  | - Form Spek & Biaya/DP   |        | - CRUD Testimoni Pelanggan   |  |
|  | - Edukasi Ongkir Padang   |        | - Upload Foto (HP Gallery)   |  |
|  | - Testimoni Dinamis       |        | - Pengaturan Profil Bisnis   |  |
|  | - Peta Workshop (G-Maps)  |        |                              |  |
|  +-------------+-------------+        +--------------+---------------+  |
|                |                                     |                  |
+----------------|-------------------------------------|------------------+
                 |                                     |
                 | Format Pesanan                      | SDK Calls
                 v                                     v
+--------------------------------+   +------------------------------------+
|         WHATSAPP ADMIN         |   |         FIREBASE ECOSYSTEM         |
|  Customer diarahkan ke chat WA |   |                                    |
|  dengan detail produk, spek,   |   |  - Firebase Auth: Login Admin      |
|  biaya/DP, dan alamat kirim    |   |  - Firestore: Produk, Testimoni... |
+--------------------------------+   |  - Firebase Storage: Foto & Review |
                                     +------------------------------------+
```

---

## 3. Tech Stack, Versi & Pemilihan Teknologi

| Komponen | Teknologi | Versi | Alasan Pemilihan & Peran |
|:---|:---|:---|:---|
| **Runtime Environment** | Node.js | `>= 20.x` (LTS) / `v24.x` | Runtime JavaScript modern dengan performa V8 engine optimal. |
| **Build Tool & Dev Server** | Vite | `^6.2.0` | Build tool generasi baru dengan HMR (Hot Module Replacement) instan berbasis ES modules. |
| **UI Library Core** | React & React DOM | `^19.0.0` | Versi stabil React dengan dukungan Action state, hooks modern, dan integrasi penuh Vite. |
| **Client Routing** | React Router (DOM) | `^7.2.0` | Standar industri routing deklaratif untuk SPA, mendukung nested layouts dan ProtectedRoute. |
| **Bahasa Pemrograman** | TypeScript | `^5.7.3` | Menjamin tipe data yang konsisten (tipe produk, pesanan, dan konfigurasi) untuk meminimalkan runtime error. |
| **Styling Engine** | Tailwind CSS | `^4.0.9` | CSS-first modern engine v4 terbaru menggunakan plugin native `@tailwindcss/vite` tanpa file postcss.config.js. Mendukung tipografi adaptif 3 tingkatan (Mobile, Tablet, Desktop) berbasis token font Plus Jakarta Sans. |
| **Optimasi Gambar** | react-lazy-load-image-component | `^1.6.2` | Lazy loading foto katalog interaktif dengan efek transisi blur-up dan intersection observer. |
| **Ikonografi UI Sistem** | Lucide React | `^0.475.0` | Khusus ikon antarmuka umum (pencarian, navigasi, filter keranjang, upload, delete, edit, status). |
| **Ikonografi Brand & App** | React Icons | `^5.5.0` | Khusus ikon logo resmi aplikasi dan media sosial (WhatsApp `FaWhatsapp`, Instagram `FaInstagram`, TikTok `FaTiktok`). |
| **Database** | Firebase Firestore (NoSQL) | `^11.3.0` | Database berbasis dokumen yang fleksibel untuk data produk kriya dan pengaturan toko dengan query cepat. |
| **Media Storage** | Firebase Storage | `^11.3.0` | Penyimpanan aman untuk upload foto rajutan/aksesoris langsung dari kamera atau galeri HP tanpa broken link. |
| **Autentikasi** | Firebase Authentication | `^11.3.0` | Mengamankan halaman dashboard admin dengan login email & password. |
| **Utility Classes** | clsx & tailwind-merge | `^2.1.1` & `^3.0.1` | Penggabungan class Tailwind dinamis yang aman dan bebas konflik (`cn()` utility helper). |
| **Deployment Awal** | Vercel (Static SPA) | Production | Hosting web statis global CDN dengan URL rewrite otomatis ke index.html melalui `vercel.json`. |
| **Deployment Lanjutan** | Linux VPS (Ubuntu/Debian) | Nginx / Docker | Opsi self-hosted mandiri menyajikan folder `dist/` melalui Nginx web server static. |

---

### 3.1. Spesifikasi Dependensi `package.json`

```json
{
  "name": "shafina-craft",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint ."
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.2.0",
    "firebase": "^11.3.0",
    "lucide-react": "^0.475.0",
    "react-icons": "^5.5.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.0.1",
    "react-lazy-load-image-component": "^1.6.2"
  },
  "devDependencies": {
    "vite": "^6.2.0",
    "@vitejs/plugin-react": "^4.3.4",
    "tailwindcss": "^4.0.9",
    "@tailwindcss/vite": "^4.0.9",
    "typescript": "^5.7.3",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@types/react-lazy-load-image-component": "^1.6.4"
  }
}
```

#### Konfigurasi `vite.config.ts`
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

---

### 3.2. Arsitektur Ikonografi (Dual-Library Strategy)

Untuk menjaga estetika dan akurasi representasi brand, proyek ini menerapkan pemisahan tanggung jawab antara dua pustaka ikon:

1. **`lucide-react` (System UI Icons):**
   - **Tujuan:** Digunakan untuk semua kontrol antarmuka internal website.
   - **Contoh Ikon:** `Search`, `Filter`, `ShoppingBag`, `Upload`, `Trash2`, `Edit3`, `ChevronDown`, `CheckCircle2`, `AlertCircle`, `X`.
   - **Karakter Visual:** Ketebalan garis seragam (*stroke width 1.75 - 2*), geometris, dan minimalis.

2. **`react-icons` (Brand, Social & App Icons):**
   - **Tujuan:** Digunakan khusus untuk logo resmi aplikasi pihak ketiga dan media sosial yang membutuhkan representasi identik dengan logo aslinya.
   - **Sub-Modul Utama:** `react-icons/fa6` (FontAwesome 6) dan `react-icons/si` (Simple Icons).
   - **Contoh Penggunaan:**
     - WhatsApp CTA Button: `<FaWhatsapp className="text-xl text-white" />`
     - Social Footer Links: `<FaInstagram />`, `<FaTiktok />`
     - Layanan Ekspedisi: `<FaTruckFast />`

```typescript
// Contoh implementasi di src/components/landing/HeroSection.tsx atau OrderModal.tsx
import { ArrowRight, Sparkles, Clock, Check } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa6";

export function WhatsappOrderButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold rounded-full shadow-md transition-all duration-300"
    >
      <FaWhatsapp className="w-5 h-5" />
      <span>Lanjutkan Pemesanan ke WhatsApp</span>
    </button>
  );
}
```

---

## 4. Struktur Database (Firestore Schema)

Firestore menggunakan struktur Collection & Document sebagai berikut:

### 4.1. Koleksi: `products`
Menyimpan seluruh katalog kriya, aksesoris, dan rajutan.

```typescript
interface Product {
  id: string;                    // Auto-generated Firestore ID
  name: string;                  // Nama produk, misal: "Tas Rajut Selempang Pastel"
  slug: string;                  // URL-friendly identifier, misal: "tas-rajut-selempang-pastel"
  category: "souvenir" | "aksesoris" | "rajutan"; // Kategori produk
  type: "ready" | "po";          // "ready" (Ready Stock) atau "po" (Pre-Order)
  price: number;                 // Harga produk dalam Rupiah (misal: 150000)
  isPriceFlexible: boolean;      // true jika harga bersifat dinamis / "Mulai dari"
  poDurationDays?: number;       // Estimasi hari PO khusus (opsional, jika override dari default kategori)
  customPoDurationText?: string; // Teks kustom misal "3-5 Hari" jika berbeda dari default
  minDpPercent?: number;         // Persentase minimal DP untuk PO (default 20, tidak berlaku untuk ready stock)
  imageUrl: string;              // URL publik gambar dari Firebase Storage
  imageStoragePath: string;      // Path storage (untuk kebutuhan hapus gambar saat produk dihapus)
  description: string;           // Deskripsi material, dimensi, dan catatan pengerjaan
  isFeatured: boolean;           // Apakah ditampilkan di section produk unggulan
  isActive: boolean;             // Menentukan apakah produk tampil di katalog publik
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 4.2. Koleksi: `settings` (Dokumen: `business_profile`)
Menyimpan konfigurasi umum bisnis Shafina Craft yang dikelola secara komprehensif oleh Admin melalui dashboard.

```typescript
interface BusinessSettings {
  // Identitas Brand
  brandName: string;                     // "Shafina Craft"
  tagline: string;                       // "Kriya & Rajutan Handmade Khas Padang"
  description: string;                   // Deskripsi profil usaha untuk landing page & SEO
  logoUrl?: string;                      // URL logo toko dari Firebase Storage

  // Kontak & Komunikasi
  whatsappNumber: string;                // Nomor WhatsApp utama penerima order, misal: "628xxxxxxxxxx"
  altWhatsappNumber?: string;            // Nomor WhatsApp cadangan / CS kedua

  // Lokasi & Alamat Workshop
  fullAddress: string;                   // Alamat fisik lengkap workshop di Padang
  city: string;                          // "Kota Padang"
  googleMapsUrl?: string;                // Tautan Google Maps untuk lokasi workshop di aplikasi HP
  googleMapsEmbedUrl?: string;           // Tautan URL Iframe Embed Google Maps untuk tampilan peta interaktif web
  workshopHours?: string;                // Jam operasional, misal: "Senin - Sabtu: 09.00 - 17.00 WIB"

  // Ketentuan Pengiriman
  freeShippingCoverage: string;          // "Sekitaran Kota Padang"
  supportedCouriers: string[];           // Daftar ekspedisi: ["JNE", "J&T", "SiCepat", "Pos Indonesia"]

  // Aturan Bisnis & PO per Kategori
  defaultDpPercent: number;              // Standar persentase minimal DP untuk PO (default: 20)
  defaultPoDurationRajutanDays: number;  // Estimasi standar PO Rajutan (default: 30 hari / 1 bulan)
  defaultPoDurationAksesorisDays: number;// Estimasi standar PO Aksesoris (default: 14 hari / 1-2 minggu)
  defaultPoDurationSouvenirDays: number; // Estimasi standar PO Souvenir (default: 14 hari / 1-2 minggu)

  // Rekening Bank Resmi (Untuk Pembayaran Lunas & DP)
  bankAccounts: Array<{
    bankName: string;                    // Misal: "Bank BCA", "Bank Mandiri", "DANA"
    accountNumber: string;               // Misal: "1234567890"
    accountHolder: string;               // Nama pemilik rekening, misal: "Nadiya Zhafirah"
  }>;

  // Media Sosial & Channel Eksternal
  instagramUrl?: string;                 // Tautan Instagram resmi
  tiktokUrl?: string;                    // Tautan TikTok resmi
  marketplaceUrl?: string;               // Tautan Shopee / Tokopedia (opsional)

  updatedAt: FirebaseFirestore.Timestamp;
}
```

### 4.3. Koleksi: `inquiries` (Opsional / Log Leads)
Menyimpan rekam jejak form yang diisi pelanggan sebelum diteruskan ke WhatsApp (berguna untuk analitik admin).

```typescript
interface OrderInquiry {
  id: string;
  customerName: string;
  customerPhone: string;
  shippingArea: "padang" | "luar_padang";
  shippingAddress?: string;
  items: Array<{
    productId: string;
    productName: string;
    category: string;
    type: "ready" | "po";
    price: number;
    customNotes?: string;
  }>;
  paymentType: "full" | "dp";   // "full" (lunas 100% untuk Ready Stock) atau "dp" (DP 20% untuk PO)
  totalEstimatedPrice: number;
  calculatedDpAmount?: number;  // 20% dari total (hanya jika PO)
  remainingAmount?: number;     // 80% dari total (hanya jika PO)
  isFreeShipping: boolean;      // true jika Padang
  createdAt: FirebaseFirestore.Timestamp;
}
```

### 4.4. Koleksi: `testimonials`
Menyimpan ulasan kepuasan pelanggan yang dikurasi dan dikelola oleh Admin untuk ditampilkan di landing page publik.

```typescript
interface Testimonial {
  id: string;                    // Auto-generated Firestore ID
  customerName: string;          // Nama pelanggan/pembeli, misal: "Rina S."
  customerCity?: string;         // Asal kota/wilayah, misal: "Padang"
  rating: number;                // Skor kepuasan (skala 1 - 5)
  reviewText: string;            // Isi ulasan/testimoni
  productName?: string;          // Nama produk kriya yang dipesan (opsional)
  avatarUrl?: string;            // URL publik foto pembeli / screenshot bukti chat dari Firebase Storage
  avatarStoragePath?: string;    // Path storage untuk penghapusan gambar
  isActive: boolean;             // Menentukan apakah tampil di landing page publik
  isFeatured: boolean;           // Menentukan apakah ditampilkan di highlight utama / carousel
  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}
```

---

## 5. Struktur Direktori Proyek (Vite + React SPA)

```
UMKM/
├── docs/
│   ├── PRD.md
│   ├── ARCHTECTURE.md
│   ├── DESIGN_SYSTEM.md
│   └── INSTALLATION_GUIDE.md
├── AGENTS.md
├── index.html                        # Entry point HTML aplikasi web Vite
├── public/
│   ├── favicon.ico
│   ├── logo-shafina.svg
│   └── placeholders/
├── src/
│   ├── main.tsx                      # Bootstrap React & Root element mounting
│   ├── index.css                     # Directive @import "tailwindcss"; & token @theme
│   ├── routes/
│   │   ├── AppRoutes.tsx             # Konfigurasi rute React Router v7
│   │   └── ProtectedRoute.tsx        # Auth Guard pembungkus rute khusus admin
│   ├── layouts/
│   │   ├── PublicLayout.tsx          # Layout navbar & footer publik
│   │   └── AdminLayout.tsx           # Layout sidebar & header admin
│   ├── pages/
│   │   ├── public/
│   │   │   └── HomePage.tsx          # Landing Page Utama (Hero, Katalog, Form, Ketentuan, Testimoni)
│   │   └── admin/
│   │       ├── AdminLoginPage.tsx    # Halaman Login Admin
│   │       ├── AdminDashboardPage.tsx# Statistik & Ringkasan Produk
│   │       ├── AdminProductsPage.tsx # Daftar Produk (Tabel & Filter)
│   │       ├── AdminNewProductPage.tsx   # Form Tambah Produk + Upload Foto
│   │       ├── AdminEditProductPage.tsx  # Form Edit Produk & Update Harga
│   │       ├── AdminTestimonialsPage.tsx # Manajemen CRUD Testimoni & Review
│   │       └── AdminSettingsPage.tsx # Pengaturan Profil Bisnis, Kontak & Rekening
│   ├── components/
│   │   ├── ui/                       # Komponen dasar (Button, Input, Badge, Dialog)
│   │   ├── landing/                  # Komponen Landing Page Publik
│   │   │   ├── HeroSection.tsx
│   │   │   ├── CatalogSection.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── OrderModal.tsx        # Form Order Hybrid & Kalkulator Pembayaran/DP
│   │   │   ├── ShippingPolicy.tsx    # Info Free Ongkir Padang vs Ekspedisi
│   │   │   ├── Testimonials.tsx      # Section ulasan dinamis dari Firestore
│   │   │   ├── TestimonialCard.tsx   # Komponen kartu testimoni individual
│   │   │   ├── LocationMapSection.tsx# Tampilan peta interaktif Google Maps workshop
│   │   │   └── Footer.tsx
│   │   └── admin/                    # Komponen Khusus Dashboard Admin
│   │       ├── AdminNav.tsx
│   │       ├── ImageUploader.tsx     # Komponen upload foto ke Firebase Storage
│   │       ├── ProductTable.tsx
│   │       └── TestimonialTable.tsx  # Tabel manajemen ulasan & toggle status aktif
│   ├── lib/
│   │   ├── firebase/
│   │   │   ├── config.ts             # Inisialisasi Firebase App (import.meta.env)
│   │   │   ├── auth.ts               # Hook / Fungsi Login & Logout
│   │   │   ├── firestore.ts          # Fungsi Query & Mutasi Firestore
│   │   │   └── storage.ts            # Fungsi Upload & Hapus Foto
│   │   └── utils/
│   │       ├── cn.ts                 # Helper clsx + tailwind-merge
│   │       ├── currency.ts           # Format Rupiah (IDR)
│   │       ├── errorHandler.ts       # Helper penanganan error aman pengguna & log teknis dev
│   │       └── whatsapp.ts           # Generator Text & URL WhatsApp Terstruktur
│   └── types/
│       ├── product.ts
│       ├── settings.ts
│       └── testimonial.ts
├── vite.config.ts
├── vercel.json                       # Konfigurasi SPA rewrite ke index.html
├── tsconfig.json
├── package.json
└── README.md
```

---

## 6. Integrasi Eksternal & Alur Logika

### 6.1. Alur Upload Foto Produk (Admin Dashboard)
1. Admin memilih foto produk dari galeri HP atau laptop.
2. Komponen `ImageUploader` melakukan kompresi sisi klien (mengubah ke format WebP/JPEG ringan).
3. File diunggah ke Firebase Storage pada direktori `products/{timestamp}_{fileName}`.
4. Firebase Storage mengembalikan `downloadURL` publik yang disimpan ke dokumen produk di Firestore.
5. Saat produk dihapus, file gambar terkait di Firebase Storage ikut dihapus secara otomatis.

### 6.2. Logika Generator Pesanan WhatsApp (Hybrid Checkout)
Ketika pengunjung mengisi formulir di web:
1. Pengunjung memilih produk atau custom order.
2. Pengunjung memilih wilayah:
   - *Sekitaran Kota Padang* -> `Biaya Kirim: GRATIS ONGKIR`
   - *Luar Kota Padang* -> `Biaya Kirim: Ditanggung Customer (Ekspedisi)`
3. Sistem menghitung berdasarkan tipe produk:
   - **Jika Produk Ready Stock:**
     - **TIDAK ADA DP** (Pembayaran Lunas 100%).
     - `Total Pembayaran`: Rp X (Lunas 100%)
   - **Jika Produk Pre-Order (PO):**
     - `Estimasi Total`: Rp X
     - `Minimal DP (20%)`: Rp (0.2 * X)
     - `Sisa Pelunasan (80%)`: Rp (0.8 * X)
4. Format pesan WhatsApp yang dihasilkan secara otomatis:

**A. Format Pesan WhatsApp untuk Ready Stock (Lunas 100%):**
```text
Halo Admin Shafina Craft, saya ingin memesan:
------------------------------------------
Produk: [Nama Produk]
Kategori: [Souvenir / Aksesoris / Rajutan]
Status: Ready Stock (Siap Kirim)
Jumlah: [Jumlah] pcs
Catatan Kustom: [Warna / Inisial / Keterangan]
------------------------------------------
Wilayah Kirim: [Kota Padang (Gratis Ongkir) / Luar Kota Padang (Ekspedisi)]
Total Pembayaran: Rp [Total] (Lunas 100% - Tanpa DP)
------------------------------------------
Transfer Pembayaran ke Rekening Resmi Toko:
[Nama Bank] - [Nomor Rekening] a.n [Nama Pemilik]
------------------------------------------
Mohon konfirmasi ketersediaan stok dan pesanan saya. Terima kasih!
```

**B. Format Pesan WhatsApp untuk Pre-Order (Skema DP 20%):**
```text
Halo Admin Shafina Craft, saya ingin memesan:
------------------------------------------
Produk: [Nama Produk / Custom Kriya]
Kategori: [Souvenir / Aksesoris / Rajutan]
Status: Pre-Order (Estimasi Pengerjaan: ~1 Bulan / ~1-2 Minggu)
Jumlah: [Jumlah] pcs
Catatan Kustom: [Warna / Inisial / Ukuran / Detail Kustom]
------------------------------------------
Wilayah Kirim: [Kota Padang (Gratis Ongkir) / Luar Kota Padang (Ekspedisi)]
Estimasi Total: Rp [Total]
Minimal DP (20%): Rp [DP] (Sisa pelunasan Rp [Sisa] sebelum pengiriman)
------------------------------------------
Transfer DP ke Rekening Resmi Toko:
[Nama Bank] - [Nomor Rekening] a.n [Nama Pemilik]
------------------------------------------
Mohon konfirmasi pesanan dan antrean pengerjaan. Terima kasih!
```

### 6.3. Konvensi Penulisan Kode Junior-Friendly & Bahasa Penamaan
Arsitektur kode Shafina Craft dirancang secara eksplisit agar ramah bagi pengembang tingkat junior tanpa mengorbankan kualitas dan standar industri:
1. **Bahasa Penamaan (Industry-Standard English Naming):**
   - Seluruh nama variabel, konstanta, fungsi, method, parameter, tipe data/interface, nama berkas, dan direktori wajib menggunakan Bahasa Inggris baku.
   - Konvensi:
     - Variabel, fungsi, parameter: `camelCase` (contoh: `fetchProductCatalog`, `isFreeShipping`, `targetProductId`).
     - Konstanta konfigurasi: `UPPER_SNAKE_CASE` (contoh: `DEFAULT_PO_DURATION_DAYS`, `MIN_DP_PERCENT`).
     - Komponen React & Tipe Data: `PascalCase` (contoh: `ProductCard`, `OrderModal`, `BusinessSettings`).
     - Berkas utilitas & hooks: `camelCase` (contoh: `errorHandler.ts`, `useAuth.ts`).
2. **Komentar Penjelasan (Beginner-Friendly Indonesian with Step Numbers):**
   - Setiap fungsi logika bisnis atau hook interaktif wajib memiliki komentar berbahasa Indonesia yang mendidik, runtut, dan komunikatif.
   - Struktur komentar wajib menyertakan nomor urut langkah (contoh: `// Langkah 1: Validasi input data`, `// Langkah 2: Proses mutasi data`, `// Langkah 3: Perbarui state UI`).
3. **Penerapan Skala Tipografi Responsif 3 Tingkatan:**
   - Komponen antarmuka wajib mengadopsi kelas tipografi adaptif sesuai spesifikasi [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md) (`text-3xl md:text-4xl lg:text-5xl` untuk headline hero; `text-2xl md:text-3xl lg:text-4xl` untuk judul section; `text-sm md:text-base` untuk body text) guna menjamin estetika visual dan keterbacaan yang ergonomis pada perangkat smartphone, tablet, maupun layar komputer lebar.

### 6.4. Arsitektur Penanganan Error Terpusat & Pemisahan Logika (User vs Developer)
Untuk mencegah kebocoran informasi teknis ke calon pembeli sekaligus memberikan pengalaman *debugging* yang cepat bagi pengembang, proyek menerapkan pemisahan ketat pada `src/lib/utils/errorHandler.ts`:

```typescript
// Langkah 1: Tentukan tipe data standar respon error aplikasi
export interface AppErrorResponse {
  userMessage: string;      // Pesan aman, ramah, dan menenangkan untuk pengguna
  developerDetails?: any;   // Detail teknis lengkap untuk konsol pengembang
}

// Langkah 2: Buat fungsi sentral penangan error
export function handleAppError(context: string, error: unknown, customUserMessage?: string): AppErrorResponse {
  // Langkah 2.1 (Developer-Facing): Catat rincian teknis secara lengkap ke konsol
  console.error(`[${context}] Terjadi kendala teknis:`, {
    rawError: error,
    timestamp: new Date().toISOString()
  });

  // Langkah 2.2 (User-Facing): Petakan pesan aman dan ramah untuk pengguna
  let safeMessage = customUserMessage || "Maaf, terjadi kendala pada sistem. Silakan coba kembali beberapa saat lagi atau hubungi WhatsApp kami.";

  if (error instanceof Error) {
    // Deteksi kendala jaringan / koneksi terputus
    if (error.message.includes("network") || error.message.includes("offline")) {
      safeMessage = "Koneksi internet Anda terputus. Mohon periksa jaringan internet Anda dan muat ulang halaman.";
    }
  }

  // Langkah 2.3: Kembalikan objek yang aman untuk ditampilkan pada antarmuka pengguna
  return {
    userMessage: safeMessage,
    developerDetails: process.env.NODE_ENV === "development" ? error : undefined
  };
}
```

---

## 7. Keamanan & Kebijakan Data (Security & Rules)

- **Firebase Authentication:** Halaman rute `/admin/*` diproteksi di sisi klien menggunakan komponen pembungkus `ProtectedRoute` berbasis React Router dan listener state autentikasi Firebase (`onAuthStateChanged`). Pengguna yang belum login diarahkan otomatis ke `/admin/login`.
- **Firestore Security Rules:**
  - `products`: Publik dapat membaca (`read: if true`), tetapi hanya Admin terautentikasi yang dapat menulis (`write: if request.auth != null`).
  - `testimonials`: Publik dapat membaca testimoni yang berstatus aktif (`read: if resource.data.isActive == true`), sedangkan penambahan, penyuntingan, dan penghapusan dibatasi hanya untuk Admin terautentikasi (`write: if request.auth != null`).
  - `settings`: Publik dapat membaca profil usaha, hanya Admin yang dapat mengubah.
  - `inquiries`: Pengunjung publik dapat membuat entri (`create: if true`), hanya Admin yang dapat melihat riwayat (`read: if request.auth != null`).
- **Firebase Storage Security Rules:**
  - File foto produk dan foto testimoni publik dapat diakses (`read: if true`), upload dan hapus dibatasi hanya untuk Admin yang terautentikasi.

---

## 8. Strategi Deployment & Migrasi

1. **Tahap 1: Vercel (Produksi Awal - Static SPA Mode)**
   - Setup Environment Variables di Vercel:
     - `VITE_FIREBASE_API_KEY`
     - `VITE_FIREBASE_AUTH_DOMAIN`
     - `VITE_FIREBASE_PROJECT_ID`
     - `VITE_FIREBASE_STORAGE_BUCKET`
     - `VITE_FIREBASE_MESSAGING_SENDER_ID`
     - `VITE_FIREBASE_APP_ID`
   - File konfigurasi `vercel.json` untuk SPA client-side rewrite:
     ```json
     {
       "rewrites": [
         {
           "source": "/(.*)",
           "destination": "/index.html"
         }
       ]
     }
     ```
   - Build Command: `npm run build` (output directory: `dist`).
   - Continuous Deployment otomatis terhubung ke repositori Git branch `main`.

2. **Tahap 2: Migrasi ke VPS (Masa Depan)**
   - Static Web Hosting menyajikan folder `dist/` menggunakan Nginx web server.
   - Konfigurasi blok server Nginx:
     ```nginx
     location / {
       try_files $uri $uri/ /index.html;
     }
     ```
   - Alternatif: Docker container menggunakan image dasar `nginx:alpine` multi-stage build.
   - Menggunakan sertifikat SSL gratis Let's Encrypt (Certbot).
