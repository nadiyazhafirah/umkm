# Architecture Document (Sistem & Teknis)
## Proyek: Shafina Craft — Landing Page Katalog & Dashboard Admin

---

## 1. Ikhtisar Arsitektur (Architecture Overview)

Sistem Shafina Craft dirancang dengan pendekatan **Fullstack Modern & Decoupled Backend-as-a-Service (BaaS)** yang ringan, berbiaya efisien, dan memiliki skalabilitas tinggi untuk skala UMKM. 

- **Frontend & Application Layer:** Vite + React 19 + JavaScript (ESNext/JSX) + Tailwind CSS v4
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
|  | - /: Beranda & Showcase   |        | - ProtectedRoute AuthGuard   |  |
|  | - /katalog: Direct Catalog|        | - CRUD Produk & Harga        |  |
|  | - /galeri: Portfolio Grid |        | - CRUD Kategori Dinamis      |  |
|  | - Form Spek & Biaya/DP   |        | - CRUD Testimoni Pelanggan   |  |
|  | - Edukasi Ongkir Padang   |        | - CRUD Tanya Jawab / FAQ     |  |
|  | - Testimoni Dinamis       |        | - Upload Foto (HP Gallery)   |  |
|  | - Peta Workshop (G-Maps)  |        | - Pengaturan Profil Bisnis   |  |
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
| **Bahasa Pemrograman** | JavaScript (ESNext / JSX) | Modern ECMAScript | Bahasa standar web yang fleksibel, cepat, ramah pemula, bebas kendala kompilasi tipe data statis, dan didukung penuh oleh ekosistem React 19 & Vite. |
| **Styling Engine** | Tailwind CSS | `^4.0.9` | CSS-first modern engine v4 terbaru menggunakan plugin native `@tailwindcss/vite` tanpa file postcss.config.js. Mendukung sistem tipografi ganda Soft Artisanal: **`Fraunces`** (Headings & Display) dan **`Plus Jakarta Sans`** (Body & Controls) serta sistem gerak lembut artisanal (`--ease-soft-out`, `--animate-float-pulse`). |
| **Pustaka Animasi UI** | Motion (`motion/react`) | `^14.14.0` | Pustaka animasi deklaratif modern untuk React 19 (spring physics, AnimatePresence exit animations, modal popups, slide-over drawer, accordion height folding, micro-interactions, dan responsive transitions). |
| **Optimasi Gambar** | react-lazy-load-image-component | `^1.6.2` | Lazy loading foto katalog interaktif dengan efek transisi blur-up dan intersection observer. |
| **Ikonografi UI Sistem** | Lucide React | `^0.475.0` | Khusus ikon antarmuka umum (pencarian, navigasi, filter keranjang, upload, delete, edit, status). |
| **Ikonografi Brand & App** | React Icons | `^5.5.0` | Khusus ikon logo resmi aplikasi, pihak ketiga, dan media sosial (WhatsApp `FaWhatsapp`, Instagram `FaInstagram`, TikTok `FaTiktok`, Google `FaGoogle`). |
| **Database** | Supabase (PostgreSQL Relational) | `^2.49.1` | Database relasional SQL modern dengan integritas data tinggi, constraint harga, dan query cepat. |
| **Media Storage** | Supabase Storage | `^2.49.1` | Penyimpanan aman berbasis bucket (`products`, `testimonials`, `custom-references`) untuk upload foto produk admin dan foto referensi kustom pembeli. |
| **Autentikasi** | Supabase Authentication | `^2.49.1` | Mengamankan halaman dashboard admin dengan login ganda: Email/Password dan Google OAuth 2.0 Single Sign-On berbasis token sesi JWT. |
| **Utility Classes** | clsx & tailwind-merge | `^2.1.1` & `^3.0.1` | Penggabungan class Tailwind dinamis yang aman dan bebas konflik (`cn()` utility helper). |
| **Deployment Awal** | Vercel (Static SPA) | Production | Hosting web statis global CDN dengan URL rewrite otomatis ke index.html melalui `vercel.json`. |
| **Deployment Lanjutan** | Linux VPS (Ubuntu/Debian) | Nginx / Docker | Opsi self-hosted mandiri menyajikan folder `dist/` melalui Nginx web server static. |

---

### 3.1. Spesifikasi Dependensi `package.json`

```json
{
  "name": "umkm-shafina-craft",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.119.2",
    "@tailwindcss/vite": "^4.3.5",
    "clsx": "^2.1.1",
    "lucide-react": "^1.76.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-icons": "^5.7.0",
    "react-lazy-load-image-component": "^1.6.3",
    "react-router-dom": "^7.18.6",
    "tailwind-merge": "^3.7.1",
    "tailwindcss": "^4.3.5"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.1.2",
    "eslint": "^10.14.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.7",
    "globals": "^17.13.0",
    "vite": "^8.3.6"
  }
}
```

#### Konfigurasi `vite.config.js`
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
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
     - Google Sign-In Button: `<FaGoogle className="w-4 h-4" />`
     - Layanan Ekspedisi: `<FaTruckFast />`

