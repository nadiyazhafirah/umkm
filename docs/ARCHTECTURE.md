# Architecture Document (Sistem & Teknis)
## Proyek: Shafina Craft — Landing Page Katalog & Dashboard Admin

---

## 1. Ikhtisar Arsitektur (Architecture Overview)

Sistem Shafina Craft dirancang dengan pendekatan **Fullstack Modern & Decoupled Backend-as-a-Service (BaaS)** yang ringan, berbiaya efisien, dan memiliki skalabilitas tinggi untuk skala UMKM. 

- **Frontend & Application Layer:** Vite + React 19 + TypeScript + Tailwind CSS v4
- **Backend & Database:** Supabase (PostgreSQL Relational Database, Supabase Storage, Supabase Authentication)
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
|         WHATSAPP ADMIN         |   |         SUPABASE ECOSYSTEM         |
|  Customer diarahkan ke chat WA |   |                                    |
|  dengan detail produk, spek,   |   |  - Supabase Auth: Login Admin      |
|  biaya/DP, dan alamat kirim    |   |  - PostgreSQL: Produk, Review...   |
|                                |   |  - Supabase Storage: Foto & Bucket |
+--------------------------------+   +------------------------------------+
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
| **Database** | Supabase (PostgreSQL Relational) | `^2.49.1` | Database relasional SQL modern dengan integritas data tinggi, constraint harga, dan query cepat. |
| **Media Storage** | Supabase Storage | `^2.49.1` | Penyimpanan aman berbasis bucket (`products`, `testimonials`) untuk upload foto rajutan/aksesoris langsung dari kamera atau galeri HP. |
| **Autentikasi** | Supabase Authentication | `^2.49.1` | Mengamankan halaman dashboard admin dengan login email & password berbasis token sesi JWT. |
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
    "@supabase/supabase-js": "^2.49.1",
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

## 4. Struktur Database Relasional (Supabase PostgreSQL Schema)

Supabase menggunakan database relasional **PostgreSQL**. Berikut adalah spesifikasi skrip SQL Data Definition Language (DDL) serta definisi antarmuka TypeScript untuk aplikasi:

### 4.1. Skrip Migrasi SQL Tabel Database (PostgreSQL DDL)

