import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, RefreshCw, Images, ArrowRightLeft, Loader2 } from "lucide-react";
import GalleryItemModal from "../../components/admin/GalleryItemModal";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import ReorderButtons from "../../components/admin/ReorderButtons";
import { getGalleryItems, addGalleryItem, updateGalleryItem, deleteGalleryItem } from "../../lib/supabase/gallery";
import { getCategories } from "../../lib/supabase/categories";
import { getProducts, updateProduct } from "../../lib/supabase/products";
import { copyImageToFolder, deleteImageByPublicUrl } from "../../lib/supabase/storage";
import { useAdminToast } from "../../context/useAdminToast";

function sortByDisplayOrder(items) {
  return [...items].sort(
    (a, b) => (Number(a.display_order) || 0) - (Number(b.display_order) || 0) || new Date(b.created_at || 0) - new Date(a.created_at || 0)
  );
}

/**
 * Halaman Galeri Pesanan (AdminGalleryPage)
 * Mengelola foto hasil pesanan custom yang TIDAK dijual di Katalog (tabel gallery_items).
 * - Kartu foto 2 kolom di ponsel, urutan dengan tombol naik/turun, tampil/sembunyi + Urungkan.
 * - Produk lama yang dicentang "portofolio" bisa dipindahkan sekali tekan (fotonya disalin).
 */
