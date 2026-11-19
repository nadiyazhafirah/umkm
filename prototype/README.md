# Panduan Eksplorasi Prototype HTML — Shafina Craft

Berkas-berkas di dalam folder ini merupakan purwarupa mandiri (*standalone HTML prototype*) untuk sistem aplikasi web **Shafina Craft** (Kriya, Aksesoris &amp; Rajutan Padang).

---

## 1. Daftar Berkas

- [prototype/index.html](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/prototype/index.html): Halaman utama publik (Landing Page Katalog, Form Pembayaran/DP, Ulasan Dinamis, dan Peta Workshop).
- [prototype/admin.html](file:///d:/NADIYA%20ZHAFIRAH%20(Jangan%20Dihapus)/UMKM%20v2/prototype/admin.html): Portal Dashboard Admin (Login Simulator, CRUD Produk, CRUD Testimoni, dan Pengaturan Usaha).

---

## 2. Cara Menjalankan Prototype

Tidak diperlukan instalasi Node.js, npm, maupun server pengembang:

1. Buka File Explorer di komputer Anda.
2. Masuk ke direktori:
   `d:\NADIYA ZHAFIRAH (Jangan Dihapus)\UMKM v2\prototype\`
3. Klik ganda berkas **`index.html`** untuk membuka Landing Page Publik di peramban (Google Chrome, Microsoft Edge, Mozilla Firefox, dll.).
4. Untuk membuka portal pengelola, Anda dapat mengklik tombol **"Admin Portal"** di pojok kanan atas navbar atau langsung membuka berkas **`admin.html`**.

---

## 3. Fitur Interaktif yang Dapat Diuji Coba

### Pada Landing Page (`index.html`):
- **Filter Katalog Kriya:** Klik tombol kategori (*Semua*, *Rajutan*, *Aksesoris*, *Souvenir*) atau filter status (*Semua*, *Ready Stock*, *Pre-Order*).
- **Kalkulator Pembayaran Adaptif & Generator WhatsApp (Ready Stock vs Pre-Order):**
  - **Uji Coba Produk Ready Stock:**
    - Klik tombol *"Pesan"* pada produk dengan badge *Ready Stock* (misal: *Gantungan Kunci Rajut Bunga* atau *Bandana Rajut Vintage*).
    - Perhatikan box rincian pembayaran: Menampilkan *"Total Pembayaran (Lunas 100%)"* dan keterangan siap langsung dikirim **tanpa ada potongan DP**.
    - Klik *"Lanjutkan Pemesanan ke WhatsApp"*: Pesan memuat status Ready Stock dan pembayaran Lunas 100% tanpa baris DP.
  - **Uji Coba Produk Pre-Order (PO):**
    - Klik tombol *"Pesan"* pada produk dengan badge *PO* (misal: *Tas Rajut Selempang Pastel*).
    - Perhatikan box kalkulator: Menghitung otomatis **Minimal DP 20%** dan **Sisa Pelunasan 80%** sesuai estimasi total pesanan.
    - Klik *"Lanjutkan Pemesanan ke WhatsApp"*: Pesan memuat rincian DP 20% dan sisa pelunasan saat pesanan selesai dibuat.
  - **Uji Opsi Pengiriman:**
    - Pilih *Kota Padang* -> Otomatis menampilkan banner **Gratis Ongkir**.
    - Pilih *Luar Kota Padang* -> Otomatis menampilkan keterangan ekspedisi pengiriman.
- **Ulasan Pembeli Dinamis:** Memuat testimoni pelanggan aktif yang tersinkronisasi langsung dari database simulasi (`localStorage`).
- **Peta Lokasi Workshop:** Menampilkan frame Google Maps responsif beserta alamat lengkap workshop Padang dan tombol buka petunjuk arah.

### Pada Dashboard Admin (`admin.html`):
- **Layar Masuk (Login):** Gunakan kredensial simulasi yang sudah terisi otomatis (cukup klik *"Masuk ke Dashboard"*).
- **CRUD Produk:**
  - Klik *"+ Tambah Produk Baru"* untuk memasukkan produk rajutan atau aksesoris baru.
  - Klik ikon edit pada baris tabel untuk mengubah harga atau durasi PO.
  - Klik ikon tong sampah untuk menghapus produk dari katalog.
- **CRUD Testimoni Pelanggan:**
  - Klik *"+ Tambah Testimoni"* untuk memasukkan ulasan pembeli baru dengan pilihan bintang 1-5.
  - Klik tombol status *"Tampil / Sembunyi"* untuk menyembunyikan atau menampilkan ulasan di halaman publik.
- **Sinkronisasi Otomatis:**
  - Setelah Anda menambah produk atau testimoni di `admin.html`, buka atau segarkan (*refresh*) halaman `index.html` — produk dan ulasan baru Anda akan langsung tampil di antarmuka publik!
