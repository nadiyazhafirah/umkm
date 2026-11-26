---
target: tentang
total_score: 21
max_score: 36
na_heuristics: 7
p0_count: 2
p1_count: 2
target_identity: "file:D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\AboutPage.jsx"
target_fingerprint: "sha256:ada6c46f1c7e185e46bac4309fd4970b4bcf4b71bdaa59d277c0ea962b9d0000"
target_path: "D:\\Muhamad Zikri - Full Stack Developer\\umkm\\src\\pages\\public\\AboutPage.jsx"
timestamp: 2026-11-25T06-10-08Z
slug: src-pages-public-aboutpage-jsx
---
# Kritik /tentang (AboutPage.jsx) - 21/36 Acceptable
Method: dual-agent. Heuristik: 3,2,3,1,2,3,n/a,2,2,3.
Spesifisitas: template About tanpa foto; paling rawan klaim karangan.
1. [P0] Timeline 2021/2023 belum terverifikasi + "ribuan karya" (AboutPage.jsx:14-33). -> clarify
2. [P0] Dua lokasi: timeline Alai Parak Kopi vs kartu peta Dadok. -> clarify
3. [P1] "tenang di, Shafina Craft" (136), *crochet* literal, text-xs. -> polish
4. [P1] Nol foto asli. -> bolder
5. [P2] "menghemat biaya pengiriman" menyesatkan (LocationMapSection.jsx:92); peta tanpa fallback. -> harden
Detector: 390=7, 1440=10. icon-tile-stack pilar, nested card peta, line-length 112ch.
