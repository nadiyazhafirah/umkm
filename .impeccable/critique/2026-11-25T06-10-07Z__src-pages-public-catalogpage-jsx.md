---
target: katalog
total_score: 19
max_score: 40
na_heuristics: 
p0_count: 2
p1_count: 3
target_identity: "file:D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\CatalogPage.jsx"
target_fingerprint: "sha256:b7ddb5ef5c7ebd43ff8eca57264b7a2273281f0163cde3c1318dd37e5d2f28fc"
target_path: "D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\CatalogPage.jsx"
timestamp: 2026-11-25T06-10-07Z
slug: src-pages-public-catalogpage-jsx
---
# Kritik /katalog (CatalogPage.jsx) - 19/40 Poor
Method: dual-agent. Heuristik: 2,2,2,2,1,3,1,2,2,2.
Spesifisitas: template e-commerce generik; khas: badge PO jujur, kalkulasi keranjang campuran.
1. [P0] Rekening palsu "BCA 1234567890" OrderModal.jsx:151,451. -> harden
2. [P0/P1] Produk PO bisa dibeli via tab Ready, DP terlewat (OrderModal.jsx:224, whatsapp.js). -> harden
3. [P1] HP: grid 1 kolom (CatalogPage.jsx:454), 3 baris filter ~610px sebelum kartu, pil 28px, cari text-xs. -> layout, adapt
4. [P1] Unggah custom: window.open setelah await, diblokir IG/iOS (CustomRequestModal.jsx:114); kategori hardcoded. -> harden
5. [P1] Keranjang: varian Ready/PO berbagi id (CartContext.jsx:74-87); Kosongkan tanpa konfirmasi.
Detector: 390=11, 1440=8. Chip angka 10px (241,267,312), kontras #8C8084, placeholder 2.5:1, skipped heading h1->h3.
Lintas halaman: alamat Alai Parak Kopi hardcoded vs Dadok di footer; modal tanpa dialog/Escape; WA hijau 2.0:1.
