# Panduan Langkah Kerja Implementasi Mandiri (Step-by-Step Implementation Guide)
## Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)

Dokumen ini disusun sebagai panduan kerja sistematis, runtut, dan terstruktur bagi pengembang untuk mengimplementasikan seluruh kode aplikasi web **Shafina Craft** secara mandiri mulai dari konfigurasi backend Supabase, utilitas logika bisnis, komponen antarmuka publik (*landing page*), hingga portal *dashboard* admin.

Setiap berkas kode yang ditulis **WAJIB** mengikuti standar rekayasa:
1. **Bahasa Penamaan (Industry-Standard English Naming):** Seluruh variabel, fungsi, objek, berkas, dan folder 100% menggunakan Bahasa Inggris standar industri.
2. **Bahasa Komentar & Penjelasan (Beginner-Friendly Indonesian Comments):** Komentar di dalam kode 100% menggunakan Bahasa Indonesia bernomor urut langkah kerja yang runtut (`// Langkah 1: ...`, `// Langkah 2: ...`).
3. **Kebijakan Nol Emoji (Zero Emoji Policy):** Dilarang keras menggunakan karakter emoji Unicode di seluruh kode sumber dan UI. Semua representasi grafis wajib menggunakan ikon SVG resmi (`lucide-react` dan `react-icons`).
4. **Pendekatan Mobile-First:** Rancang kode UI mulai dari viewport ponsel (< 768px) dengan *unprefixed classes*, lalu tambahkan prefix `md:` untuk tablet (768px - 1023px) dan `lg:` / `xl:` untuk desktop (>= 1024px).
5. **Standarisasi Gerak Artisanal (Motion & AnimatePresence):** Komponen interaktif yang memiliki transisi buka-tutup (modal dialog, drawer keranjang, FAQ accordion, hero slider, dan banner alert) wajib mengadopsi pustaka `motion` (`motion/react`) dengan model fisika pegas lembut (`type: "spring", damping: 25, stiffness: 300`) serta `<AnimatePresence>` untuk transisi keluar (*exit animation*) yang mulus.

---

## Daftar Isi Panduan Implementasi

