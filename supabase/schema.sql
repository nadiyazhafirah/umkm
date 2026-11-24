-- ========================================================================
-- SKRIP SQL DDL, SEED DATA, DAN ROW LEVEL SECURITY (RLS) SUPABASE
-- Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)
-- Deskripsi: Menyiapkan tabel relasional, data default usaha,
--            kebijakan RLS, serta Public Storage Buckets secara otomatis.
-- ========================================================================

-- ------------------------------------------------------------------------
-- LANGKAH 1: PEMBUATAN TABEL RELASIONAL (DDL)
-- ------------------------------------------------------------------------

-- 1.1. Tabel Kategori Kriya (categories)
CREATE TABLE IF NOT EXISTS public.categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    default_po_days INTEGER NOT NULL DEFAULT 14,
    default_po_text VARCHAR(100) DEFAULT '1-2 Minggu (~14 Hari)',
    cover_image_url TEXT,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.2. Tabel Produk Kriya (products)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(12, 2) NOT NULL DEFAULT 0,
    is_starting_price BOOLEAN NOT NULL DEFAULT false,
    hide_price BOOLEAN NOT NULL DEFAULT false,
    status VARCHAR(20) NOT NULL DEFAULT 'ready' CHECK (status IN ('ready', 'po')),
    po_duration_days INTEGER NOT NULL DEFAULT 0,
    image_url TEXT,
    storage_path TEXT,
    description TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.2. Tabel Testimoni / Ulasan Pelanggan (testimonials)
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

