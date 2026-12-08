-- ============================================================================
-- PERBAIKAN: Ulasan Mandiri Pembeli dari Beranda (CustomerReviewModal)
-- ============================================================================
-- Masalah: Pembeli (peran anon) hanya punya hak SELECT pada tabel testimonials,
-- sehingga mengirim ulasan dari Beranda selalu gagal dengan error 42501
-- "permission denied for table testimonials". Foto ulasan opsional juga
-- tidak bisa diunggah ke bucket testimonials.
--
-- Cara pakai: Buka Supabase Dashboard > SQL Editor, tempel seluruh isi berkas
-- ini, lalu klik Run. Aman dijalankan berulang kali.
-- ============================================================================

-- Langkah 1: Beri pembeli hak INSERT (hanya INSERT, tanpa UPDATE/DELETE)
GRANT INSERT ON public.testimonials TO anon;

-- Langkah 2: Kebijakan RLS - pembeli hanya boleh menambah ulasan yang masih
-- nonaktif dan bukan unggulan, sehingga ulasan wajib dimoderasi admin dulu
DROP POLICY IF EXISTS "Public Submit Pending Review" ON public.testimonials;
CREATE POLICY "Public Submit Pending Review" ON public.testimonials
    FOR INSERT
    TO anon
    WITH CHECK (is_active = false AND is_featured = false);

-- Langkah 3: Izinkan pembeli mengunggah foto ulasan, khusus ke folder
-- customer-reviews/ di bucket testimonials
DROP POLICY IF EXISTS "Public Upload Customer Review Photos" ON storage.objects;
CREATE POLICY "Public Upload Customer Review Photos" ON storage.objects
    FOR INSERT
    TO anon
    WITH CHECK (bucket_id = 'testimonials' AND (storage.foldername(name))[1] = 'customer-reviews');
