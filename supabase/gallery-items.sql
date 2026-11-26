-- ============================================================================
-- MIGRASI: GALERI PESANAN CUSTOM (gallery_items)
-- Proyek: Shafina Craft
-- Jalankan SEKALI di Supabase Dashboard > SQL Editor untuk database yang sudah berjalan.
-- Aman dijalankan ulang (idempotent). Isi yang sama juga sudah ada di supabase/schema.sql.
--
-- Catatan: foto produk yang dulu dicentang "portofolio" TIDAK dipindahkan lewat SQL,
-- karena file fotonya harus disalin agar galeri dan katalog tidak saling bergantung.
-- Pemindahan dilakukan dari halaman Admin > Galeri lewat tombol "Pindahkan".
-- ============================================================================

-- Langkah 1: Tabel galeri pesanan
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

-- Langkah 2: Row Level Security (publik hanya membaca yang tampil, admin akses penuh)
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Read Gallery Items" ON public.gallery_items;
DROP POLICY IF EXISTS "Admin Full Access Gallery Items" ON public.gallery_items;

CREATE POLICY "Public Read Gallery Items" ON public.gallery_items
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admin Full Access Gallery Items" ON public.gallery_items
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Langkah 3: Hak akses tabel
GRANT SELECT ON public.gallery_items TO anon;
GRANT ALL ON public.gallery_items TO authenticated;