-- 1.3. Tabel Tanya Jawab Umum (faqs)
CREATE TABLE IF NOT EXISTS public.faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.4. Tabel Pengaturan Usaha (business_settings)
CREATE TABLE IF NOT EXISTS public.business_settings (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'default',
    brand_name VARCHAR(100) NOT NULL DEFAULT 'Shafina Craft',
    tagline VARCHAR(255) DEFAULT 'Kriya & Rajutan Handmade Cantik Khas Kota Padang',
    description TEXT DEFAULT 'UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang.',
    logo_url TEXT,
    whatsapp_number VARCHAR(20) NOT NULL DEFAULT '6281234567890',
    full_address TEXT NOT NULL DEFAULT 'Jl. Alai Parak Kopi No. 14, Alai Parak Kopi, Kec. Padang Utara, Kota Padang, Sumatera Barat',
    city VARCHAR(50) NOT NULL DEFAULT 'Kota Padang',
    google_maps_url TEXT DEFAULT 'https://maps.app.goo.gl/PZNRqv3ecp9t2XKB7',
    google_maps_embed_url TEXT DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.351906491287!2d100.35888087658773!3d-0.8760946353187148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4c742ddedda85%3A0x1bd6fb4fe597bf73!2sRajutan%20Shafina%20craft!5e0!3m2!1sid!2sid!4v1795406485891!5m2!1sid!2sid',
    workshop_hours VARCHAR(100) DEFAULT 'Senin - Sabtu: 09.00 - 17.00 WIB',
    free_shipping_coverage VARCHAR(100) DEFAULT 'Wilayah Kota Padang',
    catalog_mode VARCHAR(20) NOT NULL DEFAULT 'hybrid',
    supported_couriers TEXT[] DEFAULT ARRAY['JNE', 'J&T', 'SiCepat'],
    default_dp_percent SMALLINT NOT NULL DEFAULT 20,
    default_po_duration_crochet_days INTEGER NOT NULL DEFAULT 30,
    default_po_duration_accessories_days INTEGER NOT NULL DEFAULT 14,
    default_po_duration_souvenir_days INTEGER NOT NULL DEFAULT 14,
    bank_accounts JSONB DEFAULT '[{"bankName": "Bank BCA", "accountNumber": "1234567890", "accountHolder": "Shafina Craft"}]'::jsonb,
    hero_slides JSONB DEFAULT '[{"id": "slide-1", "imageUrl": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80", "title": "Tas Rajut Motif Bunga Daisy", "topBadge": "100% Jahitan Tangan", "bottomBadge": "Benang Katun Halus"}, {"id": "slide-2", "imageUrl": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80", "title": "Gantungan Boneka Amigurumi", "topBadge": "Ready Stock Siap Kirim", "bottomBadge": "Rajutan Teliti"}, {"id": "slide-3", "imageUrl": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80", "title": "Souvenir Pouch Kriya Serut", "topBadge": "Bisa Tambah Inisial", "bottomBadge": "Gratis Ongkir Padang"}]'::jsonb,
    instagram_url VARCHAR(255) DEFAULT 'https://instagram.com/shafinacraft',
    tiktok_url VARCHAR(255) DEFAULT 'https://tiktok.com/@shafinacraft',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ------------------------------------------------------------------------
-- LANGKAH 2: DATA AWAL / SEED DATA
-- ------------------------------------------------------------------------

-- 2.1. Seed Data Pengaturan Usaha Default
INSERT INTO public.business_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

-- 2.1.1. Migrasi Idempoten untuk Kolom Baru (Jika tabel sudah ada sebelumnya)
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS hide_price BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.business_settings ADD COLUMN IF NOT EXISTS catalog_mode VARCHAR(20) NOT NULL DEFAULT 'hybrid';

-- 2.2. Seed Data Tanya Jawab Populer (FAQ)
INSERT INTO public.faqs (question, answer, display_order, is_active) VALUES
('Berapa lama estimasi waktu pengerjaan untuk pesanan rajutan custom?', 'Pengerjaan rajutan handmade membutuhkan waktu standar 30 hari (1 bulan) karena dikerjakan manual secara teliti dan rapi. Untuk produk aksesoris atau souvenir kustom membutuhkan waktu 1-2 minggu.', 1, true),
('Bagaimana ketentuan pembayaran Down Payment (DP) 20%?', 'Khusus pesanan Pre-Order (PO) dan kustomisasi, pembeli cukup membayar DP minimal 20% dari estimasi total belanja sebagai komitmen awal. Sisa pembayaran (80%) dilunasi setelah produk selesai dibuat dan siap dikirim.', 2, true),
('Apakah pengiriman di wilayah Kota Padang benar-benar Gratis Ongkir?', 'Benar! Untuk wilayah Kota Padang kami menyediakan Gratis Ongkir (Free Shipping) yang diantar langsung ke alamat Anda, atau Anda juga dapat memilih opsi ambil sendiri ke workshop fisik kami di Jl. Alai Parak Kopi No. 14, Padang.', 3, true),
('Bisakah saya memesan model rajutan kustom dari Pinterest atau Instagram?', 'Tentu bisa! Anda dapat menggunakan fitur Konsultasi Desain Custom dengan mengunggah foto referensi model dari galeri perangkat Anda. Admin kami akan mengonfirmasi estimasi biaya dan waktu pengerjaan via WhatsApp.', 4, true)
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------------------
-- LANGKAH 3: ROW LEVEL SECURITY (RLS) TABEL DATABASE
-- ------------------------------------------------------------------------

-- 3.1. Aktifkan RLS pada seluruh tabel publik
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;

-- 3.2. Bersihkan kebijakan lama jika ada sebelumnya
DROP POLICY IF EXISTS "Public Read Products" ON public.products;
DROP POLICY IF EXISTS "Public Read Testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Public Read FAQs" ON public.faqs;
DROP POLICY IF EXISTS "Public Read Business Settings" ON public.business_settings;

DROP POLICY IF EXISTS "Admin Full Access Products" ON public.products;
DROP POLICY IF EXISTS "Admin Full Access Testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin Full Access FAQs" ON public.faqs;
DROP POLICY IF EXISTS "Admin Full Access Settings" ON public.business_settings;

-- 3.3. Kebijakan Baca Publik (SELECT)
CREATE POLICY "Public Read Products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public Read Testimonials" ON public.testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read FAQs" ON public.faqs FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Business Settings" ON public.business_settings FOR SELECT USING (true);

-- 3.4. Kebijakan Akses Penuh Admin Terautentikasi (CRUD)
CREATE POLICY "Admin Full Access Products" ON public.products FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Testimonials" ON public.testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access FAQs" ON public.faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin Full Access Settings" ON public.business_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 3.5. Hak Akses Skema & Tabel (GRANT Privileges untuk anon dan authenticated)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated;

-- ------------------------------------------------------------------------
-- LANGKAH 4: PEMBUATAN STORAGE BUCKETS OTOMATIS VIA SQL
-- ------------------------------------------------------------------------

-- 4.1. Membuat 3 Public Storage Buckets (products, testimonials, custom-references)
INSERT INTO storage.buckets (id, name, public)
VALUES 
    ('products', 'products', true),
    ('testimonials', 'testimonials', true),
    ('custom-references', 'custom-references', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ------------------------------------------------------------------------
-- LANGKAH 5: ROW LEVEL SECURITY (RLS) UNTUK STORAGE OBJECTS
-- ------------------------------------------------------------------------

-- 5.1. Bersihkan kebijakan storage lama jika ada
DROP POLICY IF EXISTS "Public Read Storage Objects" ON storage.objects;
DROP POLICY IF EXISTS "Admin Full Access Storage Objects" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Custom References Storage" ON storage.objects;

-- 5.2. Kebijakan: Publik dapat membaca file dari ketiga bucket publik
CREATE POLICY "Public Read Storage Objects" ON storage.objects
    FOR SELECT
    USING (bucket_id IN ('products', 'testimonials', 'custom-references'));

-- 5.3. Kebijakan: Admin terautentikasi memiliki akses penuh (Upload, Update, Delete) pada ketiga bucket
CREATE POLICY "Admin Full Access Storage Objects" ON storage.objects
    FOR ALL
    TO authenticated
    USING (bucket_id IN ('products', 'testimonials', 'custom-references'))
    WITH CHECK (bucket_id IN ('products', 'testimonials', 'custom-references'));

-- 5.4. Kebijakan: Pengunjung umum (anon) diizinkan mengunggah foto referensi kustom
CREATE POLICY "Public Upload Custom References Storage" ON storage.objects
    FOR INSERT
    TO anon
    WITH CHECK (bucket_id = 'custom-references');