```sql
-- 1. Tabel Produk Kriya & Rajutan
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL CHECK (category IN ('souvenir', 'aksesoris', 'rajutan')),
    type VARCHAR(50) NOT NULL CHECK (type IN ('ready', 'po')),
    price DECIMAL(12, 2) NOT NULL CHECK (price >= 0),
    is_price_flexible BOOLEAN NOT NULL DEFAULT false,
    po_duration_days INT NULL,
    custom_po_duration_text VARCHAR(100) NULL,
    min_dp_percent INT DEFAULT 20,
    image_url TEXT NOT NULL,
    image_storage_path TEXT NOT NULL,
    description TEXT NOT NULL,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Tabel Testimoni & Ulasan Pembeli
CREATE TABLE public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name VARCHAR(150) NOT NULL,
    customer_city VARCHAR(100) NOT NULL DEFAULT 'Kota Padang',
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT NOT NULL,
    product_name VARCHAR(255) NULL,
    avatar_url TEXT NULL,
    avatar_storage_path TEXT NULL,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Tabel Profil & Pengaturan Usaha (Single-row Configuration)
CREATE TABLE public.business_settings (
    id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    brand_name VARCHAR(150) NOT NULL DEFAULT 'Shafina Craft',
    tagline VARCHAR(255) NOT NULL DEFAULT 'Kriya & Rajutan Handmade Khas Padang',
    description TEXT NOT NULL,
    logo_url TEXT NULL,
    whatsapp_number VARCHAR(50) NOT NULL,
    alt_whatsapp_number VARCHAR(50) NULL,
    full_address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL DEFAULT 'Kota Padang',
    google_maps_url TEXT NULL,
    google_maps_embed_url TEXT NULL,
    workshop_hours VARCHAR(150) NOT NULL DEFAULT 'Senin - Sabtu: 09.00 - 17.00 WIB',
    free_shipping_coverage VARCHAR(150) NOT NULL DEFAULT 'Sekitaran Kota Padang',
    supported_couriers TEXT[] NOT NULL DEFAULT ARRAY['JNE', 'J&T', 'SiCepat'],
    default_dp_percent INT NOT NULL DEFAULT 20,
    default_po_duration_rajutan_days INT NOT NULL DEFAULT 30,
    default_po_duration_aksesoris_days INT NOT NULL DEFAULT 14,
    default_po_duration_souvenir_days INT NOT NULL DEFAULT 14,
    bank_accounts JSONB NOT NULL DEFAULT '[]'::jsonb,
    instagram_url TEXT NULL,
    tiktok_url TEXT NULL,
    marketplace_url TEXT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Tabel Riwayat Inquiry Pemesanan (Optional Leads Logger)
CREATE TABLE public.order_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name VARCHAR(150) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    shipping_area VARCHAR(50) NOT NULL CHECK (shipping_area IN ('padang', 'luar_padang')),
    shipping_address TEXT NULL,
    items JSONB NOT NULL,
    payment_type VARCHAR(20) NOT NULL CHECK (payment_type IN ('full', 'dp')),
    total_estimated_price DECIMAL(12, 2) NOT NULL,
    calculated_dp_amount DECIMAL(12, 2) NULL,
    remaining_amount DECIMAL(12, 2) NULL,
    is_free_shipping BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

### 4.2. Definisi Tipe Data Entitas TypeScript

```typescript
// Entitas Produk (Mapping dari tabel products)
export interface Product {
  id: string;                    // UUID Supabase
  name: string;                  // Nama produk, misal: "Tas Rajut Selempang Pastel"
  slug: string;                  // URL-friendly identifier
  category: "souvenir" | "aksesoris" | "rajutan";
  type: "ready" | "po";
  price: number;
  isPriceFlexible: boolean;
  poDurationDays?: number;
  customPoDurationText?: string;
  minDpPercent?: number;         // Default 20 untuk PO, tidak berlaku untuk ready stock
  imageUrl: string;              // URL publik gambar dari Supabase Storage
  imageStoragePath: string;      // Path storage bucket untuk penghapusan gambar
  description: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;             // ISO 8601 string
  updatedAt: string;
}

// Entitas Pengaturan Usaha (Mapping dari tabel business_settings)
export interface BusinessSettings {
  id: number;
  brandName: string;
  tagline: string;
  description: string;
  logoUrl?: string;
  whatsappNumber: string;
  altWhatsappNumber?: string;
  fullAddress: string;
  city: string;
  googleMapsUrl?: string;
  googleMapsEmbedUrl?: string;
  workshopHours: string;
  freeShippingCoverage: string;
  supportedCouriers: string[];
  defaultDpPercent: number;
  defaultPoDurationRajutanDays: number;
  defaultPoDurationAksesorisDays: number;
  defaultPoDurationSouvenirDays: number;
  bankAccounts: Array<{
    bankName: string;
    accountNumber: string;
    accountHolder: string;
  }>;
  instagramUrl?: string;
  tiktokUrl?: string;
  marketplaceUrl?: string;
  updatedAt: string;
}

