# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dua kelompok pengguna utama dengan bobot seimbang (dikonfirmasi pemilik):

1. **Pencari hadiah dan aksesoris pribadi.** Individu (remaja, dewasa muda, ibu rumah tangga) yang umumnya membuka web dari HP. Mereka ingin cepat tahu apakah barang ready atau harus PO, berapa harganya, dan berapa DP-nya, lalu langsung chat WhatsApp tanpa mengunduh aplikasi.
2. **Pemesan souvenir acara dan komunitas.** Panitia yang memesan dalam jumlah banyak dan membutuhkan kepastian estimasi waktu pengerjaan serta perkiraan anggaran sebelum berkomitmen.

Audiens sekunder: **pemilik usaha / admin Shafina Craft**, pelaku UMKM di Padang yang mengelola katalog, harga, foto, testimoni, FAQ, dan pengaturan usaha sendiri, sering dari HP, tanpa bantuan teknis pihak ketiga.

## Product Purpose

Etalase katalog dan sistem pemesanan untuk Shafina Craft, UMKM kriya (souvenir, aksesoris, dan rajutan handmade) di Kota Padang, Sumatera Barat. Web ini memisahkan dengan jelas produk ready stock dan pre-order, menghitung pembayaran dan DP secara otomatis, lalu meneruskan ringkasan pesanan yang rapi ke WhatsApp admin untuk konfirmasi akhir dan transfer.

Berhasil berarti: pembeli datang ke chat WhatsApp sudah membawa pesanan, estimasi waktu, dan nominal transfer yang jelas, sehingga admin tidak perlu menjelaskan ulang aturan PO, DP, dan ongkir di setiap percakapan.

## Positioning

Kombinasi yang tidak bisa ditiru penjual rajutan di Instagram atau marketplace:

- **Custom penuh dan personal.** Pembeli bisa membawa model sendiri (foto Pinterest/Instagram/sketsa), memilih warna benang, dan menambahkan inisial nama; semuanya dikerjakan tangan dari nol.
- **Workshop fisik di Padang.** Pembeli bisa datang langsung, melihat barang, dan mengambil sendiri; pengiriman di wilayah Kota Padang gratis ongkir.
- **Transparansi PO dan DP sebelum chat.** Estimasi hari pengerjaan per subkategori dan nominal DP 20% tampil di web sebelum percakapan dimulai.
- **Melayani souvenir acara dalam jumlah banyak**, selain pembelian satuan.

## Operating Context

- Pemesanan bersifat hybrid: web menghitung dan menyusun pesan, lalu WhatsApp menjadi kanal konfirmasi, negosiasi, dan transfer. Tidak ada pembayaran online di web.
- Tiga mode pesanan: Ready Stock langsung, Custom Modifikasi Katalog (otomatis PO), dan Custom Bebas Desain Sendiri (unggah foto referensi ke bucket `custom-references`).
- Pembeli umumnya datang dari tautan media sosial (Instagram, TikTok, Facebook) dan membuka web di HP.
- Admin memperbarui produk, harga, foto (langsung dari galeri HP/laptop), testimoni, FAQ, kategori, subkategori, dan pengaturan usaha melalui dasbor `/admin`.
- Alamat workshop saat ini: Jl. Asra Gg. Bakti I No.12, Dadok Tunggul Hitam, Kec. Koto Tangah, Kota Padang (dikonfirmasi pemilik 25 November 2026). Kode publik wajib membaca alamat dari Pengaturan Usaha, bukan menuliskannya tetap.

## Capabilities and Constraints

Aturan bisnis yang tidak boleh diubah tanpa izin pemilik (sumber lengkap: `AGENTS.md` bagian 2 dan `docs/PRD.md`):

- **Pembayaran:** Ready Stock lunas 100% tanpa DP. Pre-Order wajib DP minimal 20%, sisa 80% dilunasi setelah selesai dan sebelum dikirim. Keranjang campuran: lunas porsi ready + DP 20% porsi PO.
- **Durasi PO berjenjang:** subkategori (`po_duration_days`), lalu kategori induk (`default_po_days`), lalu pengaturan global usaha.
- **Ongkir:** Kota Padang gratis (diantar atau ambil di workshop); luar Padang ditanggung pembeli via ekspedisi, dikonfirmasi admin di WhatsApp.
- **Harga dinamis dan katalog hybrid:** harga tetap, "Mulai dari Rp...", atau sembunyikan harga (konsultasi WhatsApp); mode katalog global `hybrid` / `ecommerce` / `gallery`.
- **Konten dinamis:** testimoni (dengan moderasi admin), FAQ, dan kategori dikelola di database Supabase; dilarang hardcode di antarmuka publik.
- **Teknis:** Vite + React 19 (JSX) + Tailwind CSS v4 + Motion + Supabase (Postgres, Storage, Auth dengan email/password dan Google OAuth whitelist). Foto dikompresi ke WebP di browser sebelum diunggah.
- **Rekayasa:** nol emoji di seluruh repo; ikon hanya `lucide-react` (UI) dan `react-icons` (logo brand); identifier berbahasa Inggris, komentar berbahasa Indonesia bertahap; pesan error ramah untuk pengguna, detail teknis hanya di konsol.
- **Mobile-first wajib** untuk semua antarmuka, publik maupun admin.

## Brand Commitments

- Nama brand: **Shafina Craft**.
- Bahasa antarmuka: Bahasa Indonesia yang hangat, santun, dan tidak teknis.
- Identitas sebagai kriya buatan tangan dari Padang, Sumatera Barat.
- Belum ada logo atau aset identitas brand resmi (dikonfirmasi pemilik); jangan mengarang logo seolah-olah resmi.

## Evidence on Hand

- **Ada:** foto produk asli hasil karya Shafina Craft (dikonfirmasi pemilik). Foto disimpan melalui dasbor admin ke Supabase Storage, bukan di repositori.
- **Belum ada, jangan dikarang:**
  - Ulasan pembeli asli. Testimoni hanya boleh berasal dari tabel `testimonials` yang diisi atau dimoderasi admin.
  - Riwayat usaha yang terverifikasi. Timeline lama (2021 hobi, 2023 workshop, "ribuan karya") sudah dihapus dari halaman Tentang atas keputusan pemilik; jangan ditambahkan kembali tanpa konfirmasi.
  - Arsip pesanan pelanggan. Galeri hanya boleh disebut "pesanan custom pelanggan" untuk foto yang diunggah admin di menu Admin > Galeri (tabel `gallery_items`). Penanda lama `products.is_portfolio` tidak lagi diisi dan hanya dipakai untuk tombol "Pindahkan" data lama.
  - Logo atau aset brand resmi.
  - Angka klaim (jumlah pelanggan, pesanan, kota terlayani, rating rata-rata).

## Product Principles

1. **Jelas sebelum chat.** Status stok, estimasi hari PO, nominal DP, dan aturan ongkir harus terbaca sebelum pembeli membuka WhatsApp.
2. **WhatsApp adalah kasir, web adalah etalase dan kalkulator.** Setiap alur berakhir pada pesan WhatsApp yang rapi dan siap dikonfirmasi.
3. **Pemilik mengelola sendiri dari HP.** Setiap konten yang bisa berubah (harga, foto, durasi, alamat, ulasan, FAQ) dikelola lewat dasbor, bukan lewat kode.
4. **Kejujuran karya tangan.** Hanya tampilkan foto, ulasan, dan klaim yang nyata; durasi pengerjaan disampaikan apa adanya.
5. **Melayani satuan dan acara.** Alur harus nyaman untuk pembeli hadiah tunggal maupun panitia yang memesan banyak.
