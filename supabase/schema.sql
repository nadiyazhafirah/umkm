-- ============================================================================
-- MASTER SKEMA DDL, KONFIGURASI TABEL, DAN ROW LEVEL SECURITY (RLS) SUPABASE
-- Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)
-- Deskripsi: Berkas DDL murni untuk menyiapkan struktur tabel relasional,
--            nilai default yang dapat disesuaikan via admin dashboard,
--            kebijakan keamanan RLS, hak akses skema, dan storage buckets.
--
-- Catatan:
-- Berkas ini TIDAK mengandung data contoh/seed.
-- Jika ingin mengisi data awal setelah menjalankan berkas ini,
-- silakan jalankan berkas terpisah: supabase/seed.sql
-- ============================================================================

-- Langkah 0: Ekstensi Kriptografi untuk UUID Generator
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- LANGKAH 1: STRUKTUR TABEL RELASIONAL (DDL)
-- ----------------------------------------------------------------------------

-- 1.1. Tabel Kategori Utama (categories)
CREATE TABLE IF NOT EXISTS public.categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    default_po_days INTEGER,
    default_po_text VARCHAR(100),
    cover_image_url TEXT,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.2. Tabel Subkategori Multi-Induk (subcategories)
CREATE TABLE IF NOT EXISTS public.subcategories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_ids TEXT[] NOT NULL DEFAULT '{}',
    po_duration_days INTEGER NOT NULL DEFAULT 14,
    po_duration_text VARCHAR(100),
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Penyesuaian skema jika tabel subkategori sudah ada sebelumnya (Idempotent Migration)
ALTER TABLE public.subcategories 
ADD COLUMN IF NOT EXISTS po_duration_days INTEGER NOT NULL DEFAULT 14,
ADD COLUMN IF NOT EXISTS po_duration_text VARCHAR(100);

-- 1.3. Tabel Produk Kriya & Rajutan (products)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    subcategory VARCHAR(50),
    price NUMERIC(12, 2) NOT NULL DEFAULT 0,
    is_starting_price BOOLEAN NOT NULL DEFAULT false,
    hide_price BOOLEAN NOT NULL DEFAULT false,
    status VARCHAR(20) NOT NULL DEFAULT 'ready' CHECK (status IN ('ready', 'po')),
    po_duration_days INTEGER NOT NULL DEFAULT 0,
    image_url TEXT,
    storage_path TEXT,
    description TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    is_portfolio BOOLEAN NOT NULL DEFAULT false,
    portfolio_caption VARCHAR(120),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.3.1. Migrasi untuk database yang sudah berjalan: penanda portofolio galeri
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS is_portfolio BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS portfolio_caption VARCHAR(120);

-- 1.4. Tabel Testimoni & Ulasan Pelanggan (testimonials)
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

-- 1.5. Tabel Tanya Jawab Umum (faqs)
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.5.1. Tabel Galeri Pesanan Custom (gallery_items)
-- Foto hasil pesanan custom yang TIDAK dijual di katalog; dikelola di AdminGalleryPage.jsx
CREATE TABLE IF NOT EXISTS public.gallery_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_url TEXT NOT NULL,
    title VARCHAR(120) NOT NULL,
    caption TEXT,
    category_id VARCHAR(50) REFERENCES public.categories(id) ON DELETE SET NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.6. Tabel Pengaturan Usaha & Landing Page Terpadu (business_settings)