// Entitas Testimoni (Mapping dari tabel testimonials)
export interface Testimonial {
  id: string;                    // UUID Supabase
  customerName: string;
  customerCity?: string;
  rating: number;
  reviewText: string;
  productName?: string;
  avatarUrl?: string;
  avatarStoragePath?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

// Entitas Inquiry (Mapping dari tabel order_inquiries)
export interface OrderInquiry {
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
  paymentType: "full" | "dp";
  totalEstimatedPrice: number;
  calculatedDpAmount?: number;
  remainingAmount?: number;
  isFreeShipping: boolean;
  createdAt: string;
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
│   │   │   ├── Testimonials.tsx      # Section ulasan dinamis dari Supabase
│   │   │   ├── TestimonialCard.tsx   # Komponen kartu testimoni individual
│   │   │   ├── LocationMapSection.tsx# Tampilan peta interaktif Google Maps workshop
│   │   │   └── Footer.tsx
│   │   └── admin/                    # Komponen Khusus Dashboard Admin
│   │       ├── AdminNav.tsx
│   │       ├── ImageUploader.tsx     # Komponen upload foto ke Supabase Storage
│   │       ├── ProductTable.tsx
│   │       └── TestimonialTable.tsx  # Tabel manajemen ulasan & toggle status aktif
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts             # Inisialisasi Supabase Client (import.meta.env)
│   │   │   ├── auth.ts               # Hook / Fungsi Login & Logout Supabase Auth
│   │   │   ├── products.ts           # Query & Mutasi Tabel Products
│   │   │   ├── testimonials.ts       # Query & Mutasi Tabel Testimonials
│   │   │   ├── settings.ts           # Query & Mutasi Tabel Settings
│   │   │   └── storage.ts            # Fungsi Upload & Hapus Foto (Bucket Storage)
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
3. File diunggah ke Supabase Storage pada bucket `products` dengan path unik `{timestamp}_{fileName}` via `supabase.storage.from('products').upload(...)`.
4. Supabase Storage mengembalikan URL publik (`getPublicUrl(...)`) yang disimpan ke tabel `products` di kolom `image_url` dan path di `image_storage_path`.
5. Saat produk dihapus, file gambar terkait di Supabase Storage ikut dihapus secara otomatis menggunakan `supabase.storage.from('products').remove([path])`.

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

- **Supabase Authentication:** Halaman rute `/admin/*` diproteksi di sisi klien menggunakan komponen pembungkus `ProtectedRoute` berbasis React Router dan listener state sesi Supabase Auth (`supabase.auth.onAuthStateChange`). Pengguna yang belum terautentikasi diarahkan otomatis ke `/admin/login`.
- **PostgreSQL Row Level Security (RLS):**
  - Seluruh tabel database dilindungi oleh kebijakan RLS di level PostgreSQL engine:
    - `products`: Pengunjung publik hanya dapat membaca produk yang berstatus aktif (`FOR SELECT USING (is_active = true)`), sedangkan Admin terautentikasi (`auth.role() = 'authenticated'`) memiliki hak akses penuh (CRUD).
    - `testimonials`: Publik hanya dapat membaca ulasan aktif (`is_active = true`), Admin terautentikasi memiliki hak akses penuh untuk kurasi dan moderasi ulasan.
    - `business_settings`: Publik dapat membaca profil usaha toko (`SELECT`), Admin terautentikasi memiliki hak memperbarui profil (`ALL`).
    - `order_inquiries`: Pengunjung publik dapat mengirim data form pesanan (`INSERT`), hanya Admin terautentikasi yang dapat melihat log riwayat (`SELECT`).
- **Supabase Storage Security Policies:**
  - Bucket `products` dan `testimonials` disetel sebagai bucket publik untuk hak baca gambar melalui URL CDN publik.
  - Aksi unggah (*Upload*), ganti (*Update*), dan hapus (*Delete*) berkas gambar dibatasi hanya untuk Admin yang terautentikasi (`auth.role() = 'authenticated'`).

---

## 8. Strategi Deployment & Migrasi

1. **Tahap 1: Vercel (Produksi Awal - Static SPA Mode)**
   - Setup Environment Variables di Vercel Dashboard:
     - `VITE_SUPABASE_URL` (URL project Supabase, misal: `https://[project-ref].supabase.co`)
     - `VITE_SUPABASE_ANON_KEY` (Kunci API publik anonim Supabase)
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
