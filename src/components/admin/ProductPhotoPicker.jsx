import { useEffect, useState } from "react";
import { Search, Loader2, ImageOff } from "lucide-react";
import AdminDialog from "./AdminDialog";
import { getProducts } from "../../lib/supabase/products";

/**
 * Dialog Pemilih Foto dari Katalog (ProductPhotoPicker)
 * Menampilkan foto semua produk yang sudah punya foto, agar admin bisa memakai ulang
 * foto katalog (misal untuk slide Beranda) tanpa mengunggah lagi.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {(product: Object) => Promise<void>} props.onSelect - Dipanggil saat foto diketuk; dialog
 *   menunggu prosesnya (misal menyalin file) lalu menutup sendiri bila berhasil.
 * @param {string} [props.title]
 */
export default function ProductPhotoPicker({ isOpen, onClose, onSelect, title = "Pilih foto dari katalog" }) {
  // Konten baru dipasang saat dialog dibuka, sehingga data selalu segar setiap kali dibuka
  return isOpen ? <ProductPhotoPickerContent onClose={onClose} onSelect={onSelect} title={title} /> : null;
}

function ProductPhotoPickerContent({ onClose, onSelect, title }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectingId, setSelectingId] = useState(null);
  const [selectError, setSelectError] = useState("");

  // Langkah 1: Ambil produk yang punya foto
  useEffect(() => {
    let ignore = false;
    getProducts()
      .then((data) => {
        if (ignore) return;
        setProducts((Array.isArray(data) ? data : []).filter((product) => product.image_url));
        setLoadError("");
      })
      .catch((error) => {
        console.error("[ProductPhotoPicker] Gagal memuat foto katalog:", { errorMessage: error?.message });
        if (!ignore) setLoadError("Foto katalog belum berhasil dimuat. Periksa koneksi, lalu coba lagi.");
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // Langkah 2: Foto diketuk -> tunggu proses induk (menyalin file), tutup bila berhasil
  async function handleSelect(product) {
    if (selectingId) return;
    try {
      setSelectingId(product.id);
      setSelectError("");
      await onSelect(product);
      onClose();
    } catch (error) {
      console.error("[ProductPhotoPicker.handleSelect] Gagal memakai foto:", {
        productId: product.id,
        errorMessage: error?.message,
      });
      setSelectError(error?.message || "Foto belum berhasil dipakai. Silakan coba lagi.");
    } finally {
      setSelectingId(null);
    }
  }

  const keyword = searchQuery.trim().toLowerCase();
  const visibleProducts = keyword
    ? products.filter((product) => (product.name || "").toLowerCase().includes(keyword))
    : products;

  return (
    <AdminDialog
      isOpen
      onClose={onClose}
      title={title}
      description="Ketuk foto untuk memakainya. Foto disalin, jadi foto produk di katalog tidak berubah."
      isBusy={Boolean(selectingId)}
    >
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#5E5256] absolute inset-y-0 left-3.5 my-auto pointer-events-none" aria-hidden="true" />
          <label htmlFor="product-photo-search" className="sr-only">
            Cari nama produk
          </label>
          <input
            id="product-photo-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Cari nama produk"
            className="w-full min-h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#E3D5DA] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E]"
          />
        </div>

        {selectError && (
          <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-sm text-[#8F2939]">
            {selectError}
          </p>
        )}

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" aria-hidden="true">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-square rounded-2xl bg-[#FAF6F7] animate-pulse motion-reduce:animate-none" />
            ))}
          </div>
        ) : loadError ? (
          <div role="alert" className="p-6 text-center rounded-2xl bg-[#FDF4F5]">
            <p className="text-sm text-[#8F2939]">{loadError}</p>
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setLoadError("");
                setReloadKey((prev) => prev + 1);
              }}
              className="mt-3 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#FAF6F7]">
            <ImageOff className="w-6 h-6 text-[#B84A5E] mx-auto" aria-hidden="true" />
            <p className="mt-2 text-sm text-[#4F4347]">
              {keyword ? `Tidak ada produk yang cocok dengan "${searchQuery.trim()}".` : "Belum ada produk yang punya foto."}
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {visibleProducts.map((product) => {
              const isSelecting = selectingId === product.id;
              return (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(product)}
                    disabled={Boolean(selectingId)}
                    aria-label={`Pakai foto ${product.name}`}
                    className="group w-full text-left rounded-2xl border border-[#EFE6E9] bg-white overflow-hidden hover:border-[#B84A5E] disabled:opacity-60 cursor-pointer transition-colors duration-150"
                  >
                    <span className="relative block aspect-square bg-[#FAF6F7]">
                      <img src={product.image_url} alt="" loading="lazy" className="w-full h-full object-cover" />
                      {isSelecting && (
                        <span className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center gap-1 text-sm text-[#2E2427]">
                          <Loader2 className="w-5 h-5 text-[#B84A5E] animate-spin motion-reduce:animate-none" aria-hidden="true" />
                          Menyiapkan foto...
                        </span>
                      )}
                    </span>
                    <span className="block px-2.5 py-2 text-sm font-medium text-[#2E2427] line-clamp-2 min-h-11">
                      {product.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </AdminDialog>
  );
}
