# Panduan Instalasi Dependensi & Setup Awal Proyek
## Shafina Craft (Vite + React 19 + JavaScript + Tailwind CSS v4)

---

## 1. Prasyarat Sistem (Prerequisites)

Sebelum menjalankan perintah instalasi, pastikan perangkat Anda telah memenuhi prasyarat versi runtime berikut:

- **Node.js:** Versi `>= 20.x` (LTS direkomendasikan) atau `v24.x`.
- **NPM:** Versi `>= 10.x` (terbawa otomatis bersama Node.js).
- **Sistem Operasi:** Windows / macOS / Linux.

Untuk memeriksa versi yang terpasang di terminal PowerShell / Command Prompt Anda:

```powershell
node -v
npm -v
```

---

## 2. Tabel Pustaka & Tautan Dokumentasi Resmi

Berikut adalah daftar pustaka yang digunakan dalam arsitektur Shafina Craft beserta tautan resmi untuk referensi dokumentasi dan panduan API:

| Pustaka / Ekosistem | Versi Terpasang | Kategori | Tautan Dokumentasi Resmi |
|:---|:---|:---|:---|
| **Vite** | `^8.3.x` | Build Tool & Dev Server | [https://vite.dev/](https://vite.dev/) |
| **React** | `^19.3.x` | UI Library Core | [https://react.dev/](https://react.dev/) |
| **React DOM** | `^19.3.x` | DOM Renderer untuk React | [https://react.dev/](https://react.dev/) |
| **React Router DOM** | `^7.18.x` | Client-Side Routing | [https://reactrouter.com/](https://reactrouter.com/) |
| **Tailwind CSS** | `^4.3.x` | Styling & CSS Utility Engine | [https://tailwindcss.com/](https://tailwindcss.com/) |
| **@tailwindcss/vite** | `^4.3.x` | Plugin Native Vite Tailwind v4 | [https://tailwindcss.com/docs/installation/framework-guides/vite](https://tailwindcss.com/docs/installation/framework-guides/vite) |
| **Supabase JS SDK** | `^2.119.x` | BaaS (PostgreSQL, Storage, Auth) | [https://supabase.com/docs](https://supabase.com/docs) |
| **Lucide React** | `^1.76.x` | Ikonografi UI Sistem | [https://lucide.dev/](https://lucide.dev/) |
| **React Icons** | `^5.7.x` | Ikon Brand Resmi & Media Sosial | [https://react-icons.github.io/react-icons/](https://react-icons.github.io/react-icons/) |
| **clsx** | `^2.1.1` | Penggabungan Kelas Kondisional | [https://www.npmjs.com/package/clsx](https://www.npmjs.com/package/clsx) |
| **tailwind-merge** | `^3.7.x` | Resolusi Konflik Kelas Tailwind | [https://www.npmjs.com/package/tailwind-merge](https://www.npmjs.com/package/tailwind-merge) |
| **react-lazy-load-image-component** | `^1.6.3` | Optimasi & Lazy Loading Gambar | [https://www.npmjs.com/package/react-lazy-load-image-component](https://www.npmjs.com/package/react-lazy-load-image-component) |
| **Motion** | `^14.14.x` | Pustaka Animasi Deklaratif React 19 (`motion/react`) | [https://motion.dev/](https://motion.dev/) |

---

## 3. Alur Instalasi Perintah CLI

Berikut adalah alur perintah yang dijalankan untuk menginisialisasi proyek di direktori saat ini:

```powershell
# Ganti dengan lokasi folder proyek di komputer Anda
cd "C:\path\ke\folder\umkm"
```

### 3.1. Inisialisasi Proyek Vite React JavaScript
```powershell
npm create vite@latest .
```
*(Saat muncul dialog interaktif di terminal: pilih **Ignore files and continue** -> pilih framework **React** -> pilih varian **JavaScript**)*

### 3.2. Instalasi Dependensi Dasar Proyek
```powershell
npm install
```

### 3.3. Instalasi Paket Dependensi Pendukung
```powershell
npm i react-router-dom
npm install tailwindcss @tailwindcss/vite
npm install lucide-react
npm install react-icons --save
npm i react-lazy-load-image-component
npm i clsx
npm i tailwind-merge
npm install @supabase/supabase-js
npm install motion
```

---

## 4. Konfigurasi Awal Berkas Proyek

### 4.1. Berkas `package.json`

Hasil manifest `package.json` proyek yang telah terpasang:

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

---

### 4.2. Berkas `vite.config.js`

Berkas konfigurasi Vite dengan plugin `@tailwindcss/vite`, plugin React, serta konfigurasi path alias `@`:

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

### 4.3. Struktur Modul & Penataan Ekstensi Berkas (JavaScript & JSX)

Seluruh komponen UI antarmuka menggunakan format ekstensi `.jsx` (misalnya `src/App.jsx`, `src/pages/public/HomePage.jsx`, `src/components/landing/ProductCard.jsx`), sedangkan file modul logika dan layanan backend menggunakan ekstensi `.js` (misalnya `src/lib/supabase/client.js`, `src/lib/utils/cn.js`).

Dengan menggunakan JavaScript modern (ESNext/JSX):
- Tidak diperlukan file konfigurasi `tsconfig.json`.
- Tidak diperlukan dependensi `@types/*`.
- Proses build dan development berjalan sangat cepat dengan perintah `vite` dan `vite build`.

---

### 4.4. Berkas `index.html`

Berkas `index.html` di direktori akar memuat preconnect Google Fonts, font Plus Jakarta Sans, dan mounting script `/src/main.jsx`:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Shafina Craft — Kriya &amp; Rajutan Handmade Padang</title>
    <!-- Google Fonts: Fraunces (Headings Artisanal) & Plus Jakarta Sans (Body & Controls) -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500..800;1,9..144,500..700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#FFF9F5] text-[#2E2427] antialiased selection:bg-[#E89BA7] selection:text-white">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

### 4.5. Berkas `src/index.css` (Tailwind CSS v4 `@theme`)

Buat berkas `src/index.css` dengan arahan `@import "tailwindcss";` dan token palet warna Soft Pastel sesuai [docs/DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md):

```css
@import "tailwindcss";

@theme {
  /* Primary: Dusty Pink */
  --color-primary-100: #FCEBEF;
  --color-primary-500: #E89BA7;
  --color-primary-600: #D47A88;

  /* Secondary: Soft Lilac */
  --color-secondary-100: #F3E8F5;
  --color-secondary-500: #C8A2C8;

  /* Canvas & Surface: Warm Cream */
  --color-canvas: #FFF9F5;
  --color-surface-white: #FFFFFF;
  --color-surface-card: #FFF3EB;

  /* Text & Typography: Charcoal Espresso */
  --color-text-main: #2E2427;
  --color-text-muted: #75676B;

  /* Accent & Status */
  --color-accent-peach: #FFD1BA;
  --color-status-success: #68B984;
  --color-status-badge: #E8F5E9;
  --color-status-po: #FFF8E1;
  --color-status-po-text: #F57F17;

  /* Font Family (Dual-Font System) */
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-serif: "Fraunces", Georgia, serif;

  /* Motion & Easing Tokens */
  --ease-soft-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-soft-in-out: cubic-bezier(0.4, 0, 0.2, 1);

  /* Animasi Kustom Soft Pastel */
  --animate-float-pulse: float-pulse 3.5s ease-in-out infinite;
  --animate-badge-pop: badge-pop 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes float-pulse {
  0%, 100% {
    transform: translateY(0) scale(1);
    box-shadow: 0 10px 25px -5px rgba(37, 211, 102, 0.4), 0 8px 10px -6px rgba(37, 211, 102, 0.2);
  }
  50% {
    transform: translateY(-4px) scale(1.04);
    box-shadow: 0 20px 30px -5px rgba(37, 211, 102, 0.5), 0 12px 14px -6px rgba(37, 211, 102, 0.3);
  }
}

@keyframes badge-pop {
  0% {
    transform: scale(0.8);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

body {
  font-family: var(--font-sans);
  background-color: var(--color-canvas);
  color: var(--color-text-main);
}
```

---

### 4.6. Berkas `src/lib/utils/cn.js`

Buat fungsi helper penggabung kelas dinamis di `src/lib/utils/cn.js` dengan pola penamaan Bahasa Inggris dan komentar edukatif berbahasa Indonesia:

```javascript
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Langkah 1: Fungsi utilitas untuk menggabungkan class Tailwind secara dinamis dan aman
export function cn(...inputs) {
  // Langkah 2: Gabungkan input argumen kelas dengan clsx, kemudian selesaikan konflik spesifisitas dengan tailwind-merge
  return twMerge(clsx(inputs));
}
```

---

### 4.7. Berkas `.env.example`

Buat berkas `.env.example` sebagai referensi konfigurasi variabel lingkungan Supabase:

```env
# Supabase Client Configuration (Shafina Craft)
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Admin Authorization Whitelist (Pisahkan dengan koma)
VITE_ALLOWED_ADMIN_EMAILS=admin@shafinacraft.com,shafinacraft@gmail.com
```

---

### 4.8. Berkas `vercel.json`

Buat berkas `vercel.json` di root direktori untuk menangani routing SPA saat deploy ke Vercel, sekaligus menjadwalkan Vercel Cron yang menjaga database Supabase tetap aktif:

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

Catatan:
- Rewrite mengecualikan `/api/` agar fungsi serverless di folder `api/` tidak ikut dialihkan ke `index.html`.
- `api/keep-alive.js` dipanggil setiap hari pukul 03.00 UTC (10.00 WIB) dan mengirim query ringan ke tabel `business_settings`, sehingga proyek Supabase paket gratis tidak dijeda setelah 7 hari tanpa aktivitas.
- Tambahkan variabel `CRON_SECRET` (string acak panjang) di Vercel Dashboard > Settings > Environment Variables. Tanpa variabel ini rute tetap berjalan, tetapi dapat dipanggil siapa saja.
- Vercel Cron hanya berjalan pada deployment produksi. Pantau riwayatnya di Vercel Dashboard > Settings > Cron Jobs.

---

### 4.9. Skema Objek Testimoni & Pengaturan Usaha (JSDoc di `src/constants/models.js`)

Struktur data pada JavaScript didokumentasikan menggunakan komentar JSDoc untuk panduan pengembang tanpa memerlukan compiler TypeScript:

```javascript
/**
 * @typedef {Object} Testimonial
 * @property {string} id - UUID Supabase
 * @property {string} customerName - Nama pembeli, misal: "Rina S."
 * @property {string} [customerCity="Kota Padang"] - Asal kota/wilayah
 * @property {number} rating - Skor kepuasan (1 - 5)
 * @property {string} reviewText - Teks ulasan pembeli
 * @property {string} [productName] - Nama produk kriya yang dipesan
 * @property {string} [avatarUrl] - URL publik foto pembeli dari Supabase Storage
 * @property {string} [avatarStoragePath] - Path file di Supabase Storage
 * @property {boolean} isActive - Status tampil di landing page publik
 * @property {boolean} isFeatured - Status tampil di highlight utama
 * @property {string} createdAt - Tanggal ulasan dibuat
 */

/**
 * @typedef {Object} BusinessSettings
 * @property {string} brandName - "Shafina Craft"
 * @property {string} navbar_subtitle - "Kriya & Rajutan Padang"
 * @property {string} description - Deskripsi profil toko
 * @property {string} [logoUrl] - URL logo dari Supabase Storage
 * @property {string} whatsappNumber - Nomor WhatsApp utama pesanan
 * @property {string} [altWhatsappNumber] - Nomor WhatsApp alternatif
 * @property {string} fullAddress - Alamat fisik workshop di Padang
 * @property {string} city - "Kota Padang"
 * @property {string} [googleMapsUrl] - Tautan Google Maps untuk aplikasi HP
 * @property {string} [googleMapsEmbedUrl] - URL Iframe Embed Google Maps untuk web
 * @property {string} workshopHours - Jam operasional workshop
 * @property {string} freeShippingCoverage - Cakupan Gratis Ongkir Padang
 * @property {string[]} supportedCouriers - Daftar ekspedisi pengiriman luar Padang
 * @property {number} defaultDpPercent - Persentase minimal DP untuk PO (default: 20)
 * @property {number} defaultPoDurationRajutanDays - Durasi standar PO Rajutan (30 hari)
 * @property {number} defaultPoDurationAksesorisDays - Durasi standar PO Aksesoris (14 hari)
 * @property {number} defaultPoDurationSouvenirDays - Durasi standar PO Souvenir (14 hari)
 * @property {Array<{bankName: string, accountNumber: string, accountHolder: string}>} bankAccounts - Rekening bank
 * @property {string} [instagramUrl] - Link Instagram
 * @property {string} [tiktokUrl] - Link TikTok
 */
```

---

### 4.10. Berkas Helper Penanganan Error Terpusat (`src/lib/utils/errorHandler.js`)

Buat berkas helper penanganan error di `src/lib/utils/errorHandler.js` yang mempraktikkan pemisahan pesan aman untuk pengguna vs detail teknis untuk developer:

```javascript
// Langkah 1: Buat fungsi penanganan error yang mencatat log teknis dan mengembalikan pesan ramah pengguna
export function handleAppError(context, error, fallbackMessage) {
  // Langkah 1.1 (Developer-Facing): Catat detail error teknis selengkapnya ke konsol developer
  console.error(`[${context}] Terjadi kendala teknis:`, {
    rawError: error,
    errorMessage: error?.message,
    errorStack: error?.stack,
    timestamp: new Date().toISOString()
  });

  // Langkah 1.2 (User-Facing): Siapkan pesan aman, ramah, dan solutif tanpa istilah teknis
  let safeUserMessage = fallbackMessage || "Maaf, terjadi kendala saat memproses permintaan Anda. Silakan coba kembali beberapa saat lagi.";

  if (error instanceof Error) {
    if (error.message.includes("network") || error.message.includes("offline")) {
      safeUserMessage = "Koneksi internet Anda terputus. Mohon periksa koneksi Anda dan coba kembali.";
    }
  }

  // Langkah 1.3: Kembalikan objek respon
  return {
    userMessage: safeUserMessage,
    developerDetails: import.meta.env.DEV ? error : undefined
  };
}
```

---

### 4.11. Panduan Setup Database & Storage Supabase

Lakukan konfigurasi backend pada dashboard [Supabase](https://supabase.com/):

1. **Buat Project Baru di Supabase:**
   - Masuk ke dashboard Supabase dan klik *New Project*.
   - Berikan nama proyek, contoh: `shafina-craft`.
   - Pilih region terdekat (misal: `Singapore (ap-southeast-1)`) untuk latensi terbaik dari Indonesia.
   - Salin **Project URL** dan **anon public API Key** dari menu `Project Settings -> API` ke berkas `.env`.

2. **Eksekusi Skrip SQL DDL, RLS & Storage Buckets:**
   - Buka menu `SQL Editor` di sidebar Supabase.
- **Database yang sudah berjalan:** jalankan juga berkas `supabase/gallery-items.sql` di SQL Editor untuk membuat tabel Galeri Pesanan (`gallery_items`) beserta RLS-nya. Tanpa berkas ini situs tetap berjalan (halaman /galeri memakai foto katalog), tetapi menu Admin > Galeri menampilkan pesan bahwa fitur belum diaktifkan. Jalankan juga `supabase/fix-customer-review-submission.sql` agar pembeli dapat mengirim ulasan dari Beranda (tanpa berkas ini pengiriman ulasan gagal dengan pesan "Maaf, terjadi kendala...").
   - Buka query baru, salin seluruh isi dari berkas [supabase/schema.sql](../supabase/schema.sql), lalu klik **Run**.
   - Skrip ini secara otomatis membuat seluruh tabel relasional (`categories`, `subcategories`, `products`, `testimonials`, `faqs`, `business_settings`), mengisi data awal, mengaktifkan RLS, serta membuat 3 public storage buckets (`products`, `testimonials`, `custom-references`) beserta kebijakan aksesnya sekaligus.

3. **Verifikasi Storage Buckets:**
   - Buka menu `Storage` di sidebar Supabase.
   - Pastikan ketiga bucket (`products`, `testimonials`, `custom-references`) sudah berstatus **Public**.

4. **Buat Akun Admin Usaha (Email & Password Fallback):**
   - Buka menu `Authentication -> Users` di dashboard Supabase.
   - Klik *Add User* -> *Create User*. Masukkan email admin resmi (misal: `shafinacraftpadang@gmail.com`) dan password yang aman untuk login manual ke dashboard pengelolaan toko.

5. **Konfigurasi Autentikasi Google OAuth (Single Sign-On):**
   - **Google Cloud Console:**
     - Kunjungi [Google Cloud Console](https://console.cloud.google.com/) dan buat project baru (misal: `shafina-craft-auth`).
     - Buka menu **APIs & Services -> OAuth consent screen**: Pilih User Type *External*, isi App Name ("Shafina Craft"), User support email (`shafinacraftpadang@gmail.com`), dan Developer contact info.
     - Buka menu **APIs & Services -> Credentials**: Klik *Create Credentials* -> *OAuth client ID*.
     - Pilih Application type: *Web application*. Berikan nama `Shafina Craft Web Client`.
     - Pada bagian **Authorized redirect URIs**, masukkan URL callback Supabase Anda:
       `https://ttqozyffhcsjaomdqjxp.supabase.co/auth/v1/callback`
       *(Format standar: `https://<your-project-id>.supabase.co/auth/v1/callback`)*
     - Salin **Client ID** dan **Client Secret** yang dihasilkan.
   - **Dashboard Supabase:**
     - Buka menu **Authentication -> Providers -> Google**.
     - Aktifkan toggle *Enable Google provider*.
     - Masukkan *Client ID* dan *Client Secret* dari Google Cloud Console, lalu klik *Save*.
     - Buka menu **Authentication -> URL Configuration**:
       - Masukkan *Site URL*: `http://localhost:5173` (lokal) atau URL produksi Vercel (`https://shafina-craft.vercel.app`).
       - Tambahkan *Redirect URLs*: `http://localhost:5173/admin` dan `https://shafina-craft.vercel.app/admin`.
   - **Konfigurasi Whitelist di `.env`:**
     - Tambahkan email akun Google pengelola resmi ke variabel `VITE_ALLOWED_ADMIN_EMAILS` di berkas `.env` lokal maupun pengaturan environment di Vercel:
       `VITE_ALLOWED_ADMIN_EMAILS=shafinacraftpadang@gmail.com`

---

## 5. Ringkasan Aturan Bisnis & Logika Perhitungan

1. **Skema Pembayaran Berdasarkan Status Produk:**
   - **Ready Stock:** **TIDAK ADA DP** (Pembayaran langsung lunas 100% di awal sebelum dikirim).
   - **Pre-Order (PO):** Wajib Down Payment (DP) minimal **20%** dari estimasi total belanja, sisa 80% dilunasi sebelum pengiriman.
2. **Ketentuan Ongkir:**
   - Wilayah Kota Padang: Gratis Ongkir (*Free Shipping*).
   - Luar Kota Padang: Biaya ekspedisi ditanggung pembeli.
3. **Format Pesan WhatsApp:**
   - Menghasilkan pesan terstruktur otomatis yang bercabang: format lunas 100% untuk Ready Stock atau format rincian DP 20% & sisa 80% untuk PO.
4. **Standar Penulisan Kode Junior-Friendly:**
   - Seluruh nama variabel, konstanta, fungsi, parameter, nama berkas, dan folder wajib 100% menggunakan Bahasa Inggris standar industri.
   - Seluruh komentar penjelasan di dalam kode wajib 100% menggunakan Bahasa Indonesia komunikatif bernomor langkah pengerjaan (`// Langkah 1: ...`, `// Langkah 2: ...`).
   - Penanganan error wajib memisahkan pesan aman, ramah, dan bebas istilah teknis untuk pengguna vs log teknis lengkap untuk konsol pengembang.
5. **Skala Tipografi Responsif 3 Tingkatan (Mobile-First):**
   - Seluruh teks antarmuka wajib mengadopsi skala responsif: Display (`text-3xl md:text-4xl lg:text-5xl`), Heading 1 (`text-2xl md:text-3xl lg:text-4xl`), Heading 2 (`text-xl md:text-[22px] lg:text-2xl`), Body (`text-sm md:text-[15px] lg:text-base`), Caption (`text-xs md:text-sm`), dan Badge (`text-[11px] md:text-xs`).
6. **Peniadaan Badge Dekoratif Judul Seksi (Clean Section Headers):**
   - Dilarang menyematkan badge pil dekoratif di atas judul seksi (seperti *"Koleksi Pilihan"*, *"Informasi Penting"*, *"Kepuasan Pelanggan"*, *"Lokasi Fisik"*). Header seksi wajib bersih hanya terdiri dari Judul (`<h2>`) dan Deskripsi (`<p>`). Badge hanya diizinkan untuk data semantik produk (status ketersediaan, estimasi durasi PO, gratis ongkir Padang).
7. **Format Carousel Testimoni Pelanggan:**
   - Seksi ulasan pelanggan menerapkan format Interactive Slide Carousel (Opsi 1): Auto-play bergeser halus setiap 4 detik, otomatis menjeda saat kursor/sentuhan aktif (*pause-on-hover / pause-on-touch*), mendukung sapuan jempol (*touch swipe*) pada layar smartphone, tombol formulir ulasan mandiri customer (`CustomerReviewModal` dengan dropdown produk/ketik manual dan moderasi admin), serta tombol navigasi panah dan titik indikator (*dots*).
8. **Arsitektur Multi-Page Terdedikasi & Komponen ScrollToTop:**
   - Menyediakan 5 rute publik mandiri: `/` (HomePage berbasis alur 7 Bab padat konversi, termasuk seksi Souvenir Acara & Pesanan Banyak), `/katalog` (CatalogPage dengan direct grid, bilah ringkasan hasil & selector sort 4-opsi berurutan awal Terbaru), `/galeri` (GalleryPage dengan Masonry Grid ala Pinterest & Lightbox navigasi geser Prev/Next), `/ketentuan` (TermsPage dengan 3 kartu ketentuan inti bertingkat bersih & Accordion FAQ single-expand), dan `/tentang` (AboutPage dengan alur 4 Bab terfokus: kisah dedikasi, milestones timeline, 3 pilar nilai kriya, workshop fisik Padang 3-aksi cepat, dan banner jembatan konversi).
   - Menggunakan komponen `src/components/common/ScrollToTop.jsx` di dalam `<BrowserRouter>` untuk memastikan setiap perpindahan halaman secara otomatis mereset posisi gulir ke paling atas `(0, 0)` secara instan, sekaligus mendukung smooth scroll jika URL menyertakan target hash anchor.

---

## 6. Langkah Verifikasi Instalasi

Setelah menjalankan instalasi dan menyiapkan berkas di atas, lakukan verifikasi:

1. **Jalankan Development Server:**
   ```powershell
   npm run dev
   ```
2. **Periksa Output Terminal:**
   Terminal akan menampilkan URL server lokal, umumnya:
   ```text
     VITE v6.2.0  ready in 250 ms

     ->  Local:   http://localhost:5173/
     ->  Network: use --host to expose
     ->  press h + enter to show help
   ```
3. **Buka di Browser:**
   Buka `http://localhost:5173` di peramban dan pastikan halaman memuat dengan font Plus Jakarta Sans dan warna latar belakang Warm Cream (`#FFF9F5`) tanpa error pada konsol browser.
4. **Verifikasi Kalkulator Modal:**
   - Klik tombol pesan pada produk Ready Stock: Pastikan box menampilkan "Total Pembayaran (Lunas 100%)" dan tidak menampilkan baris DP 20%.
   - Klik tombol pesan pada produk Pre-Order: Pastikan box menampilkan Total Estimasi, Minimal DP (20%), dan Sisa Pelunasan (80%).

---

## 7. Panduan Langkah Kerja Implementasi Kode Mandiri

Setelah instalasi dependensi dan penyiapan berkas fondasi di atas selesai, lanjutkan ke tahap penulisan kode modul, layanan query Supabase, dan komponen antarmuka dengan mengikuti panduan terperinci pada:
- [docs/IMPLEMENTATION_STEPS.md](./IMPLEMENTATION_STEPS.md)
