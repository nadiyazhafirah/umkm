# Shafina Craft

Etalase katalog dan sistem pemesanan untuk Shafina Craft, UMKM kriya dan rajutan handmade di Kota Padang. Web menghitung pembayaran (Ready Stock lunas 100%, Pre-Order DP minimal 20%) lalu meneruskan ringkasan pesanan ke WhatsApp admin. Pemilik usaha mengelola produk, galeri, ulasan, FAQ, kategori, dan pengaturan melalui dasbor `/admin`.

## Teknologi

Vite + React 19 (JSX), React Router 7, Tailwind CSS v4, Motion, dan Supabase (Postgres, Storage, Auth email/password + Google OAuth).

## Menjalankan Secara Lokal

1. Salin `.env.example` menjadi `.env`, lalu isi `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, dan `VITE_ALLOWED_ADMIN_EMAILS`.
2. Jalankan isi `supabase/schema.sql` di SQL Editor Supabase (opsional: `supabase/seed.sql` untuk data contoh). Database lama yang sudah berjalan: jalankan juga `supabase/gallery-items.sql` dan `supabase/fix-customer-review-submission.sql`.
3. Pasang dependensi dan jalankan server pengembangan:

```bash
npm install
npm run dev
```

Perintah lain: `npm run lint`, `npm run build`, `npm run preview`.

## Dokumentasi

- [AGENTS.md](./AGENTS.md): aturan bisnis wajib dan standar rekayasa
- [PRODUCT.md](./PRODUCT.md): pengguna, positioning, dan prinsip produk
- [docs/PRD.md](./docs/PRD.md): kebutuhan produk dan fitur
- [docs/ARCHTECTURE.md](./docs/ARCHTECTURE.md): arsitektur, skema database, dan deployment
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md): sistem desain Soft Pastel
- [docs/WIREFRAMES.md](./docs/WIREFRAMES.md): wireframe Mobile, Tablet, dan Desktop
- [docs/INSTALLATION_GUIDE.md](./docs/INSTALLATION_GUIDE.md): panduan instalasi
- [docs/IMPLEMENTATION_STEPS.md](./docs/IMPLEMENTATION_STEPS.md): langkah implementasi

## Deployment

Proyek di-deploy ke Vercel sebagai SPA (`vercel.json` mengarahkan semua rute ke `index.html`). Isi variabel lingkungan yang sama dengan `.env` di pengaturan proyek Vercel, ditambah `CRON_SECRET`.

Vercel Cron memanggil `api/keep-alive.js` setiap hari pukul 10.00 WIB. Rute ini menjalankan query ringan ke Supabase agar database paket gratis tidak dijeda setelah 7 hari tanpa aktivitas.