```jsx
// Contoh implementasi di src/components/landing/HeroSection.jsx atau OrderModal.jsx
import { ArrowRight, Sparkles, Clock, Check } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa6";

export function WhatsappOrderButton({ onClick }) {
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

### 3.3. Arsitektur Animasi Deklaratif (Motion & AnimatePresence)

Untuk menghadirkan mikro-interaksi artisanal yang lembut, stabil 60 FPS, dan ramah pengguna, aplikasi mengadopsi pustaka **`motion` (`^14.14.x` via `motion/react`)**:
- **Integrasi React 19:** Menggunakan modul resmi modern `import { motion, AnimatePresence } from "motion/react"`.
- **Fisika Pegas Halus (Spring Physics):** Transisi modal popup dan slide-over drawer menggunakan konfigurasi `{ type: "spring", damping: 25, stiffness: 300 }` yang alami, stabil, dan tidak menyentak.
- **Transisi Keluar Terkoordinasi (`AnimatePresence`):** Mengelola siklus unmount elemen kondisional (backdrop modal, drawer keranjang, item keranjang belanja yang dihapus, collapsible FAQ accordion, dan banner alert error/sukses).
- **Aksesibilitas Bawaan:** Menghormati pengaturan reduksi gerak pengguna (*prefers-reduced-motion*) secara otomatis.

---

## 4. Struktur Database Relasional (Supabase PostgreSQL Schema)

Supabase menggunakan database relasional **PostgreSQL**. Berikut adalah spesifikasi skrip SQL Data Definition Language (DDL) serta definisi struktur skema data JavaScript untuk aplikasi:

### 4.1. Skrip Migrasi SQL Tabel Database (PostgreSQL DDL)

```sql
-- 0. Tabel Kategori Produk Kriya Dinamis
CREATE TABLE public.categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NULL,
    default_po_days INT NOT NULL DEFAULT 14,
    default_po_text VARCHAR(100) NOT NULL DEFAULT '14 Hari',
    cover_image_url TEXT NULL,
    display_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 0.1. Tabel Subkategori Produk Kriya Dinamis (Multi-Induk & Durasi PO Bawaan)
CREATE TABLE public.subcategories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_ids TEXT[] NOT NULL DEFAULT '{}',
    po_duration_days INT NOT NULL DEFAULT 14,
    po_duration_text VARCHAR(100) NULL,
    display_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 1. Tabel Produk Kriya & Rajutan
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    subcategory VARCHAR(50) NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('ready', 'po')),
    price DECIMAL(12, 2) NOT NULL CHECK (price >= 0),
    is_price_flexible BOOLEAN NOT NULL DEFAULT false,
    hide_price BOOLEAN NOT NULL DEFAULT false,
    po_duration_days INT NULL,
    custom_po_duration_text VARCHAR(100) NULL,
    min_dp_percent INT DEFAULT 20,
    image_url TEXT NOT NULL,
    image_storage_path TEXT NOT NULL,
    description TEXT NOT NULL,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    -- Penanda portofolio galeri: hanya karya pesanan nyata yang tampil sebagai "Galeri Pesanan" di /galeri
    is_portfolio BOOLEAN NOT NULL DEFAULT false,
    portfolio_caption VARCHAR(120) NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
-- Catatan: is_portfolio & portfolio_caption adalah penanda LAMA. Galeri kini memakai tabel gallery_items (di bawah);
-- penanda lama hanya dibaca oleh tombol "Pindahkan" di Admin > Galeri.

-- 1.b. Tabel Galeri Pesanan Custom (terpisah dari katalog, tidak dijual)
-- Database yang sudah berjalan: jalankan supabase/gallery-items.sql
CREATE TABLE public.gallery_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_url TEXT NOT NULL,                 -- foto di bucket products, folder gallery/
    title VARCHAR(120) NOT NULL,             -- misal "Souvenir pernikahan Rina & Andi"
    caption TEXT NULL,                       -- misal "150 pcs gantungan kunci, Mei 2026"
    category_id VARCHAR(50) NULL REFERENCES public.categories(id) ON DELETE SET NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true, -- RLS publik: hanya is_active = true
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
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
    navbar_subtitle VARCHAR(255) DEFAULT 'Kriya & Rajutan Padang',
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
    catalog_mode VARCHAR(20) NOT NULL DEFAULT 'hybrid',
    supported_couriers TEXT[] NOT NULL DEFAULT ARRAY['JNE', 'J&T', 'SiCepat'],
    default_dp_percent INT NOT NULL DEFAULT 20,
    default_po_duration_rajutan_days INT NOT NULL DEFAULT 30,
    default_po_duration_aksesoris_days INT NOT NULL DEFAULT 14,
    default_po_duration_souvenir_days INT NOT NULL DEFAULT 14,
    bank_accounts JSONB NOT NULL DEFAULT '[]'::jsonb,
    instagram_url TEXT NULL,
    tiktok_url TEXT NULL,
    facebook_url TEXT NULL,
    marketplace_url TEXT NULL,
    is_announcement_active BOOLEAN NOT NULL DEFAULT true,
    announcement_text VARCHAR(255) NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Tabel Tanya Jawab (Frequently Asked Questions / FAQs)
CREATE TABLE public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question VARCHAR(255) NOT NULL,
    answer TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

### 4.2. Struktur Skema Objek Data JavaScript & JSDoc (Data Models)