-- Mendukung seluruh konfigurasi 4-Tab pada AdminSettingsPage.jsx
CREATE TABLE IF NOT EXISTS public.business_settings (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'default',

    -- Tab 1: Hero & Tampilan Seksi Beranda
    hero_headline TEXT DEFAULT 'Setiap Simpul Dirajut dengan Hati, Menemani Setiap Cerita',
    hero_subtitle TEXT DEFAULT 'Shafina Craft menghadirkan karya kriya dan rajutan handmade berkualitas tinggi khas Kota Padang. Tersedia koleksi siap kirim dengan harga pasti serta layanan pesanan custom warna benang, bordir inisial nama, hingga souvenir acara istimewa dengan komitmen DP 20% yang transparan.',
    hero_cta_primary VARCHAR(100) DEFAULT 'Jelajahi Koleksi',
    hero_cta_secondary VARCHAR(100) DEFAULT 'Konsultasi Desain Custom',
    hero_slides JSONB DEFAULT '[]'::jsonb,
    featured_title VARCHAR(255) DEFAULT 'Koleksi Pilihan Terfavorit',
    featured_subtitle TEXT DEFAULT 'Jelajahi karya rajutan dan aksesoris kriya paling digemari. Tersedia pilihan siap kirim berharga pasti maupun kustomisasi warna dan nama.',
    testimonials_title VARCHAR(255) DEFAULT 'Cerita & Kepuasan Pelanggan',
    testimonials_subtitle TEXT DEFAULT 'Ulasan jujur dari para pecinta kriya rajutan dan pemesan souvenir kustom Shafina Craft.',
    how_to_order_title VARCHAR(255) DEFAULT 'Cara Pemesanan & Alur Kustomisasi',
    how_to_order_subtitle TEXT DEFAULT 'Pilih jalur pemesanan yang paling sesuai dengan kebutuhan Anda: beli cepat karya siap kirim atau pesan rajutan custom sesuai imajinasi Anda.',
    faq_title VARCHAR(255) DEFAULT 'Pertanyaan yang Sering Diajukan',
    faq_subtitle TEXT DEFAULT 'Jawaban cepat seputar komitmen DP minimal 20%, estimasi waktu pembuatan rajutan rapi, serta fasilitas gratis ongkir wilayah Padang.',
    studio_section_title VARCHAR(255) DEFAULT 'Kunjungi Studio Kami di Kota Padang',
    studio_section_subtitle TEXT DEFAULT 'Melihat langsung sampel serat benang rajut, berdiskusi mengenai souvenir pernikahan, atau mengambil pesanan secara mandiri tanpa biaya kirim.',

    -- Tab 2: Navbar & Footer
    brand_name VARCHAR(100) NOT NULL DEFAULT 'Shafina Craft',
    navbar_subtitle VARCHAR(255) DEFAULT 'Kriya & Rajutan Padang',
    is_announcement_active BOOLEAN NOT NULL DEFAULT true,
    announcement_text VARCHAR(255) DEFAULT 'Gratis Ongkos Kirim untuk Seluruh Wilayah Kota Padang!',
    description TEXT DEFAULT 'UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang.',
    footer_description TEXT DEFAULT 'UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang, memadukan estetika warna pastel lembut dengan kualitas buatan tangan yang tahan lama.',
    copyright_text VARCHAR(255) DEFAULT 'Hak Cipta Terpelihara. Dibuat dengan cinta di Kota Padang.',
    logo_url TEXT,
    instagram_url VARCHAR(255),
    tiktok_url VARCHAR(255),
    facebook_url VARCHAR(255),

    -- Tab 3: Workshop & Kontak
    full_address TEXT,
    city VARCHAR(50),
    whatsapp_number VARCHAR(20),
    alt_whatsapp_number VARCHAR(20),
    google_maps_url TEXT,
    google_maps_embed_url TEXT,
    workshop_hours VARCHAR(100),

    -- Tab 4: Aturan Pre-Order & Rekening Bank
    free_shipping_coverage VARCHAR(100) DEFAULT 'Wilayah Kota Padang',
    catalog_mode VARCHAR(20) NOT NULL DEFAULT 'hybrid',
    supported_couriers TEXT[] DEFAULT '{}',
    default_dp_percent SMALLINT NOT NULL DEFAULT 20,
    default_po_duration_crochet_days INTEGER,
    default_po_duration_accessories_days INTEGER,
    default_po_duration_souvenir_days INTEGER,
    bank_accounts JSONB DEFAULT '[]'::jsonb,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inisialisasi baris konfigurasi tunggal 'default' dengan seluruh nilai awal
INSERT INTO public.business_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- LANGKAH 2: ROW LEVEL SECURITY (RLS) TABEL DATABASE
-- ----------------------------------------------------------------------------

-- 2.1. Aktifkan RLS pada seluruh tabel publik
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;

-- 2.2. Bersihkan kebijakan lama jika ada sebelumnya
DROP POLICY IF EXISTS "Public Read Categories" ON public.categories;
DROP POLICY IF EXISTS "Public Read Subcategories" ON public.subcategories;
DROP POLICY IF EXISTS "Public Read Products" ON public.products;
DROP POLICY IF EXISTS "Public Read Testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public Read FAQs" ON public.faqs;
DROP POLICY IF EXISTS "Public Read Gallery Items" ON public.gallery_items;
DROP POLICY IF EXISTS "Public Read Business Settings" ON public.business_settings;

DROP POLICY IF EXISTS "Admin Full Access Categories" ON public.categories;
DROP POLICY IF EXISTS "Admin Full Access Subcategories" ON public.subcategories;
DROP POLICY IF EXISTS "Admin Full Access Products" ON public.products;
DROP POLICY IF EXISTS "Admin Full Access Testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public Submit Pending Review" ON public.testimonials;
DROP POLICY IF EXISTS "Admin Full Access FAQs" ON public.faqs;
DROP POLICY IF EXISTS "Admin Full Access Gallery Items" ON public.gallery_items;
DROP POLICY IF EXISTS "Admin Full Access Settings" ON public.business_settings;

-- 2.3. Kebijakan Baca Publik (SELECT)
CREATE POLICY "Public Read Categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public Read Subcategories" ON public.subcategories FOR SELECT USING (true);
CREATE POLICY "Public Read Products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public Read Testimonials" ON public.testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read FAQs" ON public.faqs FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Gallery Items" ON public.gallery_items FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Business Settings" ON public.business_settings FOR SELECT USING (true);

-- 2.4. Kebijakan Akses Penuh Admin Terautentikasi (CRUD)
CREATE POLICY "Admin Full Access Categories" ON public.categories FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Subcategories" ON public.subcategories FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Products" ON public.products FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Testimonials" ON public.testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access FAQs" ON public.faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Gallery Items" ON public.gallery_items FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Settings" ON public.business_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 2.4b. Pembeli (anon) boleh mengirim ulasan, tetapi hanya berstatus nonaktif dan bukan unggulan (wajib moderasi admin)
CREATE POLICY "Public Submit Pending Review" ON public.testimonials FOR INSERT TO anon WITH CHECK (is_active = false AND is_featured = false);

-- 2.5. Hak Akses Skema & Tabel (GRANT Privileges)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT INSERT ON public.testimonials TO anon; -- Khusus ulasan mandiri pembeli (dibatasi kebijakan 2.4b)
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated;

-- ----------------------------------------------------------------------------
-- LANGKAH 3: PEMBUATAN STORAGE BUCKETS OTOMATIS
-- ----------------------------------------------------------------------------

-- 3.1. Membuat 3 Public Storage Buckets (products, testimonials, custom-references)
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('products', 'products', true),
    ('testimonials', 'testimonials', true),
    ('custom-references', 'custom-references', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ----------------------------------------------------------------------------
-- LANGKAH 4: ROW LEVEL SECURITY (RLS) UNTUK STORAGE OBJECTS
-- ----------------------------------------------------------------------------

-- 4.1. Bersihkan kebijakan storage lama jika ada
DROP POLICY IF EXISTS "Public Read Storage Objects" ON storage.objects;
DROP POLICY IF EXISTS "Admin Full Access Storage Objects" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Custom References Storage" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Customer Review Photos" ON storage.objects;

-- 4.2. Publik dapat membaca file dari ketiga bucket publik
CREATE POLICY "Public Read Storage Objects" ON storage.objects
    FOR SELECT
    USING (bucket_id IN ('products', 'testimonials', 'custom-references'));

-- 4.3. Admin terautentikasi memiliki akses penuh (Upload, Update, Delete) pada ketiga bucket
CREATE POLICY "Admin Full Access Storage Objects" ON storage.objects
    FOR ALL
    TO authenticated
    USING (bucket_id IN ('products', 'testimonials', 'custom-references'))
    WITH CHECK (bucket_id IN ('products', 'testimonials', 'custom-references'));

-- 4.4. Pengunjung umum (anon) diizinkan mengunggah foto referensi kustom
CREATE POLICY "Public Upload Custom References Storage" ON storage.objects
    FOR INSERT
    TO anon
    WITH CHECK (bucket_id = 'custom-references');

-- 4.5. Pengunjung umum (anon) diizinkan mengunggah foto ulasan, khusus folder customer-reviews/ di bucket testimonials
CREATE POLICY "Public Upload Customer Review Photos" ON storage.objects
    FOR INSERT
    TO anon
    WITH CHECK (bucket_id = 'testimonials' AND (storage.foldername(name))[1] = 'customer-reviews');
