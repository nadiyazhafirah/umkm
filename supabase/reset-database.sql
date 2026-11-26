-- ============================================================================
-- SKRIP RESET DATABASE TOTAL (TEARDOWN / FRESH START)
-- Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)
-- Deskripsi: Menghapus seluruh tabel relasional publik di Supabase
--            untuk persiapan pembangunan ulang database dari nol.
--
-- Peringatan:
-- Skrip ini akan MENGHAPUS SELURUH TABEL BESERTA ISINYA pada skema public.
-- Jalankan skrip ini hanya jika Anda ingin memulai ulang database dari awal.
--
-- Alur Eksekusi:
-- 1. Jalankan skrip ini (reset-database.sql) di Supabase SQL Editor.
-- 2. Jalankan schema.sql untuk membuat ulang struktur tabel & hak akses RLS.
-- 3. (Opsional) Jalankan seed.sql jika ingin mengisi data awal/contoh.
-- ============================================================================

-- Langkah 1: Hapus seluruh tabel relasional dengan CASCADE
DROP TABLE IF EXISTS public.products CASCADE;
DROP TABLE IF EXISTS public.testimonials CASCADE;
DROP TABLE IF EXISTS public.faqs CASCADE;
DROP TABLE IF EXISTS public.gallery_items CASCADE;
DROP TABLE IF EXISTS public.subcategories CASCADE;
DROP TABLE IF EXISTS public.categories CASCADE;
DROP TABLE IF EXISTS public.business_settings CASCADE;