```javascript
/**
 * Struktur Entitas Produk (Mapping dari tabel products)
 * @typedef {Object} Product
 * @property {string} id - UUID Supabase
 * @property {string} name - Nama produk, misal: "Tas Rajut Selempang Pastel"
 * @property {string} slug - URL-friendly identifier
 * @property {"souvenir" | "aksesoris" | "rajutan"} category - Kategori produk
 * @property {"ready" | "po"} type - Status ketersediaan produk
 * @property {number} price - Harga produk
 * @property {boolean} isPriceFlexible - Apakah harga berstatus "Mulai dari..."
 * @property {boolean} hidePrice - Sembunyikan harga publik (mode konsultasi pengrajin)
 * @property {number} [poDurationDays] - Durasi hari PO (khusus produk PO)
 * @property {string} [customPoDurationText] - Teks kustom durasi PO
 * @property {number} [minDpPercent=20] - Minimal DP (khusus produk PO)
 * @property {string} imageUrl - URL publik foto dari Supabase Storage
 * @property {string} imageStoragePath - Path file foto di bucket Supabase Storage
 * @property {string} description - Deskripsi produk
 * @property {boolean} isFeatured - Tampil di highlight utama
 * @property {boolean} isActive - Status aktif di katalog
 * @property {string} createdAt - Waktu pembuatan (ISO string)
 * @property {string} updatedAt - Waktu pembaruan terakhir
 */

/**
 * Struktur Entitas Pengaturan Usaha (Mapping dari tabel business_settings)
 * @typedef {Object} BusinessSettings
 * @property {number} id - Selalu bernilai 1 (single-row configuration)
 * @property {string} brandName - Nama brand toko ("Shafina Craft")
 * @property {string} navbar_subtitle - Subtitle slogan navbar usaha
 * @property {string} description - Profil toko
 * @property {string} [logoUrl] - URL logo toko dari Supabase Storage
 * @property {string} whatsappNumber - Nomor WhatsApp resmi
 * @property {string} [altWhatsappNumber] - Nomor WhatsApp cadangan
 * @property {string} fullAddress - Alamat workshop Padang
 * @property {string} city - Kota ("Kota Padang")
 * @property {string} [googleMapsUrl] - Tautan navigasi Google Maps
 * @property {string} [googleMapsEmbedUrl] - URL iframe embed peta Google Maps
 * @property {string} workshopHours - Jam operasional workshop
 * @property {string} freeShippingCoverage - Cakupan wilayah gratis ongkir
 * @property {"hybrid" | "ecommerce" | "gallery"} catalogMode - Mode tampilan katalog etalase (Model Bisnis)
 * @property {string[]} supportedCouriers - Daftar ekspedisi pengiriman
 * @property {number} defaultDpPercent - Default persentase DP PO (20%)
 * @property {number} defaultPoDurationRajutanDays - Default PO Rajutan (30 hari)
 * @property {number} defaultPoDurationAksesorisDays - Default PO Aksesoris (14 hari)
 * @property {number} defaultPoDurationSouvenirDays - Default PO Souvenir (14 hari)
 * @property {Array<{bankName: string, accountNumber: string, accountHolder: string}>} bankAccounts - Rekening bank resmi
 * @property {string} [instagramUrl] - Link Instagram
 * @property {string} [tiktokUrl] - Link TikTok
 * @property {string} [marketplaceUrl] - Link Shopee/Tokopedia
 * @property {string} updatedAt - Waktu pembaruan
 */

/**
 * Struktur Entitas Testimoni (Mapping dari tabel testimonials)
 * @typedef {Object} Testimonial
 * @property {string} id - UUID Supabase
 * @property {string} customerName - Nama pembeli
 * @property {string} [customerCity="Kota Padang"] - Kota pembeli
 * @property {number} rating - Skor kepuasan (1 - 5)
 * @property {string} reviewText - Teks ulasan
 * @property {string} [productName] - Produk yang diulas
 * @property {string} [avatarUrl] - URL foto testimoni
 * @property {string} [avatarStoragePath] - Path file foto di bucket Supabase Storage
 * @property {boolean} isFeatured - Tampil di highlight depan
 * @property {boolean} isActive - Status aktif ulasan
 * @property {string} createdAt - Tanggal ulasan dibuat
 */

/**
 * Struktur Entitas Tanya Jawab / FAQ (Mapping dari tabel faqs)
 * @typedef {Object} FaqItem
 * @property {string} id - UUID Supabase
 * @property {string} question - Teks pertanyaan seputar kriya / toko
 * @property {string} answer - Jawaban edukatif lengkap
 * @property {number} displayOrder - Urutan prioritas tampil di accordion
 * @property {boolean} isActive - Status tampil di landing page publik
 * @property {string} createdAt - Tanggal dibuat
 * @property {string} updatedAt - Tanggal pembaruan terakhir
 */

/**
 * Struktur Entitas Item Keranjang Belanja (State CartContext & LocalStorage)
 * @typedef {Object} CartItem
 * @property {string} id - ID unik item keranjang (kombinasi productId + opsi kustom)
 * @property {string} productId - ID produk asli dari Supabase
 * @property {string} name - Nama produk kriya
 * @property {"souvenir" | "aksesoris" | "rajutan"} category - Kategori produk
 * @property {"ready" | "po"} type - Status ketersediaan (Ready atau PO)
 * @property {number} price - Harga satuan produk
 * @property {number} quantity - Jumlah yang dipesan (minimal 1)
 * @property {string} imageUrl - URL gambar foto WebP
 * @property {string} [customColor] - Pilihan warna kustom benang (khusus varian PO)
 * @property {string} [customInitial] - Inisial nama bordir (khusus varian PO)
 * @property {string} [customNotes] - Catatan modifikasi ukuran/tali/furing (khusus varian PO)
 * @property {number} [poDurationDays] - Durasi hari pengerjaan PO
 */
```

---

## 5. Struktur Direktori Proyek (Vite + React SPA JavaScript)

