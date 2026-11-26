---
target: galeri
total_score: 20
max_score: 36
na_heuristics: 10
p0_count: 0
p1_count: 3
target_identity: "file:D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\GalleryPage.jsx"
target_fingerprint: "sha256:59e04985d82698fcd7cac8fc8405d8939dd907950628bc9331abeb29ef1c92b0"
target_path: "D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\GalleryPage.jsx"
timestamp: 2026-11-25T06-10-07Z
slug: src-pages-public-gallerypage-jsx
---
# Kritik /galeri (GalleryPage.jsx) - 20/36 Acceptable
Method: dual-agent. Heuristik: 2,3,3,2,3,1,2,2,2,n/a.
Spesifisitas: masonry ala Pinterest; isinya tabel produk berlabel "arsip pesanan kustom" (86-88 vs 173).
1. [P1] Galeri = katalog berlabel ulang; masalah kejujuran. -> clarify, shape
2. [P1] Ubin mengempis sebelum gambar dimuat, layout shift; "0 dari 0" saat loading (274-280). -> harden
3. [P1] Caption hover-only; ubin div tanpa akses keyboard (267, 283). -> adapt
4. [P2] Lightbox kecil (max-w-xl, 58vh), panah 36px, tanpa swipe/dialog. -> polish, animate
5. [P2] Dua banner lebih dominan dari karya. -> distill
Detector: 390=6, 1440=7. Chip 10px (192,220), kontras 3.5-3.6:1.
