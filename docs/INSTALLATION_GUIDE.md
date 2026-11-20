# Panduan Instalasi Dependensi & Setup Awal Proyek
## Shafina Craft (Vite + React 19 + TypeScript + Tailwind CSS v4)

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

| Pustaka / Ekosistem | Versi Target | Kategori | Tautan Dokumentasi Resmi |
|:---|:---|:---|:---|
| **Vite** | `^6.2.0` | Build Tool & Dev Server | [https://vite.dev/](https://vite.dev/) |
| **React** | `^19.0.0` | UI Library Core | [https://react.dev/](https://react.dev/) |
| **React DOM** | `^19.0.0` | DOM Renderer untuk React | [https://react.dev/](https://react.dev/) |
| **React Router DOM** | `^7.2.0` | Client-Side Routing | [https://reactrouter.com/](https://reactrouter.com/) |
| **Tailwind CSS** | `^4.0.9` | Styling & CSS Utility Engine | [https://tailwindcss.com/](https://tailwindcss.com/) |
| **@tailwindcss/vite** | `^4.0.9` | Plugin Native Vite Tailwind v4 | [https://tailwindcss.com/docs/installation/framework-guides/vite](https://tailwindcss.com/docs/installation/framework-guides/vite) |
| **Supabase JS SDK** | `^2.49.1` | BaaS (PostgreSQL, Storage, Auth) | [https://supabase.com/docs](https://supabase.com/docs) |
| **Lucide React** | `^0.475.0` | Ikonografi UI Sistem | [https://lucide.dev/](https://lucide.dev/) |
| **React Icons** | `^5.5.0` | Ikon Brand Resmi & Media Sosial | [https://react-icons.github.io/react-icons/](https://react-icons.github.io/react-icons/) |
| **clsx** | `^2.1.1` | Penggabungan Kelas Kondisional | [https://www.npmjs.com/package/clsx](https://www.npmjs.com/package/clsx) |
| **tailwind-merge** | `^3.0.1` | Resolusi Konflik Kelas Tailwind | [https://www.npmjs.com/package/tailwind-merge](https://www.npmjs.com/package/tailwind-merge) |
| **react-lazy-load-image-component** | `^1.6.2` | Optimasi & Lazy Loading Gambar | [https://www.npmjs.com/package/react-lazy-load-image-component](https://www.npmjs.com/package/react-lazy-load-image-component) |
| **TypeScript** | `^5.7.3` | Type System & Static Checking | [https://www.typescriptlang.org/](https://www.typescriptlang.org/) |

---

## 3. Alur Instalasi Perintah CLI Bertahap (Opsi B)

Jalankan perintah-perintah berikut di terminal pada direktori utama proyek:

```powershell
cd "d:\NADIYA ZHAFIRAH (Jangan Dihapus)\UMKM v2"
```

### Langkah 1: Inisialisasi `package.json` (Jika Belum Ada)

Bila direktori proyek belum memiliki berkas `package.json`, inisialisasi terlebih dahulu dengan:

```powershell
npm init -y
```

### Langkah 2: Instalasi Dependensi Produksi (Production Dependencies)

Pustaka-pustaka ini akan digunakan saat aplikasi berjalan di peramban (browser) pengguna:

```powershell
npm install react@^19.0.0 react-dom@^19.0.0 react-router-dom@^7.2.0 @supabase/supabase-js@^2.49.1 lucide-react@^0.475.0 react-icons@^5.5.0 clsx@^2.1.1 tailwind-merge@^3.0.1 react-lazy-load-image-component@^1.6.2
```

**Rincian dependensi yang terpasang:**
- `react` & `react-dom`: Mesin utama antarmuka berbasis komponen React 19.
- `react-router-dom`: Pengatur routing SPA (rute publik dan dashboard admin).
- `@supabase/supabase-js`: SDK komunikasi ke database PostgreSQL Supabase, Supabase Storage, dan Supabase Authentication.
- `lucide-react`: Ikon navigasi, aksi CRUD, pencarian, dan status sistem.
- `react-icons`: Ikon logo resmi aplikasi WhatsApp, Instagram, dan TikTok.
- `clsx` & `tailwind-merge`: Pustaka pembantu fungsi `cn()` untuk kelas dinamis bebas konflik.
- `react-lazy-load-image-component`: Komponen rendering gambar hemat data dengan efek transisi blur.

### Langkah 3: Instalasi Dependensi Pengembangan (DevDependencies)

Pustaka-pustaka ini digunakan untuk kebutuhan kompilasi, build tool, tipe data TypeScript, dan bundling:

```powershell
npm install -D vite@^6.2.0 @vitejs/plugin-react@^4.3.4 tailwindcss@^4.0.9 @tailwindcss/vite@^4.0.9 typescript@^5.7.3 @types/node@^22.13.0 @types/react@^19.0.10 @types/react-dom@^19.0.4 @types/react-lazy-load-image-component@^1.6.4
```

**Rincian devDependencies yang terpasang:**
- `vite`: Server pengembang cepat dan bundler produksi berbasis Rollup/esbuild.
- `@vitejs/plugin-react`: Plugin resmi React untuk Fast Refresh dan JSX transformer pada Vite.
- `tailwindcss` & `@tailwindcss/vite`: Engine Tailwind CSS v4 terbaru beserta plugin native untuk integrasi langsung tanpa PostCSS.
- `typescript` & paket `@types/*`: Definisi tipe data statis untuk mencegah bug saat pengembangan.

---

### Alternatif: Instalasi Sekaligus (All-in-One CLI)

Bila Anda ingin menginstal seluruh dependensi sekaligus dalam satu kali eksekusi:

```powershell
npm install react@^19.0.0 react-dom@^19.0.0 react-router-dom@^7.2.0 @supabase/supabase-js@^2.49.1 lucide-react@^0.475.0 react-icons@^5.5.0 clsx@^2.1.1 tailwind-merge@^3.0.1 react-lazy-load-image-component@^1.6.2 && npm install -D vite@^6.2.0 @vitejs/plugin-react@^4.3.4 tailwindcss@^4.0.9 @tailwindcss/vite@^4.0.9 typescript@^5.7.3 @types/node@^22.13.0 @types/react@^19.0.10 @types/react-dom@^19.0.4 @types/react-lazy-load-image-component@^1.6.4
```

---

## 4. Konfigurasi Awal Berkas Proyek

Setelah seluruh paket terpasang, siapkan berkas-berkas konfigurasi berikut di direktori proyek:

### 4.1. Berkas `package.json`

Pastikan bagian `scripts` dan `"type": "module"` sudah sesuai:

```json
{
  "name": "shafina-craft",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.49.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.475.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-icons": "^5.5.0",
    "react-lazy-load-image-component": "^1.6.2",
    "react-router-dom": "^7.2.0",
    "tailwind-merge": "^3.0.1"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.9",
    "@types/node": "^22.13.0",
    "@types/react": "^19.0.10",
    "@types/react-dom": "^19.0.4",
    "@types/react-lazy-load-image-component": "^1.6.4",
    "@vitejs/plugin-react": "^4.3.4",
    "tailwindcss": "^4.0.9",
    "typescript": "^5.7.3",
    "vite": "^6.2.0"
  }
}
```

---

### 4.2. Berkas `vite.config.ts`

Buat berkas `vite.config.ts` di direktori akar untuk mengaktifkan plugin React, Tailwind v4, dan path alias `@`:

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

### 4.3. Berkas `tsconfig.json`

Buat berkas konfigurasi TypeScript `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src", "vite.config.ts"]
}
```

---

### 4.4. Berkas `index.html`

Buat berkas `index.html` di direktori akar:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Shafina Craft — Kriya &amp; Rajutan Handmade Padang</title>
    <!-- Google Fonts: Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#FFF9F5] text-[#2E2427] antialiased selection:bg-[#E89BA7] selection:text-white">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

### 4.5. Berkas `src/index.css` (Tailwind CSS v4 `@theme`)

Buat berkas `src/index.css` dengan arahan `@import "tailwindcss";` dan token palet warna Soft Pastel sesuai [docs/DESIGN_SYSTEM.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/DESIGN_SYSTEM.md):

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

  /* Font Family */
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

body {
  font-family: var(--font-sans);
  background-color: var(--color-canvas);
  color: var(--color-text-main);
}
```

---

### 4.6. Berkas `src/lib/utils/cn.ts`

Buat fungsi helper penggabung kelas dinamis di `src/lib/utils/cn.ts` dengan pola penamaan Bahasa Inggris dan komentar edukatif berbahasa Indonesia:

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Langkah 1: Fungsi utilitas untuk menggabungkan class Tailwind secara dinamis dan aman
export function cn(...inputs: ClassValue[]) {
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
```

---

### 4.8. Berkas `vercel.json`

Buat berkas `vercel.json` di root direktori untuk menangani routing SPA saat deploy ke Vercel:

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

---

### 4.9. Berkas Definisi Tipe Testimoni (`src/types/testimonial.ts`)

Buat berkas tipe data TypeScript di `src/types/testimonial.ts` untuk mendukung fitur manajemen testimoni di admin dan landing page publik:

```typescript
export interface Testimonial {
  id: string;                    // UUID Supabase
  customerName: string;          // Nama pembeli, misal: "Rina S."
  customerCity?: string;         // Asal kota/wilayah, misal: "Padang"
  rating: number;                // Skor kepuasan (1 - 5)
  reviewText: string;            // Teks ulasan pembeli
  productName?: string;          // Nama produk kriya yang dipesan (opsional)
  avatarUrl?: string;            // URL publik foto pembeli dari Supabase Storage
  avatarStoragePath?: string;    // Path file di Supabase Storage untuk penghapusan
  isActive: boolean;             // Menentukan apakah tampil di landing page publik
  isFeatured: boolean;           // Menentukan apakah tampil di highlight utama / carousel
  createdAt: string;
}
```

---

### 4.10. Berkas Definisi Tipe Pengaturan Usaha (`src/types/settings.ts`)

Buat berkas tipe data TypeScript di `src/types/settings.ts` yang mencakup profil brand, rekening transfer (lunas & DP), durasi PO default, dan URL peta Google Maps:

```typescript
export interface BusinessSettings {
  brandName: string;                     // "Shafina Craft"
  tagline: string;                       // "Kriya & Rajutan Handmade Khas Padang"
  description: string;                   // Deskripsi profil toko
  logoUrl?: string;                      // URL logo dari Supabase Storage
  whatsappNumber: string;                // Nomor WhatsApp utama pesanan
  altWhatsappNumber?: string;            // Nomor WhatsApp alternatif
  fullAddress: string;                   // Alamat fisik workshop di Padang
  city: string;                          // "Kota Padang"
  googleMapsUrl?: string;                // Tautan Google Maps untuk aplikasi HP
  googleMapsEmbedUrl?: string;           // URL Iframe Embed Google Maps untuk web
  workshopHours?: string;                // Jam operasional workshop
  freeShippingCoverage: string;          // Cakupan Gratis Ongkir Padang
  supportedCouriers: string[];           // Daftar ekspedisi pengiriman luar Padang
  defaultDpPercent: number;              // Persentase minimal DP untuk PO (default: 20)
  defaultPoDurationRajutanDays: number;  // Durasi standar PO Rajutan (30 hari)
  defaultPoDurationAksesorisDays: number;// Durasi standar PO Aksesoris (14 hari)
  defaultPoDurationSouvenirDays: number; // Durasi standar PO Souvenir (14 hari)
  bankAccounts: Array<{
    bankName: string;
    accountNumber: string;
    accountHolder: string;
  }>;
  instagramUrl?: string;
  tiktokUrl?: string;
  marketplaceUrl?: string;
  updatedAt: any;
}
```

---

### 4.11. Berkas Helper Penanganan Error Terpusat (`src/lib/utils/errorHandler.ts`)

Buat berkas helper penanganan error di `src/lib/utils/errorHandler.ts` yang mempraktikkan pemisahan pesan aman untuk pengguna vs detail teknis untuk developer:

```typescript
// Langkah 1: Definisikan tipe struktur balikan error yang aman
export interface AppErrorResponse {
  userMessage: string;
  developerDetails?: unknown;
}

// Langkah 2: Buat fungsi penanganan error yang mencatat log teknis dan mengembalikan pesan ramah pengguna
export function handleAppError(context: string, error: unknown, fallbackMessage?: string): AppErrorResponse {
  // Langkah 2.1 (Developer-Facing): Catat detail error teknis selengkapnya ke konsol developer
  console.error(`[${context}] Terjadi kendala teknis:`, {
    rawError: error,
    timestamp: new Date().toISOString()
  });

  // Langkah 2.2 (User-Facing): Siapkan pesan aman, ramah, dan solutif tanpa istilah teknis
  let safeUserMessage = fallbackMessage || "Maaf, terjadi kendala saat memproses permintaan Anda. Silakan coba kembali beberapa saat lagi.";

  if (error instanceof Error) {
    if (error.message.includes("network") || error.message.includes("offline")) {
      safeUserMessage = "Koneksi internet Anda terputus. Mohon periksa koneksi Anda dan coba kembali.";
    }
  }

  // Langkah 2.3: Kembalikan objek respon
  return {
    userMessage: safeUserMessage,
    developerDetails: process.env.NODE_ENV === "development" ? error : undefined
  };
}
```

---

### 4.12. Panduan Setup Database & Storage Supabase

Lakukan konfigurasi backend pada dashboard [Supabase](https://supabase.com/):

1. **Buat Project Baru di Supabase:**
   - Masuk ke dashboard Supabase dan klik *New Project*.
   - Berikan nama proyek, contoh: `shafina-craft`.
   - Pilih region terdekat (misal: `Singapore (ap-southeast-1)`) untuk latensi terbaik dari Indonesia.
   - Salin **Project URL** dan **anon public API Key** dari menu `Project Settings -> API` ke berkas `.env`.

2. **Eksekusi Skrip SQL DDL & RLS:**
   - Buka menu `SQL Editor` di sidebar Supabase.
   - Buat query baru dan jalankan skrip pembuatan tabel serta kebijakan Row Level Security (RLS) dari [docs/ARCHTECTURE.md](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/docs/ARCHTECTURE.md#L183-L270).

3. **Buat Storage Buckets:**
   - Buka menu `Storage` di sidebar Supabase.
   - Klik *New Bucket*, beri nama `products` dan centang opsi **Public Bucket** agar gambar dapat dimuat di peramban.
   - Buat satu bucket lagi bernama `testimonials` dan centang opsi **Public Bucket**.
   - Tambahkan kebijakan RLS storage: Izinkan `SELECT` untuk `anon` (publik) dan izinkan `INSERT`, `UPDATE`, `DELETE` untuk role `authenticated` (admin).

4. **Buat Akun Admin Usaha:**
   - Buka menu `Authentication -> Users`.
   - Klik *Add User* -> *Create User*. Masukkan email admin dan password yang aman untuk login ke dashboard pengelolaan toko.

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

     ➜  Local:   http://localhost:5173/
     ➜  Network: use --host to expose
     ➜  press h + enter to show help
   ```
3. **Buka di Browser:**
   Buka `http://localhost:5173` di peramban dan pastikan halaman memuat dengan font Plus Jakarta Sans dan warna latar belakang Warm Cream (`#FFF9F5`) tanpa error pada konsol browser.
4. **Verifikasi Kalkulator Modal:**
   - Klik tombol pesan pada produk Ready Stock: Pastikan box menampilkan "Total Pembayaran (Lunas 100%)" dan tidak menampilkan baris DP 20%.
   - Klik tombol pesan pada produk Pre-Order: Pastikan box menampilkan Total Estimasi, Minimal DP (20%), dan Sisa Pelunasan (80%).