```
UMKM/
├── docs/
│   ├── PRD.md
│   ├── ARCHTECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── WIREFRAMES.md
│   ├── INSTALLATION_GUIDE.md
│   └── IMPLEMENTATION_STEPS.md
├── AGENTS.md
├── index.html                        # Entry point HTML aplikasi web Vite
├── public/
│   ├── favicon.svg
│   └── placeholders/
├── src/
│   ├── main.jsx                      # Bootstrap React & Root element mounting
│   ├── index.css                     # Directive @import "tailwindcss"; & token @theme
│   ├── context/
│   │   ├── CartContext.jsx           # State Keranjang Belanja Multi-Item & LocalStorage
│   │   ├── AdminToastContext.jsx     # Provider toast admin (1 pesan, 6 detik, tombol "Urungkan" opsional)
│   │   └── useAdminToast.js          # Hook showToast({ message, tone, actionLabel, onAction }) dengan fallback aman
│   ├── routes/
│   │   ├── AppRoutes.jsx             # Konfigurasi rute React Router v7
│   │   └── ProtectedRoute.jsx        # Auth Guard pembungkus rute khusus admin
│   ├── layouts/
│   │   ├── PublicLayout.jsx          # Layout navbar & footer publik (Tanpa tombol admin publik; akses admin via rute /admin)
│   │   └── AdminLayout.jsx           # Layout sidebar & header admin
│   ├── pages/
│   │   ├── public/
│   │   │   ├── HomePage.jsx          # Beranda Utama (Hero Slider, Showcase Kategori, Galeri Preview, Studio Highlights)
│   │   │   ├── CatalogPage.jsx       # Katalog Belanja Langsung (Direct Product Grid, Filter Pills Horizontal, Result Count Bar, 4-Way Sorting & Cross-Link)
│   │   │   ├── GalleryPage.jsx       # Galeri Pesanan dari gallery_items (cadangan: foto katalog "Galeri Karya"), Masonry Grid, Lightbox & WhatsApp Order
│   │   │   ├── TermsPage.jsx         # Halaman Ketentuan Bertingkat Bersih (3 Kartu Inti PO/DP/Ongkir, Accordion FAQ Single-Expand & Banner Aksi Ganda)
│   │   │   └── AboutPage.jsx         # Halaman Tentang Kami, Kisah Pengrajin, Workshop & Ulasan
│   │   └── admin/
│   │       ├── AdminLoginPage.jsx    # Halaman Login Admin (Email & Google OAuth)
│   │       ├── AdminProductsPage.jsx # Manajemen Produk (Tabel & Filter)
│   │       ├── AdminCategoriesPage.jsx # Manajemen Kategori Kriya (CRUD Slug, PO & Cover Sampul)
│   │       ├── AdminTestimonialsPage.jsx # Manajemen CRUD Testimoni & Review
│   │       ├── AdminFaqsPage.jsx     # Manajemen Tanya Jawab / FAQ Publik
│   │       ├── AdminGalleryPage.jsx  # Galeri Pesanan custom (gallery_items): urutan, tampil/sembunyi, pindahkan data portofolio lama
│   │       └── AdminSettingsPage.jsx # Pengaturan Profil Bisnis, Kontak & Rekening
│   ├── components/
│   │   ├── common/
│   │   │   └── ScrollToTop.jsx       # Otomatis reset scroll window ke (0,0) saat pindah rute
│   │   ├── ui/                       # Komponen dasar (Button, Input, Badge, Dialog)
│   │   ├── landing/                  # Komponen Landing Page Publik (Header bersih tanpa badge dekoratif redundan)
│   │   │   ├── Navbar.jsx            # Header Sticky (Desktop/Tablet, Cart Badge & Burger Mobile)
│   │   │   ├── MobileDrawer.jsx      # Slide-over navigation drawer untuk navigasi cepat mobile
│   │   │   ├── CartDrawer.jsx        # Slide-over shopping cart drawer multi-item
│   │   │   ├── HeroSection.jsx       # Hero Section dengan auto photo slider cross-fade & headline Fraunces
│   │   │   ├── FeaturedProductsSection.jsx # Bab 2 Beranda: Seksi produk unggulan terfavorit berharga nyata
│   │   │   ├── Testimonials.jsx      # Bab 3 Beranda: Carousel slider ulasan (Auto-play 4s, swipe, tombol tulis ulasan)
│   │   │   ├── CustomerReviewModal.jsx# Modal formulir ulasan mandiri customer (Rating, dropdown produk/ketik manual, foto WebP)
│   │   │   ├── HowToOrderSection.jsx # Bab 4 Beranda: Tab ARIA 2-mode (Ready Stock vs Custom PO), durasi PO dinamis dari subkategori
│   │   │   ├── EventOrderSection.jsx # Bab 5 Beranda: Souvenir Acara & Pesanan Banyak (form jumlah, tanggal acara, anggaran -> WhatsApp)
│   │   │   ├── HomeFaqSection.jsx    # Bab 6 Beranda: Top 3 FAQ dinamis dari tabel `faqs` (tanpa fallback hardcoded) & tautan /ketentuan
│   │   │   ├── HomeStudioSection.jsx # Bab 7 Beranda: Workshop Padang, hanya data terisi dari Pengaturan Usaha & CTA jadwal kunjungan WA
│   │   │   ├── StitchDivider.jsx     # Motif SVG baris tusukan rajut sebagai pembatas penutup Hero
│   │   │   ├── CraftsmanshipStorySection.jsx # Seksi cerita 3 pilar nilai kriya buatan tangan (diabadikan di /tentang)
│   │   │   ├── CategoryShowcaseSection.jsx # Komponen kartu kategori (etalase kategori aktif di /katalog)
│   │   │   ├── GalleryPreviewSection.jsx   # Komponen pratinjau foto (arsip foto lengkap di /galeri)
│   │   │   ├── CatalogSection.jsx    # Katalog & filter produk dengan Search Bar instan
│   │   │   ├── ProductCard.jsx       # Kartu produk hybrid (harga pasti vs konsultasi WA) & aksi ganda
│   │   │   ├── OrderModal.jsx        # Form Order Hybrid (Tab Ready Stock Lunas vs Kustomisasi PO)
│   │   │   ├── CustomRequestModal.jsx# Modal Konsultasi Custom Bebas (Upload Foto Referensi Pembeli)
│   │   │   ├── TermsSection.jsx      # Info Free Ongkir Padang & DP Transparan
│   │   │   ├── FaqSection.jsx        # Accordion tanya jawab populer kriya dinamis
│   │   │   ├── Testimonials.jsx      # Carousel slider ulasan (Auto-play 4s, swipe, pause on hover)
│   │   │   ├── TestimonialCard.jsx   # Kartu ulasan individual responsive snap
│   │   │   ├── LocationMapSection.jsx# Peta interaktif Google Maps workshop Padang (Alamat, jam buka, 3 aksi cepat terpadu)
│   │   │   └── Footer.jsx
│   │   └── admin/                    # Komponen Khusus Dashboard Admin
│   │       ├── AdminLayout.jsx       # Layout admin: sidebar desktop, strip tab tablet, ponsel 4 tab (Produk, Galeri, Ulasan+badge, Lainnya)
│   │       ├── AdminMoreSheet.jsx    # Lembar bawah "Lainnya" di ponsel: Kategori, FAQ, Pengaturan, Lihat Etalase, Keluar
│   │       ├── AdminDialog.jsx       # Dialog dasar admin: bottom sheet di HP, tombol simpan menempel, konfirmasi "Buang perubahan?"
│   │       ├── ConfirmDialog.jsx     # Dialog konfirmasi hapus yang menyebut nama item & menampilkan error di dalam dialog
│   │       ├── ReorderButtons.jsx    # Tombol naik/turun 44px untuk mengatur urutan (pengganti input nomor urut)
│   │       ├── ProductPhotoPicker.jsx# Dialog pilih foto dari katalog (cari nama, grid foto) untuk slide Beranda
│   │       ├── CategoryModal.jsx     # Modal Kategori (slug otomatis & tersembunyi di "Pengaturan lanjutan")
│   │       ├── SubcategoryModal.jsx  # Modal "Jenis Produk" multi-induk + info "berlaku untuk N produk"
│   │       ├── ProductModal.jsx      # Modal Produk (status Ready/PO berupa kartu pilihan, durasi PO terbaca otomatis)
│   │       ├── TestimonialModal.jsx  # Modal Ulasan (kota opsional, rating bintang 44px, teks asli pembeli tetap terlihat)
│   │       ├── GalleryItemModal.jsx  # Modal foto galeri: unggah / pilih dari katalog (disalin), judul, keterangan, kategori
│   │       ├── FaqModal.jsx          # Modal FAQ (tanpa input nomor urut; FAQ baru otomatis di urutan terakhir)
│   │       └── ImageUploader.jsx     # Upload foto ke Storage; file lama dihapus formulir induk via useImageCleanup setelah simpan
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.js             # Inisialisasi Supabase Client (import.meta.env)
│   │   │   ├── auth.js               # Layanan Login (Password & Google OAuth), Logout, & Whitelist
│   │   │   ├── categories.js         # Query & Mutasi Tabel Categories
│   │   │   ├── subcategories.js      # Query & Mutasi Tabel Subcategories (Multi-Parent)
│   │   │   ├── products.js           # Query & Mutasi Tabel Products
│   │   │   ├── testimonials.js       # Query & Mutasi Tabel Testimonials
│   │   │   ├── faqs.js               # Query & Mutasi Tabel FAQs
│   │   │   ├── gallery.js            # Query & Mutasi Tabel gallery_items (getGalleryItems, add/update/deleteGalleryItem)
│   │   │   ├── settings.js           # Pengaturan Usaha: server satu-satunya sumber (tanpa localStorage); simpan gagal = pesan jujur
│   │   │   └── storage.js            # Upload, hapus per path, parseStoragePublicUrl, deleteImageByPublicUrl & copyImageToFolder (salin foto katalog ke hero-slides/)
│   │   ├── hooks/
│   │   │   ├── useDialogA11y.js      # Aksesibilitas modal/drawer: Escape, fokus terkunci & dikembalikan, kunci scroll
│   │   │   └── useImageCleanup.js    # Hapus foto lama/unggahan tak terpakai dari Storage setelah simpan; unggahan batal ikut dihapus
│   │   └── utils/
│   │       ├── cn.js                 # Helper clsx + tailwind-merge
│   │       ├── currency.js           # Format Rupiah (IDR)
│   │       ├── dbErrorMessage.js     # toFriendlyDbError(): ubah kode error Postgres/Supabase (23505, 23503, 42501) jadi pesan ramah
│   │       ├── slug.js               # toSlug() & toUniqueSlug(): slug kategori/jenis produk dibuat otomatis dari nama
│   │       ├── errorHandler.js       # Helper penanganan error aman pengguna & log teknis dev
│   │       ├── imageCompressor.js    # Utilitas kompresi & konversi otomatis foto ke WebP via HTML5 Canvas
│   │       ├── productMeta.js        # Resolusi durasi PO (subkategori -> produk -> kategori -> global) & nama kategori asli
│   │       └── whatsapp.js           # Generator Text & URL WhatsApp Terstruktur (tanpa nomor cadangan: URL kosong bila nomor toko belum ada)
│   └── constants/
│       ├── categories.js             # Daftar kategori produk & opsi durasi default
│       └── bankAccounts.js           # Daftar bank pendukung transfer
├── vite.config.js
├── api/
│   └── keep-alive.js                 # Fungsi serverless Vercel: ping harian agar database Supabase tidak dijeda
├── vercel.json                       # Konfigurasi SPA rewrite ke index.html & jadwal Vercel Cron keep-alive
├── package.json
└── README.md
```

