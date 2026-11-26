---
target: beranda (kritik ulang)
total_score: 23
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 3
target_identity: "file:D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\HomePage.jsx"
target_fingerprint: "sha256:947332724911a520ea0b9008d4081257442477c16e40caf9f1c322d6b371c310"
target_path: "D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\HomePage.jsx"
timestamp: 2026-11-25T06-05-31Z
slug: src-pages-public-homepage-jsx
---
# Kritik Beranda ulang (src/pages/public/HomePage.jsx)
Method: dual-agent (A: design review, B: detector)

Skor: H1 3, H2 3, H3 2, H4 2, H5 2, H6 3, H7 n/a, H8 2, H9 3, H10 3. Total 23/36 (Acceptable, 64%). Sebelumnya 21/36.

Spesifisitas: ~40% khas (StitchDivider, formulir acara, tab Ready/PO). Kerangka seksi masih template; foto hero admin (bros akrilik) bertentangan dengan judul rajutan.

Detector: JSX 0; URL 390px 11, 1440px 11 (sebelumnya 18/19). Asli: kontras caption hero 2.2-2.4:1 HeroSection.jsx:151; placeholder 4.0:1 EventOrderSection.jsx:84; line-length FAQ HomeFaqSection.jsx:126; 7 straggler (tidak ada text-wrap pretty). Positif palsu: badge 11px, cream-palette.

Masalah prioritas:
1. [P1] Kartu produk rusak di 390px: tombol keranjang terpotong (grid-cols-5 + min-w-11, ProductCard.jsx:157), badge bertabrakan, overflow horizontal 1px. -> adapt
2. [P1] Produk PO bisa dipesan via tab Ready, DP 20% terlewat (OrderModal.jsx:224). -> harden
3. [P1] Koleksi Beranda menampilkan produk tanpa harga lebih dulu; testimoni menyebut alamat berbeda. -> clarify
4. [P2] Layar pertama HP: bar pengumuman berkedip, subjudul admin panjang, pt-32 berlebih, FAB menutupi CTA. -> layout
5. [P2] A11y modal: tanpa role dialog/Escape/focus trap, stepper 28px, text-xs untuk rincian uang, tombol WA MobileDrawer kontras ~2:1, ikon sosial 36px. -> audit

Persona: pembeli hadiah IG, panitia 100+ pcs, Jordan, Riley.
Minor: Fraunces bold berlebihan, ikon Users salah makna, link footer ~20px, monogram navbar.
