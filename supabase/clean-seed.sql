-- ============================================================================
-- SKRIP PEMBERSIHAN DATA SEED / KATALOG (CLEAN SEED DATA)
-- Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)
-- Deskripsi: Mengosongkan seluruh data produk, testimoni, FAQ, subkategori,
--            dan kategori tanpa menghapus struktur tabel dan aturan RLS.
--            Cocok digunakan saat pemilik usaha siap memasukkan data riil.
--
-- Petunjuk Eksekusi:
-- 1. Buka Supabase SQL Editor: https://supabase.com/dashboard/project/ttqozyffhcsjaomdqjxp/sql/new
-- 2. Salin dan tempelkan skrip ini, lalu klik tombol "Run".
-- ============================================================================

-- Langkah 1: Kosongkan seluruh data katalog, ulasan, FAQ, dan kategori
TRUNCATE TABLE 
    public.products, 
    public.testimonials, 
    public.faqs, 
    public.gallery_items, 
    public.subcategories, 
    public.categories 
RESTART IDENTITY CASCADE;

-- Langkah 2: Kembalikan hero_slides pada pengaturan usaha ke array kosong
UPDATE public.business_settings
SET
    hero_slides = '[]'::jsonb,
    updated_at = NOW()
WHERE id = 'default';