- [Fase 1: Konfigurasi Backend & Database Supabase](#fase-1-konfigurasi-backend--database-supabase)
  - [Langkah 1.1: Penyiapan Environment Variable (.env)](#langkah-11-penyiapan-environment-variable-env)
  - [Langkah 1.2: Eksekusi Skrip SQL DDL & RLS di Supabase](#langkah-12-eksekusi-skrip-sql-ddl--rls-di-supabase)
  - [Langkah 1.3: Pembuatan Storage Buckets](#langkah-13-pembuatan-storage-buckets)
  - [Langkah 1.4: Pembuatan Akun Admin Usaha](#langkah-14-pembuatan-akun-admin-usaha)
  - [Langkah 1.5: Inisialisasi Supabase Client](#langkah-15-inisialisasi-supabase-client)
  - [Langkah 1.6: Modul Kompresor Gambar Otomatis ke WebP](#langkah-16-modul-kompresor-gambar-otomatis-ke-webp)
  - [Langkah 1.7: Modul Storage Supabase](#langkah-17-modul-storage-supabase)
  - [Langkah 1.8: Layanan Query Produk](#langkah-18-layanan-query-produk)
  - [Langkah 1.9: Layanan Query Kategori Kriya Dinamis](#langkah-19-layanan-query-kategori-kriya-dinamis)
  - [Langkah 1.10: Layanan Query Testimoni](#langkah-110-layanan-query-testimoni)
  - [Langkah 1.11: Layanan Query FAQ](#langkah-111-layanan-query-faq)
  - [Langkah 1.12: Layanan Query Pengaturan Usaha](#langkah-112-layanan-query-pengaturan-usaha)
- [Fase 2: Utilitas Bisnis & Manajemen State (Context)](#fase-2-utilitas-bisnis--manajemen-state-context)
  - [Langkah 2.1: Model Data JSDoc & Konstanta Kategori](#langkah-21-model-data-jsdoc--konstanta-kategori)
  - [Langkah 2.2: Generator Pesan WhatsApp 3-Mode & Multi-Item](#langkah-22-generator-pesan-whatsapp-3-mode--multi-item)
  - [Langkah 2.3: Provider Keranjang Belanja Multi-Item (CartContext)](#langkah-23-provider-keranjang-belanja-multi-item-cartcontext)
- [Fase 3: Pembuatan Antarmuka Publik Multi-Page — Mobile-First](#fase-3-pembuatan-antarmuka-publik-multi-page--mobile-first)
  - [Langkah 3.1: Navigasi Header & Burger Menu Drawer](#langkah-31-navigasi-header--burger-menu-drawer)
  - [Langkah 3.2: Hero Section Responsif & Headline Fraunces Artisanal](#langkah-32-hero-section-responsif)
  - [Langkah 3.2.1: Seksi Cerita & Nilai Kriya (CraftsmanshipStorySection)](#langkah-321-seksi-cerita--nilai-kriya-craftsmanshipstorysection)
  - [Langkah 3.2.2: Seksi Cara Pemesanan Tab 2-Mode (HowToOrderSection)](#langkah-322-seksi-cara-pemesanan-tab-2-mode-howtoordersection)
  - [Langkah 3.2.3: Seksi Koleksi Pilihan Berharga Nyata (FeaturedProductsSection)](#langkah-323-seksi-koleksi-pilihan-berharga-nyata-featuredproductssection)
  - [Langkah 3.3: Seksi Showcase Kategori Pilihan (CategoryShowcaseSection)](#langkah-33-seksi-showcase-kategori-pilihan-categoryshowcasesection)
  - [Langkah 3.4: Seksi Pratinjau Dokumentasi Karya Studio (GalleryPreviewSection)](#langkah-34-seksi-pratinjau-dokumentasi-karya-studio-gallerypreviewsection)
  - [Langkah 3.5: Komponen Kartu Produk Hybrid (ProductCard)](#langkah-35-komponen-kartu-produk-hybrid-productcard)
  - [Langkah 3.6: Halaman Katalog Belanja Langsung (CatalogPage)](#langkah-36-halaman-katalog-belanja-langsung-catalogpage)
  - [Langkah 3.7: Halaman Galeri Portofolio Visual (GalleryPage)](#langkah-37-halaman-galeri-portofolio-visual-gallerypage)
  - [Langkah 3.8: Modal Pemesanan 2-Mode (OrderModal)](#langkah-38-modal-pemesanan-2-mode-ordermodal)
  - [Langkah 3.9: Modal Konsultasi Custom Bebas (CustomRequestModal)](#langkah-39-modal-konsultasi-custom-bebas-customrequestmodal)
  - [Langkah 3.10: Slide-Over Drawer Keranjang Belanja (CartDrawer)](#langkah-310-slide-over-drawer-keranjang-belanja-cartdrawer)
  - [Langkah 3.11: Seksi Ketentuan Transparan (TermsSection)](#langkah-311-seksi-ketentuan-transparan-termssection)
  - [Langkah 3.12: Seksi FAQ Accordion Dinamis (FaqSection)](#langkah-312-seksi-faq-accordion-dinamis-faqsection)
  - [Langkah 3.13: Seksi Carousel Testimoni Pelanggan (Testimonials)](#langkah-313-seksi-carousel-testimoni-pelanggan-testimonials)
  - [Langkah 3.14: Seksi Peta Google Maps Workshop (LocationMapSection)](#langkah-314-seksi-peta-google-maps-workshop-locationmapsection)
  - [Langkah 3.15: Footer Toko (Footer)](#langkah-315-footer-toko-footer)
  - [Langkah 3.16: Floating Action Button WhatsApp](#langkah-316-floating-action-button-whatsapp)
  - [Langkah 3.17: Halaman Beranda Publik (HomePage)](#langkah-317-halaman-beranda-publik-homepage)
  - [Langkah 3.18: Halaman Ketentuan & Panduan Pre-Order (TermsPage)](#langkah-318-halaman-ketentuan--panduan-pre-order-termspage)
  - [Langkah 3.19: Halaman Tentang Kami & Workshop Studio (AboutPage)](#langkah-319-halaman-tentang-kami--workshop-studio-aboutpage)
  - [Langkah 3.20: Komponen Navigasi ScrollToTop (ScrollToTop)](#langkah-320-komponen-navigasi-scrolltotop-scrolltotop)
- [Fase 4: Pembuatan Portal Admin — Mobile-First](#fase-4-pembuatan-portal-admin--mobile-first)
  - [Langkah 4.1: Proteksi Rute Admin (ProtectedRoute)](#langkah-41-proteksi-rute-admin-protectedroute)
  - [Langkah 4.2: Halaman Login Admin (AdminLoginPage)](#langkah-42-halaman-login-admin-adminloginpage)
  - [Langkah 4.3: Layout & Navigasi Admin (AdminLayout)](#langkah-43-layout--navigasi-admin-adminlayout)
  - [Langkah 4.4: Komponen Unggah Foto WebP (ImageUploader)](#langkah-44-komponen-unggah-foto-webp-imageuploader)
  - [Langkah 4.5: Manajemen Kategori Produk (AdminCategoriesPage & CategoryModal)](#langkah-45-manajemen-kategori-produk-admincategoriespage--categorymodal)
  - [Langkah 4.6: Manajemen Produk Admin (AdminProductsPage & ProductModal)](#langkah-46-manajemen-produk-admin-adminproductspage--productmodal)
  - [Langkah 4.7: Manajemen Testimoni Admin (AdminTestimonialsPage)](#langkah-47-manajemen-testimoni-admin-admintestimonialspage)
  - [Langkah 4.8: Manajemen FAQ Admin (AdminFaqsPage)](#langkah-48-manajemen-faq-admin-adminfaqspage)
  - [Langkah 4.9: Pengaturan Toko & Usaha (AdminSettingsPage)](#langkah-49-pengaturan-toko--usaha-adminsettingspage)
- [Fase 5: Routing Aplikasi & Titik Masuk](#fase-5-routing-aplikasi--titik-masuk)
  - [Langkah 5.1: Konfigurasi App.jsx](#langkah-51-konfigurasi-appjsx)
  - [Langkah 5.2: Verifikasi Titik Masuk main.jsx](#langkah-52-verifikasi-titik-masuk-mainjsx)
- [Fase 6: Pengujian Mandiri, Verifikasi & Checklist DoD](#fase-6-pengujian-mandiri-verifikasi--checklist-dod)

---

## Fase 1: Konfigurasi Backend & Database Supabase

### Langkah 1.1: Penyiapan Environment Variable (.env)
Buat berkas `.env` di direktori akar proyek:

```env
# Supabase Client Configuration (Shafina Craft)
VITE_SUPABASE_URL=https://proyek-anda.supabase.co
VITE_SUPABASE_ANON_KEY=kunci-anon-publik-anda

# Whitelist Email Pengelola Admin Toko (Pisahkan dengan koma)
VITE_ALLOWED_ADMIN_EMAILS=admin@shafinacraft.com,shafinacraft@gmail.com
```

> [!TIP]
> Nilai URL dan ANON KEY didapatkan dari dashboard Supabase Anda melalui menu **Project Settings -> API**.

---

### Langkah 1.2: Eksekusi Skrip SQL DDL & RLS di Supabase
Buka **SQL Editor** pada dashboard Supabase, buat query baru, lalu jalankan skrip berikut secara utuh:

```sql
-- 1. Tabel Produk Kriya (products)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('souvenir', 'accessories', 'crochet')),
    price NUMERIC(12, 2) NOT NULL DEFAULT 0,
    is_starting_price BOOLEAN NOT NULL DEFAULT false,
    status VARCHAR(20) NOT NULL DEFAULT 'ready' CHECK (status IN ('ready', 'po')),
    po_duration_days INTEGER NOT NULL DEFAULT 0,
    image_url TEXT,
    storage_path TEXT,
    description TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabel Testimoni / Ulasan Pelanggan (testimonials)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_name VARCHAR(100) NOT NULL,
    customer_city VARCHAR(100) DEFAULT 'Kota Padang',
    rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT NOT NULL,
    product_name VARCHAR(255),
    avatar_url TEXT,
    avatar_storage_path TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Tabel Tanya Jawab Umum (faqs)
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Tabel Pengaturan Usaha (business_settings)
CREATE TABLE IF NOT EXISTS public.business_settings (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'default',
    brand_name VARCHAR(100) NOT NULL DEFAULT 'Shafina Craft',
    navbar_subtitle VARCHAR(255) DEFAULT 'Kriya & Rajutan Padang',
    description TEXT DEFAULT 'UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang.',
    logo_url TEXT,
    whatsapp_number VARCHAR(20) NOT NULL DEFAULT '6281234567890',
    full_address TEXT NOT NULL DEFAULT 'Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Kec. Koto Tangah, Kota Padang, Sumatera Barat 25176',
    city VARCHAR(50) NOT NULL DEFAULT 'Kota Padang',
    google_maps_url TEXT DEFAULT 'https://maps.google.com/?q=-0.9254,100.3652',
    google_maps_embed_url TEXT DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.314275138243!2d100.3652!3d-0.9254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTUnMzEuNCJTIDEwMMKwMjEnNTQuNyJF!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
    workshop_hours VARCHAR(100) DEFAULT 'Senin - Sabtu: 09.00 - 17.00 WIB',
    free_shipping_coverage VARCHAR(100) DEFAULT 'Wilayah Kota Padang',
    supported_couriers TEXT[] DEFAULT ARRAY['JNE', 'J&T', 'SiCepat'],
    default_dp_percent SMALLINT NOT NULL DEFAULT 20,
    default_po_duration_crochet_days INTEGER NOT NULL DEFAULT 30,
    default_po_duration_accessories_days INTEGER NOT NULL DEFAULT 14,
    default_po_duration_souvenir_days INTEGER NOT NULL DEFAULT 14,
    bank_accounts JSONB DEFAULT '[{"bankName": "Bank BCA", "accountNumber": "1234567890", "accountHolder": "Shafina Craft"}]'::jsonb,
    instagram_url VARCHAR(255) DEFAULT 'https://instagram.com/shafinacraft',
    tiktok_url VARCHAR(255) DEFAULT 'https://tiktok.com/@shafinacraft',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Data Default Pengaturan Usaha
INSERT INTO public.business_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

-- Data Default FAQ
INSERT INTO public.faqs (question, answer, display_order, is_active) VALUES
('Berapa lama estimasi waktu pengerjaan untuk pesanan rajutan custom?', 'Pengerjaan rajutan handmade membutuhkan waktu standar 30 hari (1 bulan) karena dikerjakan manual secara teliti dan rapi. Untuk produk aksesoris atau souvenir kustom membutuhkan waktu 1-2 minggu.', 1, true),
('Bagaimana ketentuan pembayaran Down Payment (DP) 20%?', 'Khusus pesanan Pre-Order (PO) dan kustomisasi, pembeli cukup membayar DP minimal 20% dari estimasi total belanja sebagai komitmen awal. Sisa pembayaran (80%) dilunasi setelah produk selesai dibuat dan siap dikirim.', 2, true),
('Apakah pengiriman di wilayah Kota Padang benar-benar Gratis Ongkir?', 'Benar! Untuk wilayah Kota Padang kami menyediakan Gratis Ongkir (Free Shipping) yang diantar langsung ke alamat Anda, atau Anda juga dapat memilih opsi ambil sendiri ke workshop fisik kami di Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Padang.', 3, true),
('Bisakah saya memesan model rajutan kustom dari Pinterest atau Instagram?', 'Tentu bisa! Anda dapat menggunakan fitur Konsultasi Desain Custom dengan mengunggah foto referensi model dari galeri perangkat Anda. Admin kami akan mengonfirmasi estimasi biaya dan waktu pengerjaan via WhatsApp.', 4, true)
ON CONFLICT DO NOTHING;

-- AKTIFKAN ROW LEVEL SECURITY (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;

-- Kebijakan RLS: Publik hanya dapat membaca data yang aktif/tampil
CREATE POLICY "Public Read Products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public Read Testimonials" ON public.testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read FAQs" ON public.faqs FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Business Settings" ON public.business_settings FOR SELECT USING (true);

-- Kebijakan RLS: Admin terautentikasi memiliki akses penuh (CRUD)
CREATE POLICY "Admin Full Access Products" ON public.products FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Testimonials" ON public.testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access FAQs" ON public.faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Settings" ON public.business_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Pembeli boleh mengirim ulasan, tetapi hanya berstatus menunggu moderasi
CREATE POLICY "Public Submit Pending Review" ON public.testimonials FOR INSERT TO anon WITH CHECK (is_active = false AND is_featured = false);

-- Hak Akses Skema & Tabel (GRANT Privileges)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT INSERT ON public.testimonials TO anon; -- Khusus ulasan mandiri pembeli
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated;

-- 5. Pembuatan Public Storage Buckets Otomatis
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('products', 'products', true),
    ('testimonials', 'testimonials', true),
    ('custom-references', 'custom-references', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 6. Kebijakan RLS Storage Objects
CREATE POLICY "Public Read Storage Objects" ON storage.objects
    FOR SELECT USING (bucket_id IN ('products', 'testimonials', 'custom-references'));

CREATE POLICY "Admin Full Access Storage Objects" ON storage.objects
    FOR ALL TO authenticated
    USING (bucket_id IN ('products', 'testimonials', 'custom-references'))
    WITH CHECK (bucket_id IN ('products', 'testimonials', 'custom-references'));

CREATE POLICY "Public Upload Custom References Storage" ON storage.objects
    FOR INSERT TO anon
    WITH CHECK (bucket_id = 'custom-references');

CREATE POLICY "Public Upload Customer Review Photos" ON storage.objects
    FOR INSERT TO anon
    WITH CHECK (bucket_id = 'testimonials' AND (storage.foldername(name))[1] = 'customer-reviews');
```

> [!TIP]
> Seluruh skrip SQL di atas juga telah tersedia secara utuh dalam berkas khusus [supabase/schema.sql](../supabase/schema.sql) sehingga Anda cukup menyalin isi berkas tersebut ke SQL Editor Supabase untuk membuat tabel dan storage buckets secara otomatis dalam satu kali klik.

---

### Langkah 1.3: Pembuatan Storage Buckets
Jika skrip SQL pada Langkah 1.2 di atas telah dijalankan, ketiga bucket publik (`products`, `testimonials`, `custom-references`) beserta kebijakan keamanannya **sudah otomatis terbuat**. Anda dapat memverifikasinya melalui menu **Storage** pada dashboard Supabase.

---

### Langkah 1.4: Pembuatan Akun Admin Usaha & Konfigurasi Google Cloud Console OAuth 2.0

Sistem Shafina Craft menerapkan autentikasi ganda untuk pengelola toko: Google OAuth 2.0 Single Sign-On (metode utama yang cepat dan aman) dan Email/Password (metode cadangan/fallback).

#### A. Pembuatan Akun Email & Password (Metode Cadangan):
1. Buka dashboard Supabase Anda (`https://supabase.com/dashboard/project/ttqozyffhcsjaomdqjxp`).
2. Masuk ke menu **Authentication -> Users**.
3. Klik tombol **Add User** lalu pilih **Create User**.
4. Masukkan alamat email admin resmi (misal: `shafinacraftpadang@gmail.com`) dan kata sandi yang kuat.
5. Klik **Create User**. Akun ini siap digunakan untuk login manual via form fallback.

#### B. Konfigurasi Google Cloud Console (Single Sign-On OAuth 2.0):
1. Kunjungi [Google Cloud Console](https://console.cloud.google.com/) dan buat project baru (contoh nama: `shafina-craft-auth`).
2. Buka menu **APIs & Services -> OAuth consent screen**:
   - Pilih jenis pengguna: **External**, lalu klik **Create**.
   - Isi form data aplikasi:
     - **App name:** `Shafina Craft`
     - **User support email:** Alamat email pengelola (misal: `shafinacraftpadang@gmail.com`)
     - **Developer contact information:** Alamat email pengelola
   - Klik **Save and Continue** melewati langkah Scopes dan Test Users hingga selesai.
3. Buka menu **APIs & Services -> Credentials**:
   - Klik **Create Credentials** di bagian atas -> pilih **OAuth client ID**.
   - Pilih Application type: **Web application**.
   - Masukkan nama Client: `Shafina Craft Web Client`.
   - Pada seksi **Authorized redirect URIs**, klik **Add URI** dan masukkan URL callback Supabase Anda:
     `https://ttqozyffhcsjaomdqjxp.supabase.co/auth/v1/callback`
     *(Format umum: `https://<your-project-id>.supabase.co/auth/v1/callback`)*
   - Klik **Create**.
4. Salin dan simpan nilai **Client ID** dan **Client Secret** yang muncul pada dialog konfirmasi.

#### C. Pengaktifan Provider Google di Dashboard Supabase:
1. Kembali ke dashboard Supabase pada proyek Anda.
2. Buka menu **Authentication -> Providers** di sidebar kiri, lalu cari dan klik **Google**.
3. Aktifkan toggle **Enable Google provider**.
4. Tempelkan nilai **Client ID** dan **Client Secret** yang diperoleh dari Google Cloud Console pada langkah B.
5. Klik tombol **Save** untuk menyimpan konfigurasi provider.
6. Buka menu **Authentication -> URL Configuration** di sidebar:
   - Pada kolom **Site URL**, masukkan URL dasar aplikasi Anda:
     - Untuk pengembangan lokal: `http://localhost:5173`
     - Untuk produksi (Vercel): `https://shafina-craft.vercel.app`
   - Pada seksi **Redirect URLs**, tambahkan URL pengalihan halaman dashboard admin:
     - `http://localhost:5173/admin`
     - `https://shafina-craft.vercel.app/admin`
   - Klik tombol **Save changes**.

#### D. Penyiapan Whitelist Email Pengelola pada `.env`:
Agar hanya pemilik toko yang dapat mengakses dashboard (meskipun sembarang akun Google dapat login ke Supabase Auth), sistem memfilter email via variabel `VITE_ALLOWED_ADMIN_EMAILS` di berkas `.env`:

```env
# Whitelist Email Pengelola Admin Toko (Pisahkan dengan koma jika lebih dari satu)
VITE_ALLOWED_ADMIN_EMAILS=shafinacraftpadang@gmail.com
```

---

### Langkah 1.5: Inisialisasi Supabase Client
Buat berkas `src/lib/supabase/client.js`:

```javascript
import { createClient } from "@supabase/supabase-js";

// Langkah 1: Ambil URL dan Kunci Anonim dari Environment Variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Langkah 2: Validasi keberadaan kredensial sebelum inisialisasi
if (!supabaseUrl || !supabaseAnonKey) {
  console.error("[supabaseClient] Kredensial VITE_SUPABASE_URL atau VITE_SUPABASE_ANON_KEY belum dikonfigurasi di file .env");
}

// Langkah 3: Inisialisasi klien Supabase tunggal (singleton)
export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "", {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
```

---

### Langkah 1.6: Layanan Autentikasi Pengelola & Whitelist (auth.js)
Buat berkas `src/lib/supabase/auth.js` untuk mengelola alur login ganda (Email/Password & Google OAuth) serta validasi email whitelist:

```javascript
import { supabase } from "./client";

// Langkah 1: Memeriksa apakah email pengguna termasuk dalam daftar whitelist pengelola resmi toko
export function isEmailAllowed(email) {
  try {
    if (!email) return false;
    const rawAllowed = import.meta.env.VITE_ALLOWED_ADMIN_EMAILS || "";
    const allowedList = rawAllowed
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    // Jika whitelist kosong di mode pengembangan, izinkan untuk kemudahan setup awal
    if (allowedList.length === 0 && import.meta.env.DEV) {
      console.warn("[auth] Whitelist VITE_ALLOWED_ADMIN_EMAILS kosong. Mengizinkan login di mode DEV.");
      return true;
    }

    return allowedList.includes(email.trim().toLowerCase());
  } catch (error) {
    console.error("[isEmailAllowed] Kendala saat validasi whitelist email:", error);
    return false;
  }
}

// Langkah 2: Masuk menggunakan Google OAuth 2.0 Single Sign-On
export async function signInWithGoogle() {
  try {
    const redirectUrl = `${window.location.origin}/admin`;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: redirectUrl,
        queryParams: {
          // "select_account": pemilik cukup memilih akun tanpa layar persetujuan berulang
          prompt: "select_account",
        },
      },
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[signInWithGoogle] Kendala login Google OAuth:", {
      message: error?.message,
      stack: error?.stack,
    });
    throw new Error("Maaf, terjadi kendala saat menghubungkan ke akun Google. Silakan coba kembali.");
  }
}

// Langkah 3: Masuk menggunakan Email & Kata Sandi (Fallback)
export async function signInWithPassword(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[signInWithPassword] Kendala login kredensial:", {
      message: error?.message,
    });
    throw new Error("Email atau kata sandi yang Anda masukkan belum sesuai. Silakan periksa kembali.");
  }
}

// Langkah 4: Keluar dari sesi dashboard admin
export async function signOutAdmin() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error("[signOutAdmin] Kendala sign out:", error);
    throw new Error("Gagal mengakhiri sesi login.");
  }
}

// Langkah 5: Mendapatkan sesi login aktif saat ini
export async function getCurrentSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}
```

---

### Langkah 1.7: Modul Kompresor Gambar Otomatis ke WebP
Buat berkas `src/lib/utils/imageCompressor.js`:

```javascript
// Langkah 1: Fungsi kompresi dan konversi otomatis file gambar ke format WebP di sisi browser
export async function compressImageToWebp(file, options = {}) {
  const { maxWidth = 1200, maxHeight = 1200, quality = 0.85 } = options;

  return new Promise((resolve, reject) => {
    try {
      // Langkah 1.1: Validasi tipe file agar benar-benar file gambar
      if (!file.type.startsWith("image/")) {
        throw new Error("File yang dipilih bukan merupakan format gambar valid.");
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        const image = new Image();
        image.src = event.target?.result;

        image.onload = () => {
          // Langkah 1.2: Hitung rasio dimensi gambar agar tidak melebihi batas maksimal
          let width = image.width;
          let height = image.height;

          if (width > maxWidth || height > maxHeight) {
            if (width > height) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          // Langkah 1.3: Render ke HTML5 Canvas untuk konversi WebP
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext("2d");
          if (!context) {
            throw new Error("Gagal menginisialisasi canvas context browser.");
          }

          context.drawImage(image, 0, 0, width, height);

          // Langkah 1.4: Ekspor canvas ke blob WebP dengan tingkat kualitas yang ditentukan
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error("Gagal mengompresi gambar ke format WebP."));
                return;
              }

              // Langkah 1.5: Buat File baru dengan ekstensi .webp
              const originalBaseName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
              const convertedFile = new File([blob], `${originalBaseName}.webp`, {
                type: "image/webp",
                lastModified: Date.now(),
              });

              resolve({
                file: convertedFile,
                previewUrl: URL.createObjectURL(blob),
                originalSizeKb: Math.round(file.size / 1024),
                compressedSizeKb: Math.round(convertedFile.size / 1024),
              });
            },
            "image/webp",
            quality
          );
        };

        image.onerror = (err) => reject(new Error("Gagal memuat elemen gambar untuk kompresi."));
      };

      reader.onerror = (err) => reject(new Error("Gagal membaca file gambar dari perangkat."));
    } catch (error) {
      console.error("[compressImageToWebp] Error kompresi gambar:", error);
      reject(error);
    }
  });
}
```

---

### Langkah 1.7: Modul Storage Supabase
Buat berkas `src/lib/supabase/storage.js`:

```javascript
import { supabase } from "./client";
import { compressImageToWebp } from "../utils/imageCompressor";

// Langkah 1: Fungsi unggah gambar yang otomatis mengompresi ke WebP sebelum dikirim ke Supabase
export async function uploadImageToStorage(file, bucketName = "products", folder = "items") {
  try {
    // Langkah 1.1: Kompresi gambar ke WebP terlebih dahulu
    const { file: webpFile } = await compressImageToWebp(file);

    // Langkah 1.2: Buat nama file unik berbasis timestamp acak
    const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.webp`;
    const storagePath = `${folder}/${uniqueFileName}`;

    // Langkah 1.3: Unggah file ke bucket Supabase Storage
    const { data, error } = await supabase.storage.from(bucketName).upload(storagePath, webpFile, {
      contentType: "image/webp",
      upsert: false,
    });

    if (error) throw error;

    // Langkah 1.4: Dapatkan URL publik file gambar
    const { data: publicUrlData } = supabase.storage.from(bucketName).getPublicUrl(storagePath);

    return {
      publicUrl: publicUrlData.publicUrl,
      storagePath,
    };
  } catch (error) {
    console.error(`[uploadImageToStorage] Gagal mengunggah gambar ke bucket ${bucketName}:`, error);
    throw new Error("Gagal mengunggah foto. Pastikan ukuran file sesuai dan coba kembali.");
  }
}

// Langkah 2: Fungsi hapus gambar dari storage berdasarkan path
export async function deleteImageFromStorage(bucketName, storagePath) {
  try {
    if (!storagePath) return;
    const { error } = await supabase.storage.from(bucketName).remove([storagePath]);
    if (error) throw error;
  } catch (error) {
    console.error(`[deleteImageFromStorage] Gagal menghapus file ${storagePath}:`, error);
  }
}
```

---

### Langkah 1.8: Layanan Query Produk
Buat berkas `src/lib/supabase/products.js`:

```javascript
import { supabase } from "./client";

// Langkah 1: Ambil seluruh daftar produk untuk katalog publik dan admin
export async function getProducts(options = {}) {
  try {
    let query = supabase.from("products").select("*").order("created_at", { ascending: false });

    if (options.category && options.category !== "all") {
      query = query.eq("category", options.category);
    }
    if (options.status && options.status !== "all") {
      query = query.eq("status", options.status);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("[getProducts] Error mengambil produk:", error);
    throw new Error("Maaf, terjadi kendala saat memuat katalog produk.");
  }
}

// Langkah 2: Tambah produk baru (Admin)
export async function addProduct(productPayload) {
  try {
    const { data, error } = await supabase.from("products").insert([productPayload]).select().single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[addProduct] Error menambahkan produk:", error);
    throw new Error("Gagal menyimpan produk baru. Silakan periksa isian data Anda.");
  }
}

// Langkah 3: Update produk yang sudah ada (Admin)
export async function updateProduct(productId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("products")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", productId)
      .select()
      .single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateProduct] Error memperbarui produk:", error);
    throw new Error("Gagal memperbarui data produk.");
  }
}

// Langkah 4: Hapus produk dari database (Admin)
export async function deleteProduct(productId) {
  try {
    const { error } = await supabase.from("products").delete().eq("id", productId);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteProduct] Error menghapus produk:", error);
    throw new Error("Gagal menghapus produk.");
  }
}
```

---

### Langkah 1.9: Layanan Query Testimoni
Buat berkas `src/lib/supabase/testimonials.js`:

```javascript
import { supabase } from "./client";

// Langkah 1: Ambil daftar ulasan pelanggan untuk landing page (hanya yang aktif) atau admin (semua)
export async function getTestimonials(onlyActive = true) {
  try {
    let query = supabase.from("testimonials").select("*").order("created_at", { ascending: false });

    if (onlyActive) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("[getTestimonials] Error mengambil testimoni:", error);
    throw new Error("Maaf, terjadi kendala saat memuat ulasan pelanggan.");
  }
}

// Langkah 2: Tambah testimoni baru (Admin)
export async function addTestimonial(testimonialPayload) {
  try {
    const { data, error } = await supabase.from("testimonials").insert([testimonialPayload]).select().single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[addTestimonial] Error menambah testimoni:", error);
    throw new Error("Gagal menambahkan ulasan pelanggan.");
  }
}

// Langkah 3: Update ulasan testimoni (Admin)
export async function updateTestimonial(testimonialId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("testimonials")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", testimonialId)
      .select()
      .single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateTestimonial] Error memperbarui testimoni:", error);
    throw new Error("Gagal memperbarui ulasan pelanggan.");
  }
}

// Langkah 4: Hapus ulasan testimoni (Admin)
export async function deleteTestimonial(testimonialId) {
  try {
    const { error } = await supabase.from("testimonials").delete().eq("id", testimonialId);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteTestimonial] Error menghapus testimoni:", error);
    throw new Error("Gagal menghapus ulasan pelanggan.");
  }
}
```

---

### Langkah 1.10: Layanan Query FAQ
Buat berkas `src/lib/supabase/faqs.js`:

```javascript
import { supabase } from "./client";

// Langkah 1: Ambil daftar FAQ terurut berdasarkan nomor urut tampil
export async function getFaqs(onlyActive = true) {
  try {
    let query = supabase.from("faqs").select("*").order("display_order", { ascending: true });

    if (onlyActive) {
      query = query.eq("is_active", true);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("[getFaqs] Error mengambil FAQ:", error);
    throw new Error("Maaf, terjadi kendala saat memuat daftar pertanyaan FAQ.");
  }
}

// Langkah 2: Tambah pertanyaan FAQ baru (Admin)
export async function addFaq(faqPayload) {
  try {
    const { data, error } = await supabase.from("faqs").insert([faqPayload]).select().single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[addFaq] Error menambahkan FAQ:", error);
    throw new Error("Gagal menambahkan pertanyaan FAQ baru.");
  }
}

// Langkah 3: Update pertanyaan FAQ (Admin)
export async function updateFaq(faqId, updatedFields) {
  try {
    const { data, error } = await supabase
      .from("faqs")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", faqId)
      .select()
      .single();
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateFaq] Error memperbarui FAQ:", error);
    throw new Error("Gagal memperbarui pertanyaan FAQ.");
  }
}

// Langkah 4: Hapus pertanyaan FAQ (Admin)
export async function deleteFaq(faqId) {
  try {
    const { error } = await supabase.from("faqs").delete().eq("id", faqId);
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("[deleteFaq] Error menghapus FAQ:", error);
    throw new Error("Gagal menghapus pertanyaan FAQ.");
  }
}
```

---

### Langkah 1.11: Layanan Query Pengaturan Usaha
Buat berkas `src/lib/supabase/settings.js`:

```javascript
import { supabase } from "./client";

// Langkah 1: Ambil data pengaturan usaha Shafina Craft
export async function getBusinessSettings() {
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .eq("id", "default")
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[getBusinessSettings] Error mengambil pengaturan toko:", error);
    throw new Error("Maaf, terjadi kendala saat memuat pengaturan usaha.");
  }
}

// Langkah 2: Perbarui pengaturan usaha (Admin)
export async function updateBusinessSettings(updatedFields) {
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .update({ ...updatedFields, updated_at: new Date().toISOString() })
      .eq("id", "default")
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("[updateBusinessSettings] Error memperbarui pengaturan toko:", error);
    throw new Error("Gagal memperbarui pengaturan usaha.");
  }
}
```

---

## Fase 2: Utilitas Bisnis & Manajemen State (Context)

### Langkah 2.1: Model Data JSDoc & Konstanta Kategori
Periksa berkas `src/constants/categories.js`:

```javascript
// Langkah 1: Daftar kategori kriya dan rajutan Shafina Craft
export const CATEGORIES = [
  { id: "all", label: "Semua Kategori" },
  { id: "crochet", label: "Rajutan" },
  { id: "accessories", label: "Aksesoris" },
  { id: "souvenir", label: "Souvenir" },
];

// Langkah 2: Opsi filter status stok etalase
export const STATUS_FILTERS = [
  { id: "all", label: "Semua Tipe" },
  { id: "ready", label: "Ready Stock" },
  { id: "po", label: "Pre-Order (PO)" },
];
```

Buat berkas `src/constants/models.js` untuk dokumentasi JSDoc model data utama (seperti yang tercantum pada [docs/INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)).

---

### Langkah 2.2: Generator Pesan WhatsApp 3-Mode & Multi-Item
Buat berkas `src/lib/utils/whatsapp.js`:

```javascript
// Langkah 1: Fungsi utilitas pemformat mata uang Rupiah
export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Langkah 2: Generator Pesan WhatsApp Tunggal (Single Item)
export function generateSingleOrderWhatsappUrl(phone, orderData) {
  const {
    productName,
    orderQuantity,
    unitPrice,
    orderType, // 'ready' | 'custom_catalog' | 'custom_free'
    customNotes,
    colorVariant,
    nameInitial,
    referenceImageUrl,
    shippingRegion, // 'padang' | 'outside_padang'
    padangDeliveryMethod, // 'delivery' | 'pickup'
    estimatedDuration,
  } = orderData;

  const totalAmount = unitPrice * orderQuantity;
  const isReady = orderType === "ready";
  const dpAmount = isReady ? 0 : Math.round(totalAmount * 0.2);
  const remainingAmount = isReady ? 0 : totalAmount - dpAmount;

  let message = `Halo Admin Shafina Craft, saya ingin memesan produk kriya berikut:\n\n`;
  message += `Detail Pesanan:\n`;
  message += `- Produk: ${productName}\n`;
  message += `- Jumlah: ${orderQuantity} pcs\n`;
  message += `- Harga Satuan: ${formatRupiah(unitPrice)}\n`;
  message += `- Total Harga: ${formatRupiah(totalAmount)}\n`;

  if (isReady) {
    message += `- Tipe: Ready Stock (Siap Kirim)\n`;
    message += `- Pembayaran: Lunas 100% (${formatRupiah(totalAmount)})\n`;
  } else {
    message += `- Tipe: Pre-Order (PO Kustom)\n`;
    if (estimatedDuration) message += `- Estimasi Pengerjaan: ~${estimatedDuration}\n`;
    if (colorVariant) message += `- Pilihan Warna: ${colorVariant}\n`;
    if (nameInitial) message += `- Inisial Bordir: ${nameInitial}\n`;
    if (customNotes) message += `- Catatan Khusus: ${customNotes}\n`;
    message += `- Skema Pembayaran: Wajib DP 20% (${formatRupiah(dpAmount)}) | Sisa Pelunasan: ${formatRupiah(remainingAmount)}\n`;
  }

  if (referenceImageUrl) {
    message += `- Foto Referensi Model: ${referenceImageUrl}\n`;
    message += `  (File foto asli juga saya lampirkan di chat ini)\n`;
  }

  message += `\nPengiriman:\n`;
  if (shippingRegion === "padang") {
    if (padangDeliveryMethod === "pickup") {
      message += `- Wilayah: Kota Padang (Ambil Sendiri di Workshop - alamat dari Pengaturan Usaha)\n`;
    } else {
      message += `- Wilayah: Kota Padang (Diantar ke Alamat - Gratis Ongkir)\n`;
    }
  } else {
    message += `- Wilayah: Luar Kota Padang (Ongkir ekspedisi ditanggung pembeli, mohon konfirmasi ongkir)\n`;
  }

  message += `\nMohon informasi ketersediaan dan nomor rekening untuk transfer. Terima kasih!`;

  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

// Langkah 3: Generator Pesan WhatsApp Keranjang Belanja Multi-Item
export function generateCartWhatsappUrl(phone, cartData) {
  const { items, summary, shippingRegion, padangDeliveryMethod } = cartData;

  let message = `Halo Admin Shafina Craft, saya ingin memesan beberapa produk kriya dalam keranjang belanja saya:\n\n`;
  message += `Daftar Produk:\n`;

  items.forEach((item, index) => {
    const isItemReady = item.status === "ready";
    message += `${index + 1}. ${item.name} (${item.quantity} pcs) - ${formatRupiah(item.price * item.quantity)}\n`;
    message += `   Status: ${isItemReady ? "Ready Stock" : "Pre-Order (PO)"}\n`;
    if (item.customNotes) message += `   Catatan: ${item.customNotes}\n`;
  });

  message += `\nRingkasan Pembayaran:\n`;
  message += `- Total Belanja: ${formatRupiah(summary.totalPrice)}\n`;
  if (summary.hasPoItems) {
    message += `- Total Porsi Ready Stock (Lunas): ${formatRupiah(summary.readyTotal)}\n`;
    message += `- Total Porsi Pre-Order: ${formatRupiah(summary.poTotal)}\n`;
    message += `- Minimal DP 20% PO: ${formatRupiah(summary.poDpAmount)}\n`;
    message += `- Total Transfer Awal: ${formatRupiah(summary.initialPaymentAmount)} (Lunas Ready + DP 20% PO)\n`;
    message += `- Sisa Pelunasan PO: ${formatRupiah(summary.poRemainingAmount)} (dibayar saat selesai sebelum dikirim)\n`;
  } else {
    message += `- Pembayaran: Lunas 100% (${formatRupiah(summary.totalPrice)})\n`;
  }

  message += `\nPengiriman:\n`;
  if (shippingRegion === "padang") {
    if (padangDeliveryMethod === "pickup") {
      message += `- Wilayah: Kota Padang (Ambil Sendiri di Workshop - alamat dari Pengaturan Usaha)\n`;
    } else {
      message += `- Wilayah: Kota Padang (Diantar ke Alamat - Gratis Ongkir)\n`;
    }
  } else {
    message += `- Wilayah: Luar Kota Padang (Ongkir ekspedisi ditanggung pembeli, mohon konfirmasi ongkir)\n`;
  }

  message += `\nMohon konfirmasi pesanan dan instruksi pembayaran rekening toko. Terima kasih!`;

  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
```

---

### Langkah 2.3: Provider Keranjang Belanja Multi-Item (CartContext)
Buat berkas `src/context/CartContext.jsx`:

```javascript
import { createContext, useContext, useState, useEffect } from "react";

// Langkah 1: Inisialisasi Context
const CartContext = createContext(null);

// Langkah 2: Buat CartProvider dengan persistensi localStorage
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("shafina_cart");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Langkah 2.1: Simpan ke localStorage setiap kali cartItems berubah
  useEffect(() => {
    try {
      localStorage.setItem("shafina_cart", JSON.stringify(cartItems));
    } catch (e) {
      console.error("[CartProvider] Gagal menyimpan keranjang ke localStorage:", e);
    }
  }, [cartItems]);

  // Langkah 2.2: Fungsi tambah item ke keranjang
  const addToCart = (product, quantity = 1, options = {}) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id && item.customNotes === (options.customNotes || "")
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          category: product.category,
          status: product.status,
          imageUrl: product.image_url,
          poDurationDays: product.po_duration_days,
          quantity,
          customNotes: options.customNotes || "",
          colorVariant: options.colorVariant || "",
          nameInitial: options.nameInitial || "",
        },
      ];
    });
    setIsCartOpen(true);
  };

  // Langkah 2.3: Fungsi ubah kuantitas
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Langkah 2.4: Fungsi hapus item
  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Langkah 2.5: Fungsi bersihkan keranjang
  const clearCart = () => setCartItems([]);

  // Langkah 2.6: Kalkulator Pintar Pembayaran Campuran (Mixed Cart)
  const calculateCartSummary = () => {
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const readyItems = cartItems.filter((item) => item.status === "ready");
    const poItems = cartItems.filter((item) => item.status === "po");

    const readyTotal = readyItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const poTotal = poItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const hasPoItems = poItems.length > 0;
    const poDpAmount = Math.round(poTotal * 0.2);
    const poRemainingAmount = poTotal - poDpAmount;

    // Total bayar di awal = Lunas Ready + DP 20% PO
    const initialPaymentAmount = readyTotal + poDpAmount;

    return {
      totalCount,
      totalPrice,
      readyTotal,
      poTotal,
      hasPoItems,
      poDpAmount,
      poRemainingAmount,
      initialPaymentAmount,
    };
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartSummary: calculateCartSummary(),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Langkah 3: Custom hook pemanggil context
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus digunakan di dalam CartProvider.");
  }
  return context;
}
```

---

## Fase 3: Pembuatan Antarmuka Publik (Landing Page) — Mobile-First

> [!IMPORTANT]
> Setiap komponen antarmuka publik harus dirancang dari resolusi **Mobile (< 768px)** terlebih dahulu menggunakan kelas Tailwind dasar tanpa prefix, baru kemudian ditambahkan prefix `md:` untuk **Tablet** dan `lg:` untuk **Desktop**. Pastikan **tidak ada badge dekoratif** di atas judul seksi.

### Ringkasan Urutan Pembuatan Komponen Landing Page:
1. `src/components/landing/Navbar.jsx` & `MobileDrawer.jsx`: Navigasi sticky proporsional (Opsi A), logo brand, 4 tautan utama (Beranda, Katalog, Galeri, Ketentuan & Lokasi), tombol konsultasi custom lembut di desktop, tombol tas keranjang dengan counter badge, dan burger menu mobile (bebas dari tombol WhatsApp duplikat di header karena sudah diwakili oleh Floating FAB melayang).
2. `src/components/landing/HeroSection.jsx`: Headline 3-tingkatan, CTA Jelajahi Katalog dan Konsultasi Custom, showcase foto produk 4:3.
3. `src/components/landing/ProductCard.jsx`: Kartu produk berasio 1:1, badge Ready Stock/PO, badge Terfavorit, serta Model Hybrid Adaptif (harga pasti/"Mulai dari Rp..." dengan tombol pesan & keranjang, atau badge "Harga Kustom Konsultasi" dengan tombol tanya pengrajin via WhatsApp).
4. `src/components/landing/CatalogSection.jsx`: Header seksi bersih (hanya H2 & deskripsi), kolom pencarian instan dengan ikon `<Search />`, pills filter scrollable horizontal pada mobile, dukungan mode katalog (`catalogMode`), dan grid produk adaptif (`grid-cols-2` mobile, `grid-cols-3` tablet, `grid-cols-4` desktop).
5. `src/components/landing/OrderModal.jsx`: Modal pemesanan 2-mode (Tab Ready Stock lunas 100% tanpa DP & Tab Kustomisasi PO DP 20%), pilihan lokasi Padang (antar alamat vs ambil workshop) vs Luar Padang, kalkulator dinamis, serta aksi checkout WhatsApp langsung atau tambah ke keranjang.
6. `src/components/landing/CustomRequestModal.jsx`: Modal konsultasi desain kustom bebas dengan tombol unggah foto referensi langsung dari galeri HP ke Supabase Storage bucket `custom-references`.
7. `src/components/landing/CartDrawer.jsx`: Slide-over drawer samping dengan daftar item belanja, tombol `-` / `+`, kalkulator porsi ready stock vs DP 20% PO, dan tombol checkout WhatsApp gabungan.
8. `src/components/landing/TermsSection.jsx`: 3 kartu edukasi transparan (DP 20% PO, Durasi Rajutan 1 bulan vs Aksesoris 1-2 minggu, dan Gratis Ongkir Padang).
9. `src/components/landing/FaqSection.jsx`: Accordion interaktif pertanyaan yang sering diajukan yang memuat data dinamis dari Supabase `faqs`.
10. `src/components/landing/Testimonials.jsx` & `CustomerReviewModal.jsx`: Interactive Slide Carousel ulasan dengan auto-play 4 detik, pause on hover/touch, swipe jempol, dan tombol formulir input ulasan mandiri customer (dropdown produk/ketik manual, kompresi foto WebP, status nonaktif pending moderasi admin).
11. `src/components/landing/LocationMapSection.jsx` & `HomeStudioSection.jsx`: Informasi workshop Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam dengan blok alamat interaktif klik langsung ke Google Maps, jam operasional, tombol rute Google Maps, dan tombol WhatsApp.
12. `src/components/landing/Footer.jsx`: Profil usaha kriya, tautan navigasi, tautan media sosial resmi, dan hak cipta.
13. `src/components/landing/FloatingWhatsapp.jsx`: Tombol melayang WhatsApp (`fixed bottom-5 right-5 z-40`) dengan animasi denyut mengambang lembut (`animate-float-pulse`), jeda saat kursor aktif, dan dukungan `motion-reduce`.
14. `src/pages/public/HomePage.jsx`: Halaman beranda utama bergaya Soft Artisanal berbasis Storytelling 7 Bab Kompak: Bab 1 Hero dengan foto karya asli di layar pertama ponsel (`HeroSection` + `StitchDivider`), Bab 2 Produk Terfavorit Berharga Nyata (`FeaturedProductsSection`), Bab 3 Ulasan & Kepuasan Pelanggan (`Testimonials`), Bab 4 Cara Pemesanan Tab 2-Mode (`HowToOrderSection`), Bab 5 Souvenir Acara & Pesanan Banyak (`EventOrderSection`), Bab 6 Tanya Jawab Ringkas (`HomeFaqSection`), dan Bab 7 Info Workshop Studio Padang (`HomeStudioSection`). Halaman memuat kategori & subkategori lalu memperkaya produk lewat `src/lib/utils/productMeta.js` (durasi PO subkategori -> produk -> kategori -> global, dan nama kategori asli), serta memakai `normalizeWhatsappNumber`/`buildWhatsappUrl`/`openWhatsappUrl` dari `whatsapp.js` tanpa nomor cadangan. Seksi redundan (Showcase Kategori, Cerita Filosofi, dan Pratinjau Galeri) dieliminasi untuk menghindari duplikasi dengan halaman `/katalog`, `/tentang`, dan `/galeri`.
15. `src/pages/public/CatalogPage.jsx`: Halaman katalog etalase belanja langsung dengan filter pills kategori & subkategori (counter dihitung dengan aturan pencocokan yang sama dengan filter), pencarian, filter status Ready/PO, dropdown urutan (Terbaru, Paling favorit, Harga termurah, Harga termahal), **grid 2 kolom di ponsel**, skeleton saat memuat, pesan gagal-muat dengan tombol Coba Lagi, dan satu blok penutup (Konsultasi Desain Custom, pesanan souvenir acara, Galeri). Seluruh kontrol minimal 44px.
16. `src/pages/public/GalleryPage.jsx`: Galeri berjudul "Galeri Karya" yang menggabungkan foto pesanan custom dari `gallery_items` (`getGalleryItems(true)` di `src/lib/supabase/gallery.js`, tampil lebih dulu dengan keterangan "Pesanan custom") dan seluruh foto produk katalog; bila tabel galeri belum dibuat, hanya foto katalog yang tampil. Setiap ubin dinormalkan ke `{ id, image_url, displayTitle, caption, category, category_name, po_duration_days, source }`. **Masonry Grid** (2 kolom HP, 3 Tablet, 4 Desktop) berisi ubin tombol berketerangan dengan tinggi minimum saat memuat, Lightbox layar penuh (gestur geser, panah 44px, keyboard, `useDialogA11y`), tombol "Pesan Model Ini" via WhatsApp dan "Lihat di Katalog".
17. `src/pages/public/TermsPage.jsx` & `TermsSection.jsx` & `FaqSection.jsx`: Halaman bacaan Ketentuan Pemesanan: alur pesanan 4 langkah, pembayaran (Ready lunas, PO DP 20%, keranjang campuran, contoh hitungan otomatis), tabel lama pengerjaan dari subkategori, pengiriman (alamat dari Pengaturan Usaha), souvenir acara, FAQ dinamis tanpa kartu bertumpuk, dan penutup bantuan WhatsApp.
18. `src/pages/public/AboutPage.jsx` & `LocationMapSection.jsx`: Halaman Tentang tanpa klaim tanggal/angka yang belum dikonfirmasi: cerita studio + kolase 3 foto karya asli, proses "Bagaimana satu karya dibuat" dan 3 nilai studio, workshop & peta yang membaca alamat/jam/Maps 100% dari Pengaturan Usaha (tanpa nilai cadangan di kode, dengan lapisan cadangan peta), serta ajakan penutup.
19. `src/components/common/ScrollToTop.jsx`: Komponen pemulihan posisi layar otomatis yang mereset scroll window ke `(0, 0)` secara instan setiap pergantian rute URL atau melakukan scroll halus ke target hash.

---

## Fase 4: Pembuatan Portal Admin — Mobile-First

Portal admin berada pada rute privat `/admin` dan tidak boleh memiliki tombol tautan dari navbar publik (akses langsung via URL).

### Ringkasan Urutan Pembuatan Portal Admin:
1. `src/components/admin/ProtectedRoute.jsx`: Komponen pemeriksa sesi login Supabase Auth dan validasi email whitelist (`isEmailAllowed`). Jika sesi kosong atau email tidak terdaftar, otomatis redirect ke `/admin/login` dengan pesan ramah.
2. `src/pages/admin/AdminLoginPage.jsx`: Form login admin ganda (tombol "Masuk dengan Google" menggunakan `FaGoogle` dengan `prompt: "select_account"`, divider "atau", serta input email & kata sandi). Pesan error memakai `role="alert"` dan membedakan sandi salah dari gangguan koneksi; akun email/password di luar whitelist langsung di-*sign out*. Tersedia petunjuk "Lupa kata sandi?".
3. `src/context/AdminToastContext.jsx`, `useAdminToast.js`, `src/components/admin/AdminDialog.jsx`, `ConfirmDialog.jsx`, `ReorderButtons.jsx`: Fondasi interaksi admin (toast + Urungkan, dialog bottom sheet dengan perlindungan "Buang perubahan?", konfirmasi hapus bernama, tombol urutan naik/turun 44px). Dibuat sebelum halaman CRUD agar semua halaman memakai pola yang sama.
4. `src/components/admin/AdminLayout.jsx`: Dibungkus `AdminToastProvider`; navigasi bawah ponsel (< 768px) hanya 4 tab: Produk, Galeri, Ulasan (badge jumlah menunggu), dan "Lainnya" yang membuka `src/components/admin/AdminMoreSheet.jsx` (Kategori, FAQ, Pengaturan, Lihat Etalase, Keluar; tab aktif bila halaman ada di dalamnya); header ponsel menampilkan nama halaman aktif, navigasi bertumpuk di tablet, dan sidebar di desktop.
5. `src/components/admin/ImageUploader.jsx`: Pemilih foto dari kamera/galeri HP dengan preview dan kompresi WebP otomatis; mengabari induk saat sedang mengunggah (`onUploadingChange`) agar tombol simpan terkunci. Penghapusan file dilakukan formulir induk lewat `src/lib/hooks/useImageCleanup.js` (foto lama dihapus setelah simpan berhasil, unggahan yang dibatalkan ikut dihapus) dan `deleteImageByPublicUrl` saat item dihapus.
6. `src/pages/admin/AdminProductsPage.jsx` & `ProductModal.jsx`: CRUD produk (harga dinamis, `hide_price`, sakelar Ready|PO langsung di daftar dengan toast Urungkan, Terfavorit, hapus dengan `ConfirmDialog`). Durasi PO hanya ditampilkan (dibaca via `resolvePoDurationDays`), tidak diketik.
7. `src/pages/admin/AdminTestimonialsPage.jsx` & `TestimonialModal.jsx`: Moderasi ulasan berbasis kartu: tab bawaan "Menunggu" bila ada ulasan baru, tombol "Setujui & Tampilkan" 44px, Unggulan/Sembunyikan dengan Urungkan; kota pembeli opsional tanpa isian otomatis.
8. `src/pages/admin/AdminFaqsPage.jsx` & `FaqModal.jsx`: FAQ berbasis kartu dengan `ReorderButtons` (urutan dinormalkan 1..n), penanda "Tampil di Beranda" untuk 3 FAQ aktif teratas, dan FAQ baru otomatis di urutan terakhir (`nextDisplayOrder = max + 1`).
9. `src/pages/admin/AdminSettingsPage.jsx`: Pengaturan 4-Tab yang membaca/menyimpan hanya ke server (`getBusinessSettingsForAdmin`, `updateBusinessSettings`), bar simpan menempel dengan status jujur, validasi nomor WhatsApp & tautan Google Maps, pilihan mode katalog (Campuran/Toko/Galeri), DP tetap 20% (hanya baca), foto slide Beranda dari katalog (`ProductPhotoPicker` + `copyImageToFolder`) atau unggah baru, label terlihat "Judul seksi"/"Deskripsi singkat" pada setiap seksi Beranda, lama pengerjaan PO per kategori yang dibaca dari `getCategories()` dan disimpan via `updateCategory()`, hasil simpan berupa toast `useAdminToast`, konfirmasi hapus slide/rekening, dan peringatan `beforeunload` saat ada perubahan belum disimpan.
10. `src/pages/admin/AdminGalleryPage.jsx`, `src/components/admin/GalleryItemModal.jsx` & `src/lib/supabase/gallery.js`: Menu "Galeri" (`/admin/gallery`) untuk foto pesanan custom: grid kartu, `ReorderButtons`, tampil/sembunyi + Urungkan, `ConfirmDialog` (file ikut dihapus), modal dengan unggah atau "Pilih dari Katalog" (`copyImageToFolder(url, "gallery")`), serta tombol "Pindahkan" untuk produk berpenanda lama `is_portfolio`. Jalankan `supabase/gallery-items.sql` lebih dulu.
11. `src/pages/admin/AdminCategoriesPage.jsx`, `CategoryModal.jsx` & `SubcategoryModal.jsx`: Tab "Kategori" dan "Jenis Produk" (subkategori multi-induk); slug otomatis via `src/lib/utils/slug.js`, urutan via `ReorderButtons`, pesan error database ramah via `src/lib/utils/dbErrorMessage.js`.

---

## Fase 5: Routing Aplikasi & Titik Masuk

### Langkah 5.1: Konfigurasi App.jsx
Perbarui `src/App.jsx` untuk mengintegrasikan React Router DOM, CartProvider, ScrollToTop, dan seluruh 5 rute publik:

```jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import ScrollToTop from "./components/common/ScrollToTop";
import HomePage from "./pages/public/HomePage";
import CatalogPage from "./pages/public/CatalogPage";
import GalleryPage from "./pages/public/GalleryPage";
import TermsPage from "./pages/public/TermsPage";
import AboutPage from "./pages/public/AboutPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminLayout from "./components/admin/AdminLayout";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminTestimonialsPage from "./pages/admin/AdminTestimonialsPage";
import AdminFaqsPage from "./pages/admin/AdminFaqsPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import ProtectedRoute from "./components/admin/ProtectedRoute";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* 5 Rute Publik Terdedikasi */}
          <Route path="/" element={<HomePage />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/ketentuan" element={<TermsPage />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/lokasi" element={<Navigate to="/tentang" replace />} />

          {/* Rute Login Admin Privat */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Rute Terproteksi Dashboard Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/products" replace />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
            <Route path="faqs" element={<AdminFaqsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          {/* Fallback ke Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
```

---

## Fase 6: Pengujian Mandiri, Verifikasi & Checklist DoD

Setelah menyelesaikan penulisan kode, lakukan pengujian mandiri menggunakan checklist berikut:

### 1. Pengujian Alur Bisnis:
- [ ] **Ready Stock:** Klik pesan produk Ready Stock -> Modal menampilkan total lunas 100% dan **TIDAK** ada baris DP 20% -> WhatsApp menghasilkan format lunas 100%.
- [ ] **Pre-Order (PO):** Klik pesan produk PO / Kustomisasi -> Modal menampilkan estimasi durasi kategori (Rajutan ~30 hari, Aksesoris ~14 hari), minimal DP 20%, dan sisa pelunasan 80% -> WhatsApp menghasilkan format rincian DP 20%.
- [ ] **Custom Bebas Desain:** Klik *"Konsultasi Desain Custom"* -> Unggah foto model Pinterest dari galeri -> File terunggah ke Supabase Storage bucket `custom-references` -> Link foto tersemat di draf pesan WhatsApp.
- [ ] **Keranjang Campuran (Mixed Cart):** Masukkan 1 barang Ready Stock dan 1 barang PO ke keranjang -> Drawer keranjang menghitung transfer awal = Lunas Ready + DP 20% PO -> WhatsApp merangkum seluruh daftar pesanan dalam 1 pesan.
- [ ] **Wilayah Pengiriman Padang:** Pilih Kota Padang -> Tersedia 2 opsi: "Diantar ke Alamat (Gratis Ongkir)" vs "Ambil Sendiri ke Workshop Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam".

### 2. Pengujian Tampilan Responsif (Mobile-First):
- [ ] **Mobile (< 768px):** Buka peramban pada mode Inspect Element (resolusi 360px - 414px). Periksa bahwa burger menu berfungsi membuka drawer navigasi cepat, tidak ada teks terpotong (*overflow*), touch target tombol minimal 44x44px, dan tombol WhatsApp melayang mudah dijangkau jempol.
- [ ] **Tablet (768px - 1023px):** Periksa bahwa navbar menampilkan tautan horizontal, katalog menampilkan 3 kolom produk, dan modal tampil di tengah layar (*centered dialog*).
- [ ] **Desktop (>= 1024px):** Periksa bahwa katalog menampilkan 4 kolom produk dan dashboard admin menampilkan fixed sidebar 260px.

### 3. Pengujian Fitur Tambahan & Admin:
- [ ] **Autentikasi Ganda Admin:**
  - Klik "Masuk dengan Google" menggunakan akun yang terdaftar di `VITE_ALLOWED_ADMIN_EMAILS` -> Berhasil masuk ke dashboard admin `/admin/products`.
  - Klik "Masuk dengan Google" menggunakan akun di luar daftar whitelist -> Sesi otomatis dibatalkan (*sign out*) dan muncul pesan penolakan ramah tanpa error teknis.
  - Login menggunakan formulir konvensional email dan kata sandi -> Berhasil masuk normal sebagai fallback.
- [ ] **Pencarian Cepat Katalog:** Ketik nama produk di search bar -> Etalase menyaring produk secara real-time tanpa reload.
- [ ] **FAQ Accordion:** Klik pertanyaan FAQ -> Jawaban terbuka dengan transisi halus -> Coba edit/tambah FAQ via admin `/admin/faqs` dan pastikan langsung terupdate di landing page.
- [ ] **Carousel Testimoni:** Ulasan bergeser otomatis setiap 4 detik -> Menjeda saat mouse di atas kartu -> Swipe jempol berfungsi di mobile.
- [ ] **Peta Workshop Padang:** Frame peta Google Maps termuat responsif dan tombol salin alamat menampilkan konfirmasi "Tersalin!".
- [ ] **Kelancaran Gerak & Efek Denyut WhatsApp:** Tombol melayang WhatsApp berdenyut mengambang lembut setiap 3.5 detik (`animate-float-pulse`), menjeda saat di-hover, dan seluruh animasi otomatis nonaktif saat mode sistem `prefers-reduced-motion` aktif.

### 4. Standar Kode & Disiplin:
- [ ] **Zero Emoji:** Pastikan tidak ada karakter emoji Unicode di kode sumber dan UI.
- [ ] **Bahasa Penamaan:** Seluruh variabel, fungsi, berkas, dan folder menggunakan Bahasa Inggris standar industri.
- [ ] **Komentar Edukatif:** Komentar kode menggunakan Bahasa Indonesia komunikatif bernomor langkah.
- [ ] **Build Check:** Jalankan perintah `npm run build` di terminal untuk memastikan tidak ada kesalahan kompilasi sebelum deploy.
- [ ] **Keep-Alive Database (Vercel Cron):** Setelah deploy produksi, isi `CRON_SECRET` di Vercel Dashboard, lalu buka Settings > Cron Jobs dan klik "Run" pada `/api/keep-alive` -> Log menampilkan status 200 `{"ok":true}`. Membuka `/api/keep-alive` di browser tanpa kunci -> 401 "Akses ditolak.".