---

## 6. Integrasi Eksternal & Alur Logika

### 6.1. Alur Upload Foto & Konversi Otomatis ke WebP (Client-Side Compression)
Untuk memastikan landing page memuat foto katalog secepat kilat serta menghemat kuota penyimpanan Supabase Storage (1 GB gratis), seluruh foto produk, testimoni, dan referensi custom diproses secara otomatis di peramban sebelum dikirim ke cloud:
1. **Pemilihan Foto:** Pengguna (Admin atau Pembeli) memilih foto apa saja langsung dari galeri HP atau komputer dalam format umum (`.jpg`, `.jpeg`, `.png`, `.heic`).
2. **Kompresi & Konversi Otomatis ke WebP:**
   - Modul utilitas `src/lib/utils/imageCompressor.js` membaca foto melalui objek virtual `Image()` dan elemen HTML5 `<canvas>`.
   - Jika dimensi melebihi batas resolusi maksimal (lebar atau tinggi > 1200 piksel), gambar di-*resize* secara proporsional dengan algoritma *high-quality smoothing*.
   - Gambar di-*encode* langsung ke format WebP dengan kualitas 85% (`canvas.toBlob(blob, 'image/webp', 0.85)`).
   - Ekstensi berkas diubah otomatis menjadi `.webp` dengan nama berkas bersih `{sanitized-name}-{timestamp}.webp`.
   - Ukuran foto berkurang drastis dari rata-rata **3 MB - 8 MB** menjadi hanya **70 KB - 150 KB (hemat ~95%)** tanpa penurunan kualitas mata telanjang.
   - *Fallback:* Jika peramban lawas tidak mendukung konversi WebP di canvas, sistem secara otomatis beralih ke kompresi JPEG (`image/jpeg`, 0.85).
