-- ============================================================================
-- SEED DATA AWAL: KATALOG, KATEGORI, ULASAN & TANYA JAWAB
-- Proyek: Shafina Craft (UMKM Kriya & Rajutan Padang)
-- Deskripsi: Berkas mandiri berisi data contoh untuk etalase katalog,
--            kategori utama, subkategori cross-category, testimoni, FAQ,
--            dan slide rotasi foto hero.
--
-- Petunjuk Eksekusi:
-- 1. Pastikan Anda telah menjalankan supabase/schema.sql terlebih dahulu.
-- 2. Salin seluruh isi skrip ini ke Supabase SQL Editor, lalu klik tombol "Run".
-- ============================================================================

-- ----------------------------------------------------------------------------
-- LANGKAH 1: SEED KATEGORI UTAMA (categories)
-- ----------------------------------------------------------------------------
INSERT INTO public.categories (id, name, description, default_po_days, default_po_text, display_order, is_active)
VALUES
    ('crochet', 'Rajutan', 'Tas, dompet, boneka amigurumi, dan karya rajutan tangan teliti.', 30, '1 Bulan (~30 Hari)', 1, true),
    ('bros', 'Bros', 'Bros rajutan, manik, dan hiasan jilbab/busana kriya cantik.', 14, '1-2 Minggu (~14 Hari)', 2, true),
    ('accessories', 'Aksesoris', 'Gantungan kunci, strap, gelang, dan pernak-pernik pemanis harian.', 14, '1-2 Minggu (~14 Hari)', 3, true),
    ('souvenir', 'Souvenir', 'Pouch, tas serut, dan bingkisan kriya untuk momen spesial.', 14, '1-2 Minggu (~14 Hari)', 4, true)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    default_po_days = EXCLUDED.default_po_days,
    default_po_text = EXCLUDED.default_po_text,
    display_order = EXCLUDED.display_order,
    is_active = EXCLUDED.is_active;

-- ----------------------------------------------------------------------------
-- LANGKAH 2: SEED SUBKATEGORI MULTI-INDUK (subcategories)
-- ----------------------------------------------------------------------------
INSERT INTO public.subcategories (id, name, category_ids, display_order, is_active)
VALUES
    ('bros-akrilik', 'Bros Akrilik', ARRAY['bros', 'accessories'], 1, true),
    ('bros-rajutan', 'Bros Rajutan', ARRAY['bros', 'crochet'], 2, true),
    ('tas-rajut', 'Tas Rajut', ARRAY['crochet'], 3, true),
    ('boneka-amigurumi', 'Boneka Amigurumi', ARRAY['crochet', 'souvenir'], 4, true),
    ('gantungan-kunci', 'Gantungan Kunci', ARRAY['accessories', 'crochet', 'souvenir'], 5, true),
    ('konektor-masker', 'Konektor Masker', ARRAY['accessories', 'crochet'], 6, true),
    ('souvenir-pernikahan', 'Souvenir Pernikahan', ARRAY['souvenir'], 7, true)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    category_ids = EXCLUDED.category_ids,
    display_order = EXCLUDED.display_order,
    is_active = EXCLUDED.is_active;

-- ----------------------------------------------------------------------------
-- LANGKAH 3: SEED PRODUK KRIYA & RAJUTAN (products)
-- ----------------------------------------------------------------------------
INSERT INTO public.products (
    id,
    name,
    category,
    subcategory,
    price,
    is_starting_price,
    hide_price,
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
        'tas-rajut',
        185000,
        false,
        false,
        'po',
        30,
        'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
        'Tas selempang rajut tangan motif bunga daisy dengan benang katun susu lembut dan tali rajut kuat. Cocok untuk kuliah atau jalan santai.',
        true
    ),
    (
        'a1b2c3d4-0002-4000-8000-000000000002',
        'Gantungan Kunci Boneka Beruang Amigurumi',
        'crochet',
        'boneka-amigurumi',
        35000,
        false,
        false,
        'ready',
        0,
        'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
        'Gantungan kunci rajutan amigurumi boneka beruang mini lucu siap kirim. Jahitan padat dan dakron silikon berkualitas tinggi.',
        true
    ),
    (
        'a1b2c3d4-0003-4000-8000-000000000003',
        'Bros Rajut Mawar Dusty Pink',
        'bros',
        'bros-rajutan',
        25000,
        false,
        false,
        'ready',
        0,
        'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80',
        'Bros jilbab rajutan motif mawar bertumpuk manis dengan peniti tajam anti-karat.',
        true
    ),
    (
        'a1b2c3d4-0004-4000-8000-000000000004',
        'Gelang Manik Mutiara Air Tawar',
        'accessories',
        'gantungan-kunci',
        45000,
        false,
        false,
        'ready',
        0,
        'https://images.unsplash.com/photo-1611591475805-4f40445d42c3?auto=format&fit=crop&w=800&q=80',
        'Aksesoris gelang tangan manik mutiara anggun bernuansa warna pastel lembut dengan tali elastis kuat.',
        false
    ),
    (
        'a1b2c3d4-0005-4000-8000-000000000005',
        'Souvenir Dompet Serut Mini Kriya Bordir Inisial',
        'souvenir',
        'souvenir-pernikahan',
        25000,
        true,
        false,
        'po',
        14,
        'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
        'Pouch kriya serut mini cocok untuk souvenir pernikahan, wisuda, atau seminar dengan bordir inisial nama custom.',
        true
    ),
    (
        'a1b2c3d4-0006-4000-8000-000000000006',
        'Karya Kriya Rajutan Kustom Eksklusif',
        'crochet',
        'tas-rajut',
        0,
        false,
        true,
        'po',
        30,
        'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80',
        'Karya rajutan tangan pesanan khusus dengan desain bebas (bawa foto Pinterest atau sketsa sendiri). Harga dan waktu disepakati via konsultasi WhatsApp.',
        false
    )
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- LANGKAH 4: SEED TESTIMONI PELANGGAN (testimonials)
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
    ),
    (
        'b1c2d3e4-0003-4000-8000-000000000003',
        'Fani Rahmadani',
        'Kota Padang',
        5,
        'Amigurumi beruangnya lucu dan jahitannya padat tidak gampang kempes. Pengambilan langsung ke workshop Alai Parak Kopi juga sangat ramah!',
        'Gantungan Kunci Boneka Beruang Amigurumi',
        true,
        true
    )
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- LANGKAH 5: SEED TANYA JAWAB UMUM (faqs)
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

-- ----------------------------------------------------------------------------
-- LANGKAH 6: SEED HERO ROTATION SLIDES (business_settings)
-- ----------------------------------------------------------------------------
UPDATE public.business_settings
SET
    hero_slides = '[
        {
            "id": "slide-1",
            "imageUrl": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80",
            "title": "Tas Rajut Motif Bunga Daisy",
            "topBadge": "100% Jahitan Tangan",
            "bottomBadge": "Benang Katun Halus"
        },
        {
            "id": "slide-2",
            "imageUrl": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80",
            "title": "Gantungan Boneka Amigurumi",
            "topBadge": "Ready Stock Siap Kirim",
            "bottomBadge": "Rajutan Teliti"
        },
        {
            "id": "slide-3",
            "imageUrl": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
            "title": "Souvenir Pouch Kriya Serut",
            "topBadge": "Bisa Tambah Inisial",
            "bottomBadge": "Gratis Ongkir Padang"
        }
    ]'::jsonb,
    updated_at = NOW()
WHERE id = 'default';
