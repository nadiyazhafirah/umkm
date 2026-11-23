-- ============================================================================
-- SKRIP PERBAIKAN HAK AKSES POSTGRESQL & SEED DATA LENGKAP
-- Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)
--
-- Mengatasi Kendala:
-- Error PostgreSQL code: '42501', message: 'permission denied for table ...'
--
-- Penyebab:
-- Role database Supabase ('anon' untuk publik dan 'authenticated' untuk admin)
-- belum memiliki hak akses tabel (GRANT) pada skema public di PostgreSQL.
--
-- Cara Eksekusi:
-- 1. Buka SQL Editor di Dashboard Supabase Anda:
--    https://supabase.com/dashboard/project/ttqozyffhcsjaomdqjxp/sql/new
-- 2. Salin seluruh isi skrip ini, tempelkan di SQL Editor, lalu klik tombol "Run".
-- 3. Refresh halaman admin di peramban (http://localhost:5173/admin/products).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- LANGKAH 1: PEMBERIAN HAK AKSES SKEMA & TABEL (GRANT PRIVILEGES)
-- ----------------------------------------------------------------------------

-- 1.1. Berikan hak akses penggunaan skema public ke role anon dan authenticated
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 1.2. Berikan hak akses tabel:
-- - anon (pengunjung web umum): hanya izin baca (SELECT)
-- - authenticated (admin yang login): izin penuh CRUD (ALL)
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;

-- 1.3. Berikan hak akses urutan generator (sequences)
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- 1.4. Atur hak default agar tabel baru ke depannya otomatis memiliki izin yang sama
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated;

-- 1.5. Tambahkan kolom hero_slides pada business_settings jika belum ada
ALTER TABLE public.business_settings ADD COLUMN IF NOT EXISTS hero_slides JSONB DEFAULT '[]'::jsonb;

-- ----------------------------------------------------------------------------
-- LANGKAH 2: SEED DATA PENGATURAN USAHA DEFAULT (business_settings)
-- ----------------------------------------------------------------------------
INSERT INTO public.business_settings (
    id,
    brand_name,
    tagline,
    description,
    whatsapp_number,
    full_address,
    city,
    google_maps_url,
    google_maps_embed_url,
    workshop_hours,
    free_shipping_coverage,
    supported_couriers,
    default_dp_percent,
    default_po_duration_crochet_days,
    default_po_duration_accessories_days,
    default_po_duration_souvenir_days,
    bank_accounts
)
VALUES (
    'default',
    'Shafina Craft',
    'Kriya & Rajutan Handmade Cantik Khas Kota Padang',
    'UMKM Kriya dan Rajutan tangan teliti berbasis di Kota Padang.',
    '6281234567890',
    'Jl. Alai Parak Kopi No. 14, Alai Parak Kopi, Kec. Padang Utara, Kota Padang, Sumatera Barat',
    'Kota Padang',
    'https://maps.app.goo.gl/PZNRqv3ecp9t2XKB7',
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.351906491287!2d100.35888087658773!3d-0.8760946353187148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4c742ddedda85%3A0x1bd6fb4fe597bf73!2sRajutan%20Shafina%20craft!5e0!3m2!1sid!2sid!4v1795406485891!5m2!1sid!2sid',
    'Senin - Sabtu: 09.00 - 17.00 WIB',
    'Wilayah Kota Padang',
    ARRAY['JNE', 'J&T', 'SiCepat'],
    20,
    30,
    14,
    14,
    '[{"bankName": "Bank BCA", "accountNumber": "1234567890", "accountHolder": "Shafina Craft"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    default_dp_percent = 20,
    default_po_duration_crochet_days = 30,
    default_po_duration_accessories_days = 14,
    default_po_duration_souvenir_days = 14;

-- ----------------------------------------------------------------------------
-- LANGKAH 3: SEED DATA CONTOH PRODUK KRIYA & RAJUTAN (products)
-- ----------------------------------------------------------------------------
INSERT INTO public.products (
    id,
    name,
    category,
    price,
    is_starting_price,
    status,
    po_duration_days,
    image_url,
    description,
    is_featured
)
VALUES
    (
        'a1b2c3d4-0001-4000-8000-000000000001',
        'Tas Rajut Bunga Daisy Pastel',
        'crochet',
        185000,
        false,
        'po',
        30,
        'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
        'Tas selempang rajut tangan motif bunga daisy dengan benang katun susu lembut dan tali rajut kuat.',
        true
    ),
    (
        'a1b2c3d4-0002-4000-8000-000000000002',
        'Gantungan Kunci Boneka Beruang Amigurumi',
        'crochet',
        35000,
        false,
        'ready',
        0,
        'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
        'Gantungan kunci rajutan amigurumi boneka beruang mini lucu siap kirim.',
        true
    ),
    (
        'a1b2c3d4-0003-4000-8000-000000000003',
        'Gelang Manik Mutiara Air Tawar',
        'accessories',
        45000,
        false,
        'ready',
        0,
        'https://images.unsplash.com/photo-1611591475805-4f40445d42c3?auto=format&fit=crop&w=800&q=80',
        'Aksesoris gelang tangan manik mutiara anggun bernuansa warna pastel lembut.',
        false
    ),
    (
        'a1b2c3d4-0004-4000-8000-000000000004',
        'Souvenir Dompet Serut Mini Kriya Bordir Inisial',
        'souvenir',
        25000,
        true,
        'po',
        14,
        'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
        'Pouch kriya serut mini cocok untuk souvenir pernikahan, wisuda, atau seminar dengan bordir inisial nama.',
        false
    )
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- LANGKAH 4: SEED DATA CONTOH TESTIMONI PELANGGAN (testimonials)
-- ----------------------------------------------------------------------------
INSERT INTO public.testimonials (
    id,
    customer_name,
    customer_city,
    rating,
    review_text,
    product_name,
    is_active,
    is_featured
)
VALUES
    (
        'b1c2d3e4-0001-4000-8000-000000000001',
        'Nadiya Putri',
        'Kota Padang',
        5,
        'Hasil rajutan tasnya rapi banget dan warnanya manis sesuai request pastel. Senang sekali ada opsi gratis ongkir langsung di Padang!',
        'Tas Rajut Bunga Daisy Pastel',
        true,
        true
    ),
    (
        'b1c2d3e4-0002-4000-8000-000000000002',
        'Rizka Aulia',
        'Bukittinggi',
        5,
        'Pesan 50 pcs souvenir pouch kustom inisial untuk syukuran. Pengerjaan tepat waktu 2 minggu dan jahitannya sangat presisi.',
        'Souvenir Dompet Serut Mini Kriya Bordir Inisial',
        true,
        true
    )
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- LANGKAH 5: SEED DATA TANYA JAWAB UMUM (faqs)
-- ----------------------------------------------------------------------------
INSERT INTO public.faqs (
    id,
    question,
    answer,
    display_order,
    is_active
)
VALUES
    (
        'c1d2e3f4-0001-4000-8000-000000000001',
        'Berapa lama estimasi waktu pengerjaan untuk pesanan rajutan custom?',
        'Pengerjaan rajutan handmade membutuhkan waktu standar 30 hari (1 bulan) karena dikerjakan manual secara teliti dan rapi. Untuk produk aksesoris atau souvenir kustom membutuhkan waktu 1-2 minggu.',
        1,
        true
    ),
    (
        'c1d2e3f4-0002-4000-8000-000000000002',
        'Bagaimana ketentuan pembayaran Down Payment (DP) 20%?',
        'Khusus pesanan Pre-Order (PO) dan kustomisasi, pembeli cukup membayar DP minimal 20% dari estimasi total belanja sebagai komitmen awal. Sisa pembayaran (80%) dilunasi setelah produk selesai dibuat dan siap dikirim.',
        2,
        true
    ),
    (
        'c1d2e3f4-0003-4000-8000-000000000003',
        'Apakah pengiriman di wilayah Kota Padang benar-benar Gratis Ongkir?',
        'Benar! Untuk wilayah Kota Padang kami menyediakan Gratis Ongkir (Free Shipping) yang diantar langsung ke alamat Anda, atau Anda juga dapat memilih opsi ambil sendiri ke workshop fisik kami di Jl. Alai Parak Kopi No. 14, Padang.',
        3,
        true
    ),
    (
        'c1d2e3f4-0004-4000-8000-000000000004',
        'Bisakah saya memesan model rajutan kustom dari Pinterest atau Instagram?',
        'Tentu bisa! Anda dapat menggunakan fitur Konsultasi Desain Custom dengan mengunggah foto referensi model dari galeri perangkat Anda. Admin kami akan mengonfirmasi estimasi biaya dan waktu pengerjaan via WhatsApp.',
        4,
        true
    )
ON CONFLICT (id) DO NOTHING;