3. **Pengunggahan ke Supabase Storage:** Berkas WebP ringan tersebut dikirim ke bucket terkait (`products`, `testimonials`, atau `custom-references`) melalui fungsi `uploadProductImage()` pada `src/lib/supabase/storage.js`.
4. **Penyimpanan URL Publik:** Supabase Storage mengembalikan URL publik CDN (`getPublicUrl(...)`) yang disimpan ke tabel database (kolom `image_url` dan `image_storage_path`).
5. **Pembersihan Otomatis:** Saat produk atau testimoni dihapus dari portal admin, berkas gambar terkait di Supabase Storage dihapus otomatis menggunakan `supabase.storage.from(bucket).remove([path])` untuk mencegah penumpukan berkas sampah.

### 6.2. Logika Generator Pesanan WhatsApp (Hybrid Checkout 3-Mode)
Sistem pemesanan Shafina Craft mengakomodasi 3 mode transaksi:
1. **Mode 1 - Ready Stock Direct:** Produk fisik standar katalog tanpa ubahan.
   - Skema Pembayaran: **Lunas 100% (TIDAK ADA DP)**.
   - Pengiriman: Langsung dikemas dan dikirim setelah verifikasi transfer.
2. **Mode 2 - Custom Modifikasi Katalog:** Memilih produk katalog tetapi meminta variasi warna benang, tambahan inisial nama, atau produk berstatus PO katalog.
   - Status: **Pre-Order (PO)** dengan estimasi waktu fleksibel 3-tingkat (Tingkat 1: per-produk `po_duration_days`, Tingkat 2: per-kategori `default_po_days`: Rajutan ~30 hari, Aksesoris ~14 hari, Tingkat 3: pengaturan global).
   - Skema Pembayaran: **Wajib DP Minimal 20%** dari total estimasi, sisa 80% dilunasi saat pesanan selesai dibuat sebelum dikirim.
3. **Mode 3 - Custom Bebas Desain Sendiri:** Membawa foto referensi sendiri dari luar.
   - Foto referensi dipilih dari galeri perangkat pembeli dan diunggah ke Supabase Storage bucket `custom-references`.
   - Menghasilkan tautan publik aman yang otomatis disisipkan di dalam template teks WhatsApp (sehingga WhatsApp menampilkan *rich card preview*).
   - Biaya & kepastian durasi dihitung transparan oleh pengrajin melalui diskusi lanjutan di WhatsApp.

Format pesan WhatsApp yang dihasilkan secara otomatis:

