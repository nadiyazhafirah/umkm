/**
 * Utilitas Kode Unik (Slug) untuk Kategori & Subkategori
 * Pemilik toko tidak perlu mengetik kode teknis: kode dibuat otomatis dari nama,
 * dan diberi akhiran angka bila nama yang sama sudah dipakai.
 */

// Langkah 1: Ubah nama menjadi kode huruf kecil tanpa spasi, misal "Tas Rajut" -> "tas-rajut"
export function toSlug(name) {
  return String(name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Langkah 2: Pastikan kode belum dipakai; bila sudah, tambahkan "-2", "-3", dan seterusnya
export function toUniqueSlug(name, existingIds = []) {
  const baseSlug = toSlug(name) || "item";
  if (!existingIds.includes(baseSlug)) return baseSlug;
  let counter = 2;
  while (existingIds.includes(`${baseSlug}-${counter}`)) counter += 1;
  return `${baseSlug}-${counter}`;
}
