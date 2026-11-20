import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utilitas Penggabung Kelas Tailwind CSS (Junior-Friendly Helper)
 * 
 * Fungsi ini menggabungkan kelas conditional (via clsx) dan menyelesaikan konflik kelas
 * Tailwind (via tailwind-merge) agar styling komponen selalu konsisten.
 * 
 * Langkah 1: Menerima kumpulan string atau kondisi kelas.
 * Langkah 2: Memproses dengan clsx untuk menyaring nilai boolean/falsy.
 * Langkah 3: Menggabungkan dan meresolusi bentrok styling dengan twMerge.
 */
export function cn(...inputs) {
  // Langkah 1 & 2 & 3: Proses penggabungan kelas bebas konflik
  return twMerge(clsx(inputs));
}