**A. Format Pesan WhatsApp untuk Ready Stock (Lunas 100%):**
```text
Halo Admin Shafina Craft, saya ingin memesan produk READY STOCK:
------------------------------------------
Produk: [Nama Produk]
Kategori: [Souvenir / Aksesoris / Rajutan]
Status: Ready Stock (Siap Kirim)
Jumlah: [Jumlah] pcs
Kondisi: Standar Katalog
------------------------------------------
Wilayah Kirim: [Kota Padang (Diantar Gratis) / Ambil ke Workshop Padang / Luar Padang (Ekspedisi)]
Total Pembayaran: Rp [Total] (Lunas 100% - Tanpa DP)
------------------------------------------
Transfer Pembayaran ke Rekening Resmi Toko:
[Nama Bank] - [Nomor Rekening] a.n [Nama Pemilik]
------------------------------------------
Mohon konfirmasi ketersediaan stok fisik untuk pengiriman segera. Terima kasih!
```

**B. Format Pesan WhatsApp untuk Pre-Order (Kustom Modifikasi Katalog):**
```text
Halo Admin Shafina Craft, saya ingin memesan PRE-ORDER (KUSTOM DARI KATALOG):
------------------------------------------
Produk Acuan: [Nama Produk Katalog]
Kategori: [Souvenir / Aksesoris / Rajutan]
Estimasi Durasi: [Estimasi Hari Produk / Kategori, misal: ~7 Hari / ~14 Hari / ~30 Hari]
Jumlah: [Jumlah] pcs
------------------------------------------
RINCIAN KUSTOMISASI:
- Pilihan Warna: [Warna yang dipilih / kustom]
- Inisial Nama: [Inisial / Tanpa Inisial]
- Catatan Tambahan: [Detail perubahan ukuran/tali/furing]
------------------------------------------
Wilayah Kirim: [Kota Padang (Diantar Gratis) / Ambil ke Workshop Padang / Luar Padang (Ekspedisi)]
Estimasi Total: Rp [Total]
Minimal DP (20%): Rp [DP] (Tanda Jadi Pengerjaan)
Pelunasan Sebelum Kirim (80%): Rp [Sisa]
------------------------------------------
Transfer DP ke Rekening Resmi Toko:
[Nama Bank] - [Nomor Rekening] a.n [Nama Pemilik]
------------------------------------------
Mohon konfirmasi antrean PO dan nomor rekening pengerjaan. Terima kasih!
```

**C. Format Pesan WhatsApp untuk Konsultasi Custom Bebas (Desain Sendiri):**
```text
Halo Admin Shafina Craft, saya ingin KONSULTASI CUSTOM MODEL SENDIRI:
------------------------------------------
Kategori: [Rajutan / Aksesoris / Souvenir]
Estimasi Jumlah: [Jumlah] pcs
Estimasi Standar: [~30 Hari / ~14 Hari] (Menyesuaikan antrean)
------------------------------------------
DESKRIPSI MODEL PESANAN:
[Deskripsi ukuran, warna, fungsi, dan spesifikasi yang diinginkan]

FOTO REFERENSI MODEL:
[URL Publik Foto dari Supabase Storage / Tautan Foto]
*(Foto referensi juga saya lampirkan langsung di chat ini)*
------------------------------------------
Wilayah Kirim: [Kota Padang (Diantar Gratis) / Ambil ke Workshop Padang / Luar Padang (Ekspedisi)]
------------------------------------------
Mohon informasi estimasi biaya pembuatan dan ketersediaan bahan benangnya ya kak. Terima kasih!
```

