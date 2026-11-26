---
target: tinjau halaman beranda
total_score: 21
max_score: 36
na_heuristics: 7
p0_count: 1
p1_count: 2
target_identity: "file:D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\HomePage.jsx"
target_fingerprint: "sha256:891299e36d4c6f13888564ee56fe6f40aa496d817e3d3cac0ed0f55af4dda691"
target_path: "D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\HomePage.jsx"
timestamp: 2026-11-25T05-19-10Z
slug: src-pages-public-homepage-jsx
---
# Kritik Beranda (src/pages/public/HomePage.jsx)
Method: dual-agent (A: design review, B: detector)

Skor heuristik: H1 2, H2 3, H3 3, H4 2, H5 1, H6 3, H7 n/a, H8 2, H9 2, H10 3. Total 21/36 (Acceptable, 58%).

Spesifisitas: template rapi, ~30% khas produk. Tidak ada isyarat material (benang, tangan pengrajin, Padang). Foto produk asli tidak tampil di layar pertama HP.

Detector: sumber JSX 0 temuan (mode regex); URL 390px 18, 1440px 19. Asli: text-[10px] ProductCard.jsx:72; kontras 3.8:1 ProductCard.jsx:98; 1.8:1 HowToOrderSection.jsx:117,152; skipped-heading HeroSection.jsx:128, TestimonialCard.jsx:49; pulsing-dot HeroSection.jsx:84; nested-cards HomeStudioSection.jsx:91; line-length HomeFaqSection.jsx:130. Positif palsu (diwajibkan spesifikasi): overused-font, cream-palette, badge 11px.

Masalah prioritas:
1. [P0] Placeholder/data palsu bocor ke pembeli: teks admin sebagai alamat (HomeStudioSection.jsx:12, Footer.jsx:158); nomor WA palsu 6281234567890 di 17 tempat; href="" peta. -> harden
2. [P1] Produk tidak terlihat di layar pertama HP (HeroSection.jsx:94,156). -> layout, distill
3. [P1] Tidak ada jalur souvenir acara / pesanan banyak. -> shape
4. [P2] Durasi PO & kategori tidak konsisten dengan hierarki subkategori (ProductCard.jsx:42, HowToOrderSection.jsx:51, HomeFaqSection.jsx:19); "Kriya Studio" di semua kartu; ongkir luar Padang tidak disebut. -> clarify
5. [P2] A11y & gerak: focus FAQ, ARIA tab, reduced-motion testimoni & FAB, tombol 38px, teks 10px, kontras. -> audit, harden

Persona: Jordan, Riley (rating || 5 jadi 5 bintang), Casey, Nisa (pembeli hadiah IG), Panitia 150 souvenir.

Minor: perataan judul campur, kutipan miring 12px, panah slider hero hover-only, monogram navbar bukan logo resmi, penutup halaman lemah, pil dekoratif hero & studio (aturan 11), CTA #B84A5E di luar token.