export default function AdminGalleryPage() {
  const { showToast } = useAdminToast();
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [legacyPortfolioProducts, setLegacyPortfolioProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [isReordering, setIsReordering] = useState(false);
  const [isMigrating, setIsMigrating] = useState(false);

  const [modalState, setModalState] = useState({ isOpen: false, item: null });
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Langkah 1: Ambil foto galeri, kategori (untuk nama & filter), dan produk portofolio lama
  useEffect(() => {
    let ignore = false;
    Promise.all([getGalleryItems(false), getCategories().catch(() => []), getProducts().catch(() => [])])
      .then(([galleryData, categoryData, productData]) => {
        if (ignore) return;
        setItems(sortByDisplayOrder(Array.isArray(galleryData) ? galleryData : []));
        setCategories(Array.isArray(categoryData) ? categoryData : []);
        setLegacyPortfolioProducts(
          (Array.isArray(productData) ? productData : []).filter((product) => product.is_portfolio === true && product.image_url)
        );
        setLoadError("");
      })
      .catch((error) => {
        console.error("[AdminGalleryPage] Gagal memuat galeri:", { errorMessage: error?.message });
        if (ignore) return;
        if (reloadKey > 0 && !error?.isTableMissing) {
          showToast({ tone: "error", message: "Daftar belum berhasil diperbarui. Periksa koneksi." });
        } else {
          setLoadError(error?.message || "Galeri belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, [reloadKey, showToast]);

  function refreshInBackground() {
    setIsRefreshing(true);
    setReloadKey((prev) => prev + 1);
  }

  const categoryNameById = Object.fromEntries(categories.map((category) => [category.id, category.name]));
  const nextDisplayOrder = items.reduce((max, item) => Math.max(max, Number(item.display_order) || 0), 0) + 1;

  // Langkah 2: Pindahkan urutan (dinormalkan 1..n, hanya yang berubah disimpan)
  async function handleMove(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const reordered = [...items];
    [reordered[index], reordered[targetIndex]] = [reordered[targetIndex], reordered[index]];
    const normalized = reordered.map((item, position) => ({ ...item, display_order: position + 1 }));
    const changed = normalized.filter((item) => Number(items.find((old) => old.id === item.id)?.display_order) !== item.display_order);

    const previous = items;
    setItems(normalized);
    setIsReordering(true);
    try {
      await Promise.all(changed.map((item) => updateGalleryItem(item.id, { display_order: item.display_order })));
    } catch (error) {
      console.error("[AdminGalleryPage.handleMove] Gagal menyimpan urutan:", { errorMessage: error?.message });
      setItems(previous);
      showToast({ tone: "error", message: "Urutan belum tersimpan. Periksa koneksi, lalu coba lagi." });
    } finally {
      setIsReordering(false);
    }
  }

  // Langkah 3: Tampilkan/sembunyikan dengan toast + Urungkan
  async function handleToggleActive(item) {
    const nextActive = !item.is_active;
    const patch = (value) => setItems((prev) => prev.map((row) => (row.id === item.id ? { ...row, is_active: value } : row)));
    patch(nextActive);
    try {
      await updateGalleryItem(item.id, { is_active: nextActive });
      showToast({
        message: nextActive ? `"${item.title}" tampil di Galeri.` : `"${item.title}" disembunyikan dari Galeri.`,
        actionLabel: "Urungkan",
        onAction: async () => {
          patch(item.is_active);
          try {
            await updateGalleryItem(item.id, { is_active: item.is_active });
          } catch {
            patch(nextActive);
            showToast({ tone: "error", message: "Gagal mengurungkan. Periksa koneksi, lalu coba lagi." });
          }
        },
      });
    } catch (error) {
      console.error("[AdminGalleryPage.handleToggleActive] Gagal memperbarui foto:", { errorMessage: error?.message });
      patch(item.is_active);
      showToast({ tone: "error", message: "Perubahan belum tersimpan. Periksa koneksi, lalu coba lagi." });
    }
  }

  // Langkah 4: Hapus foto galeri (file di Storage ikut dihapus)
  async function handleConfirmDelete() {
    if (!itemToDelete) return;
    try {
      setIsDeleting(true);
      setDeleteError("");
      await deleteGalleryItem(itemToDelete.id);
      deleteImageByPublicUrl(itemToDelete.image_url);
      setItems((prev) => prev.filter((row) => row.id !== itemToDelete.id));
      showToast({ message: `"${itemToDelete.title}" dihapus dari Galeri.` });
      setItemToDelete(null);
    } catch (error) {
      console.error("[AdminGalleryPage.handleConfirmDelete] Gagal menghapus foto:", { errorMessage: error?.message });
      setDeleteError(error?.message || "Foto belum berhasil dihapus. Periksa koneksi, lalu coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  }

  // Langkah 5: Pindahkan produk lama berlabel "portofolio" ke Galeri.
  // Foto DISALIN ke folder gallery/ agar galeri tidak rusak bila produknya kelak dihapus.
  // Produk tetap ada di Katalog; hanya penanda portofolionya yang dilepas.
  async function handleMigrateLegacy() {
    if (isMigrating || legacyPortfolioProducts.length === 0) return;
    setIsMigrating(true);
    let order = nextDisplayOrder;
    let movedCount = 0;
    try {
      for (const product of legacyPortfolioProducts) {
        const { publicUrl } = await copyImageToFolder(product.image_url, "gallery");
        await addGalleryItem({
          image_url: publicUrl,
          title: (product.name || "Pesanan custom").slice(0, 120),
          caption: product.portfolio_caption || null,
          category_id: categoryNameById[product.category] ? product.category : null,
          display_order: order,
          is_active: true,
        });
        await updateProduct(product.id, { is_portfolio: false });
        order += 1;
        movedCount += 1;
      }
      showToast({ message: `${movedCount} foto portofolio lama dipindahkan ke Galeri.` });
    } catch (error) {
      console.error("[AdminGalleryPage.handleMigrateLegacy] Pemindahan terhenti:", {
        movedCount,
        totalCount: legacyPortfolioProducts.length,
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
      });
      showToast({
        tone: "error",
        message: `Pemindahan terhenti setelah ${movedCount} foto. Periksa koneksi, lalu tekan Pindahkan lagi untuk melanjutkan.`,
      });
    } finally {
      setIsMigrating(false);
      refreshInBackground();
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-serif-heading text-2xl md:text-3xl font-bold text-[#2E2427] leading-tight">Galeri Pesanan</h1>
          <p className="text-sm text-[#5E5256] mt-1">Foto hasil pesanan custom. Tampil di halaman Galeri, tidak dijual di Katalog.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshInBackground}
            disabled={isRefreshing || Boolean(loadError)}
            aria-label="Muat ulang galeri"
            className="w-11 h-11 rounded-xl bg-white border border-[#E3D5DA] hover:bg-[#FAF6F7] text-[#4F4347] flex items-center justify-center cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin motion-reduce:animate-none" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setModalState({ isOpen: true, item: null })}
            disabled={Boolean(loadError)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Foto</span>
          </button>
        </div>
      </div>

      {/* Penawaran pemindahan data lama (hanya muncul bila masih ada produk berlabel portofolio) */}
      {!isLoading && !loadError && legacyPortfolioProducts.length > 0 && (
        <div className="p-4 rounded-2xl bg-[#FFF8E6] border border-[#F2DFAE] flex flex-col sm:flex-row sm:items-center gap-3">
          <p className="flex-1 text-sm text-[#4A3A00]">
            Ada {legacyPortfolioProducts.length} produk yang dulu dicentang "portofolio". Pindahkan fotonya ke Galeri ini? Produknya tetap ada di Katalog.
          </p>
          <button
            type="button"
            onClick={handleMigrateLegacy}
            disabled={isMigrating}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-[#2E2427] hover:bg-[#4F4347] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
          >
            {isMigrating ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <ArrowRightLeft className="w-4 h-4" />}
            <span>{isMigrating ? "Memindahkan..." : "Pindahkan"}</span>
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="aspect-4/5 rounded-2xl bg-white border border-[#EFE6E9] animate-pulse motion-reduce:animate-none" />
          ))}
        </div>
      ) : loadError ? (
        <div role="alert" className="p-8 text-center bg-white rounded-2xl border border-[#F5D5D8]">
          <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">{loadError}</p>
          <button
            type="button"
            onClick={() => {
              setIsLoading(true);
              setLoadError("");
              setReloadKey((prev) => prev + 1);
            }}
            className="mt-4 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <Images className="w-7 h-7 text-[#B84A5E] mx-auto" aria-hidden="true" />
          <p className="mt-2 text-sm md:text-[15px] text-[#4F4347]">
            Belum ada foto pesanan. Halaman Galeri tetap menampilkan foto katalog.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((item, index) => (
            <li
              key={item.id}
              className={`rounded-2xl border border-[#EFE6E9] overflow-hidden flex flex-col ${item.is_active ? "bg-white" : "bg-[#FAF6F7]"}`}
            >
              <div className="relative aspect-square bg-[#FAF6F7]">
                <img src={item.image_url} alt="" loading="lazy" className="w-full h-full object-cover" />
                {!item.is_active && (
                  <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[11px] md:text-xs font-semibold bg-white/95 text-[#4F4347]">
                    Disembunyikan
                  </span>
                )}
              </div>
              <div className="p-3 flex-1 flex flex-col gap-1">
                <p className="text-sm font-semibold text-[#2E2427] leading-snug line-clamp-2">{item.title}</p>
                {item.category_id && categoryNameById[item.category_id] && (
                  <p className="text-xs md:text-sm text-[#5E5256]">{categoryNameById[item.category_id]}</p>
                )}
                {item.caption && <p className="text-xs md:text-sm text-[#5E5256] line-clamp-2">{item.caption}</p>}
              </div>
              <div className="px-2 pb-2 pt-1 border-t border-[#EFE6E9] space-y-1.5">
                {/* Di kartu sempit (ponsel 2 kolom), tombol edit/hapus turun ke baris kedua */}
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <ReorderButtons
                    itemLabel={item.title}
                    isFirst={index === 0}
                    isLast={index === items.length - 1}
                    disabled={isReordering}
                    onMoveUp={() => handleMove(index, -1)}
                    onMoveDown={() => handleMove(index, 1)}
                  />
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => setModalState({ isOpen: true, item })}
                      aria-label={`Edit foto ${item.title}`}
                      className="w-11 h-11 rounded-xl text-[#4F4347] hover:bg-[#FAF6F7] flex items-center justify-center cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError("");
                        setItemToDelete(item);
                      }}
                      aria-label={`Hapus foto ${item.title}`}
                      className="w-11 h-11 rounded-xl text-[#9A3849] hover:bg-[#FDF4F5] flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleActive(item)}
                  className="w-full min-h-11 rounded-xl border border-[#E3D5DA] bg-white text-sm font-semibold text-[#2E2427] cursor-pointer"
                >
                  {item.is_active ? "Sembunyikan" : "Tampilkan"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <GalleryItemModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, item: null })}
        onSuccess={(message) => {
          showToast({ message });
          refreshInBackground();
        }}
        itemToEdit={modalState.item}
        categories={categories}
        nextDisplayOrder={nextDisplayOrder}
      />

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleConfirmDelete}
        title={itemToDelete ? `Hapus "${itemToDelete.title}" dari Galeri?` : ""}
        description="Foto ini dihapus permanen. Untuk menyembunyikan sementara, pakai tombol Sembunyikan."
        isWorking={isDeleting}
        errorMessage={deleteError}
      />
    </div>
  );
}