**D. Format Pesan WhatsApp untuk Keranjang Belanja Multi-Item:**
```text
Halo Admin Shafina Craft, saya ingin memesan beberapa produk di keranjang belanja saya:
------------------------------------------
DAFTAR PESANAN SAYA:
1. [Nama Produk 1]
   - Tipe: [Pre-Order / Ready Stock]
   - Kustomisasi: [Warna / Inisial / Standar]
   - Jumlah: [Qty] pcs x Rp [Harga] = Rp [Subtotal]

2. [Nama Produk 2]
   - Tipe: [Pre-Order / Ready Stock]
   - Jumlah: [Qty] pcs x Rp [Harga] = Rp [Subtotal]
------------------------------------------
WILAYAH PENGIRIMAN:
[Kota Padang (GRATIS ONGKIR) / Luar Kota Padang (Ekspedisi)]
------------------------------------------
RINCIAN PEMBAYARAN:
- Total Belanja ([X] Jenis Produk)   : Rp [Total Belanja]
- Barang Ready Stock (Lunas 100%)    : Rp [Total Ready]
- Barang Pre-Order (Estimasi Waktu)  : Rp [Total PO]
  Komitmen Uang Muka DP (20%)        : Rp [DP PO]
==========================================
TOTAL TRANSFER AWAL (Lunas + DP)     : Rp [Transfer Awal]
Sisa Pelunasan Sebelum Dikirim       : Rp [Sisa Pelunasan]
------------------------------------------
Transfer ke Rekening Resmi Toko:
[Nama Bank] - [Nomor Rekening] a.n [Nama Pemilik]
------------------------------------------
Mohon konfirmasi ketersediaan barang dan antrean pengerjaan. Terima kasih!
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
   - Komponen antarmuka wajib mengadopsi kelas tipografi adaptif sesuai spesifikasi [docs/DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) (`text-3xl md:text-4xl lg:text-5xl` untuk headline hero; `text-2xl md:text-3xl lg:text-4xl` untuk judul section; `text-sm md:text-base` untuk body text) guna menjamin estetika visual dan keterbacaan yang ergonomis pada perangkat smartphone, tablet, maupun layar komputer lebar.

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

- **Supabase Authentication & Google OAuth:**
  - Halaman rute `/admin/*` diproteksi menggunakan komponen pembungkus `ProtectedRoute` berbasis React Router dan listener state sesi Supabase Auth (`supabase.auth.onAuthStateChange`).
  - Sistem mendukung autentikasi ganda: Login berbasis email & kata sandi serta Single Sign-On via Google OAuth 2.0 (`supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: ... } })`).
  - **Mekanisme Whitelist Email Pengelola (`VITE_ALLOWED_ADMIN_EMAILS`):** Ketika autentikasi Google berhasil, `ProtectedRoute` memverifikasi apakah `session.user.email` terdaftar di dalam daftar email resmi toko. Jika email tidak terdaftar, sesi langsung dibatalkan via `supabase.auth.signOut()`, dan pengguna diarahkan kembali ke `/admin/login` disertai notifikasi ramah tanpa kebocoran data teknis internal. Pengguna yang belum terautentikasi otomatis diarahkan ke `/admin/login`.
- **PostgreSQL Row Level Security (RLS):**
  - Seluruh tabel database dilindungi oleh kebijakan RLS di level PostgreSQL engine:
    - `products`: Pengunjung publik hanya dapat membaca produk yang berstatus aktif (`FOR SELECT USING (is_active = true)`), sedangkan Admin terautentikasi (`auth.role() = 'authenticated'`) memiliki hak akses penuh (CRUD).
    - `testimonials`: Publik hanya dapat membaca ulasan aktif (`is_active = true`) dan hanya boleh menambah ulasan baru yang berstatus menunggu moderasi (`GRANT INSERT` ke `anon` + kebijakan `FOR INSERT TO anon WITH CHECK (is_active = false AND is_featured = false)`). Karena pembeli tidak dapat membaca ulasan nonaktif, `submitCustomerReview` menyimpan tanpa `.select()`. Admin terautentikasi memiliki hak akses penuh untuk kurasi dan moderasi ulasan. Database yang sudah berjalan: jalankan `supabase/fix-customer-review-submission.sql`.
    - `faqs`: Publik hanya dapat membaca butir tanya jawab yang berstatus aktif (`FOR SELECT USING (is_active = true)`), sedangkan Admin terautentikasi memiliki hak akses penuh (CRUD) untuk menambah, mengedit, mengatur urutan, dan menghapus.
    - `business_settings`: Publik dapat membaca profil usaha toko (`SELECT`), Admin terautentikasi memiliki hak memperbarui profil (`ALL`).
- **Supabase Storage Security Policies:**
  - Bucket `products` dan `testimonials` disetel sebagai bucket publik untuk hak baca gambar melalui URL CDN publik. Aksi unggah (*Upload*), ganti (*Update*), dan hapus (*Delete*) berkas dibatasi hanya untuk Admin yang terautentikasi (`auth.role() = 'authenticated'`), dengan satu pengecualian: pembeli (`anon`) boleh mengunggah foto ulasan opsional ke folder `customer-reviews/` di bucket `testimonials` (`anon INSERT` saja).
  - Bucket `custom-references` disetel sebagai bucket publik: Pengunjung publik diizinkan mengunggah foto referensi pesanan kustom (`anon INSERT`) dan membaca URL foto (`anon SELECT`), sedangkan Admin terautentikasi memiliki kontrol penuh untuk membersihkan berkas yang usang.
- **Standar Performa Rendering & Gerak 60 FPS (Motion Performance):**
  - Seluruh efek mikro-interaksi (drawer, modal, card hover, floating button) wajib 100% menggunakan properti CSS terakselerasi GPU (`transform` dan `opacity`).
  - Menghindari manipulasi properti berat seperti `height` secara sembarangan yang dapat memicu layout reflow pada ponsel pintar berspesifikasi rendah.
  - Mematuhi standar aksesibilitas `(prefers-reduced-motion: reduce)` dengan mematikan animasi berulang secara otomatis demi kenyamanan pengguna.

---

## 8. Strategi Deployment & Migrasi

1. **Tahap 1: Vercel (Produksi Awal - Static SPA Mode)**
   - Setup Environment Variables di Vercel Dashboard:
     - `VITE_SUPABASE_URL` (URL project Supabase, misal: `https://[project-ref].supabase.co`)
     - `VITE_SUPABASE_ANON_KEY` (Kunci API publik anonim Supabase)
     - `VITE_ALLOWED_ADMIN_EMAILS` (Whitelist email pengelola, dipisah koma)
     - `CRON_SECRET` (String acak panjang; Vercel Cron mengirimnya sebagai header `Authorization: Bearer <CRON_SECRET>` ke rute keep-alive)
   - File konfigurasi `vercel.json` untuk SPA client-side rewrite (rute `/api/*` dikecualikan) dan Vercel Cron keep-alive:
     ```json
     {
       "crons": [
         {
           "path": "/api/keep-alive",
           "schedule": "0 3 * * *"
         }
       ],
       "rewrites": [
         {
           "source": "/((?!api/).*)",
           "destination": "/index.html"
         }
       ]
     }
     ```
   - **Keep-Alive Database (Vercel Cron):** Supabase paket gratis menjeda proyek yang tidak memiliki aktivitas database selama 7 hari. Fungsi serverless `api/keep-alive.js` dipanggil Vercel Cron setiap hari pukul 03.00 UTC (10.00 WIB) dan menjalankan query ringan `business_settings?select=id&limit=1` lewat REST API Supabase dengan anon key. Rute menolak request tanpa `CRON_SECRET` yang benar (401), mencatat detail error lengkap di log Vercel, dan hanya membalas pesan aman ke pemanggil. Riwayat eksekusi dapat dipantau di Vercel Dashboard > Settings > Cron Jobs.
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
