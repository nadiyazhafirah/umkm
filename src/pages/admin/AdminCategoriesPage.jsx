import { useState, useEffect, useMemo, useCallback } from "react";
import { Plus, Pencil, Trash2, FolderTree, RefreshCw, Eye, EyeOff } from "lucide-react";
import CategoryModal from "../../components/admin/CategoryModal";
import SubcategoryModal from "../../components/admin/SubcategoryModal";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import ReorderButtons from "../../components/admin/ReorderButtons";
import { getCategories, updateCategory, deleteCategory } from "../../lib/supabase/categories";
import { getSubcategories, updateSubcategory, deleteSubcategory } from "../../lib/supabase/subcategories";
import { getProducts } from "../../lib/supabase/products";
import { deleteImageByPublicUrl } from "../../lib/supabase/storage";
import { useAdminToast } from "../../context/useAdminToast";

const TABS = [
  { id: "categories", label: "Kategori" },
  { id: "subcategories", label: "Jenis Produk" },
];

// Urutkan berdasarkan nomor urut tampil (displayOrder), nama sebagai penentu bila sama
function sortByDisplayOrder(items) {
  return [...items].sort(
    (a, b) => (Number(a.displayOrder) || 0) - (Number(b.displayOrder) || 0) || String(a.name).localeCompare(String(b.name))
  );
}

/**
 * Halaman Kategori & Jenis Produk (subkategori) di dashboard admin.
 * - Tanpa istilah teknis (kode slug ada di "Pengaturan lanjutan" pada formulir).
 * - Urutan tampil diatur dengan tombol naik/turun 44px.
 * - Sembunyikan/tampilkan berlabel jelas, dengan toast + Urungkan.
 */
export default function AdminCategoriesPage() {
  const { showToast } = useAdminToast();
  const [activeTab, setActiveTab] = useState("categories");
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [isReordering, setIsReordering] = useState(false);

  const [categoryModal, setCategoryModal] = useState({ isOpen: false, item: null });
  const [subcategoryModal, setSubcategoryModal] = useState({ isOpen: false, item: null });
  const [deleteTarget, setDeleteTarget] = useState(null); // { type: "category" | "subcategory", item }
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Langkah 1: Ambil kategori, jenis, dan produk (untuk jumlah produk per item)
  const loadData = useCallback(async ({ isBackground = false } = {}) => {
    try {
      const [categoryData, subcategoryData, productData] = await Promise.all([
        getCategories({ activeOnly: false }),
        getSubcategories({ activeOnly: false }),
        getProducts({ category: "all", status: "all" }),
      ]);
      setCategories(sortByDisplayOrder(categoryData || []));
      setSubcategories(sortByDisplayOrder(subcategoryData || []));
      setProducts(Array.isArray(productData) ? productData : []);
      setLoadError("");
    } catch (error) {
      console.error("[AdminCategoriesPage.loadData] Gagal memuat kategori:", { errorMessage: error?.message });
      if (isBackground) showToast({ tone: "error", message: "Daftar belum berhasil diperbarui. Periksa koneksi." });
      else setLoadError("Kategori belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [showToast]);

  // Muat ulang di latar: indikator dinyalakan di sini (bukan di dalam efek) lalu data diambil ulang
  function refreshInBackground() {
    setIsRefreshing(true);
    loadData({ isBackground: true });
  }

  // Langkah 1.1: Muat awal saat halaman dibuka (setState hanya di dalam callback promise)
  useEffect(() => {
    let ignore = false;
    Promise.all([
      getCategories({ activeOnly: false }),
      getSubcategories({ activeOnly: false }),
      getProducts({ category: "all", status: "all" }),
    ])
      .then(([categoryData, subcategoryData, productData]) => {
        if (ignore) return;
        setCategories(sortByDisplayOrder(categoryData || []));
        setSubcategories(sortByDisplayOrder(subcategoryData || []));
        setProducts(Array.isArray(productData) ? productData : []);
      })
      .catch((error) => {
        console.error("[AdminCategoriesPage] Gagal memuat kategori:", { errorMessage: error?.message });
        if (!ignore) setLoadError("Kategori belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 2: Jumlah produk per kategori & per jenis
  const productCountByCategory = useMemo(() => {
    const counts = {};
    products.forEach((product) => {
      counts[product.category] = (counts[product.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const productCountBySubcategory = useMemo(() => {
    const counts = {};
    products.forEach((product) => {
      if (product.subcategory) counts[product.subcategory] = (counts[product.subcategory] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Langkah 3: Pindahkan urutan (tukar posisi dengan tetangga, lalu simpan nomor urut yang berubah)
  async function handleMove(type, index, direction) {
    const list = type === "category" ? categories : subcategories;
    const setList = type === "category" ? setCategories : setSubcategories;
    const updateFn = type === "category" ? updateCategory : updateSubcategory;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;

    const reordered = [...list];
    [reordered[index], reordered[targetIndex]] = [reordered[targetIndex], reordered[index]];
    // Nomor urut dinormalkan 1..n agar tidak ada nomor ganda
    const normalized = reordered.map((item, position) => ({ ...item, displayOrder: position + 1 }));
    const changed = normalized.filter((item, position) => Number(list.find((old) => old.id === item.id)?.displayOrder) !== position + 1);

    const previousList = list;
    setList(normalized);
    setIsReordering(true);
    try {
      await Promise.all(changed.map((item) => updateFn(item.id, { displayOrder: item.displayOrder })));
    } catch (error) {
      console.error("[AdminCategoriesPage.handleMove] Gagal menyimpan urutan:", { type, errorMessage: error?.message });
      setList(previousList);
      showToast({ tone: "error", message: "Urutan belum tersimpan. Periksa koneksi, lalu coba lagi." });
    } finally {
      setIsReordering(false);
    }
  }

  // Langkah 4: Sembunyikan/tampilkan dengan toast + Urungkan
  async function handleToggleActive(type, item) {
    const setList = type === "category" ? setCategories : setSubcategories;
    const updateFn = type === "category" ? updateCategory : updateSubcategory;
    const nextActive = !item.isActive;
    const patch = (value) => setList((prev) => prev.map((row) => (row.id === item.id ? { ...row, isActive: value } : row)));

    patch(nextActive);
    try {
      await updateFn(item.id, { isActive: nextActive });
      showToast({
        message: nextActive ? `"${item.name}" ditampilkan di katalog.` : `"${item.name}" disembunyikan dari katalog.`,
        actionLabel: "Urungkan",
        onAction: async () => {
          patch(item.isActive);
          try {
            await updateFn(item.id, { isActive: item.isActive });
          } catch {
            patch(nextActive);
            showToast({ tone: "error", message: "Gagal mengurungkan. Periksa koneksi, lalu coba lagi." });
          }
        },
      });
    } catch (error) {
      patch(item.isActive);
      showToast({ tone: "error", message: error?.message || "Perubahan belum tersimpan. Silakan coba lagi." });
    }
  }

  // Langkah 5: Hapus (pesan error tampil di dalam dialog)
  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    const { type, item } = deleteTarget;
    try {
      setIsDeleting(true);
      setDeleteError("");
      if (type === "category") {
        await deleteCategory(item.id);
        // Foto sampul kategori ikut dihapus dari Storage
        deleteImageByPublicUrl(item.coverImageUrl);
        setCategories((prev) => prev.filter((row) => row.id !== item.id));
      } else {
        await deleteSubcategory(item.id);
        setSubcategories((prev) => prev.filter((row) => row.id !== item.id));
      }
      showToast({ message: `"${item.name}" dihapus.` });
      setDeleteTarget(null);
    } catch (error) {
      setDeleteError(error?.message || "Belum berhasil dihapus. Silakan coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  }

  function getCategoryName(categoryId) {
    return categories.find((cat) => cat.id === categoryId)?.name || "Kategori terhapus";
  }

  const isCategoryTab = activeTab === "categories";
  const activeList = isCategoryTab ? categories : subcategories;
  const nextDisplayOrder = (activeList.reduce((max, item) => Math.max(max, Number(item.displayOrder) || 0), 0) || 0) + 1;

  const iconButtonClass = "w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer";

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-serif-heading text-2xl md:text-3xl font-bold text-[#2E2427] leading-tight">Kategori</h1>
          <p className="text-sm text-[#5E5256] mt-1">Kelompok produk dan lama pengerjaan Pre-Order per jenis.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshInBackground}
            disabled={isRefreshing}
            aria-label="Muat ulang"
            className="w-11 h-11 rounded-xl bg-white border border-[#E3D5DA] hover:bg-[#FAF6F7] text-[#4F4347] flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin motion-reduce:animate-none" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() =>
              isCategoryTab ? setCategoryModal({ isOpen: true, item: null }) : setSubcategoryModal({ isOpen: true, item: null })
            }
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isCategoryTab ? "Tambah Kategori" : "Tambah Jenis"}</span>
          </button>
        </div>
      </div>

      {/* Tab */}
      <div role="tablist" aria-label="Kategori atau jenis produk" className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white border border-[#EFE6E9] sm:inline-grid">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const count = tab.id === "categories" ? categories.length : subcategories.length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-11 px-4 rounded-xl text-sm font-semibold cursor-pointer ${
                isActive ? "bg-[#FBF0F2] text-[#9A3849]" : "text-[#4F4347] hover:bg-[#FAF6F7]"
              }`}
            >
              {tab.label} <span className="tabular-nums font-normal">({count})</span>
            </button>
          );
        })}
      </div>

      {!isCategoryTab && (
        <p className="text-sm text-[#5E5256] max-w-prose">
          Jenis produk menentukan lama pengerjaan Pre-Order. Ubah harinya di sini, dan semua produk berjenis itu ikut berubah.
        </p>
      )}

      {isLoading ? (
        <div className="space-y-3" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-20 rounded-2xl bg-white border border-[#EFE6E9] animate-pulse motion-reduce:animate-none" />
          ))}
        </div>
      ) : loadError ? (
        <div role="alert" className="p-8 text-center bg-white rounded-2xl border border-[#F5D5D8]">
          <p className="text-sm md:text-[15px] font-semibold text-[#2E2427]">{loadError}</p>
          <button
            type="button"
            onClick={() => {
              setIsLoading(true);
              loadData();
            }}
            className="mt-4 min-h-11 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : activeList.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <FolderTree className="w-7 h-7 text-[#B84A5E] mx-auto" aria-hidden="true" />
          <p className="mt-2 font-semibold text-[#2E2427]">{isCategoryTab ? "Belum ada kategori" : "Belum ada jenis produk"}</p>
          <p className="mt-1 text-sm text-[#5E5256]">
            {isCategoryTab ? "Contoh kategori: Rajutan, Aksesoris, Souvenir." : "Contoh jenis: Tas Rajut, Bros, Gantungan Kunci."}
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {activeList.map((item, index) => {
            const productCount = isCategoryTab ? productCountByCategory[item.id] || 0 : productCountBySubcategory[item.id] || 0;
            const type = isCategoryTab ? "category" : "subcategory";
            return (
              <li
                key={item.id}
                className={`bg-white rounded-2xl border border-[#EFE6E9] p-3 flex flex-col sm:flex-row sm:items-center gap-3 ${
                  item.isActive ? "" : "bg-[#FAF6F7]"
                }`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {isCategoryTab && (
                    <div className="w-12 h-12 rounded-xl bg-[#F5EDF0] overflow-hidden shrink-0">
                      {item.coverImageUrl && <img src={item.coverImageUrl} alt="" className="w-full h-full object-cover" />}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-[15px] text-[#2E2427] leading-snug">
                      {item.name}
                      {!item.isActive && <span className="ml-2 text-xs md:text-sm font-medium text-[#9A3849]">Disembunyikan</span>}
                    </p>
                    <p className="text-sm text-[#5E5256]">
                      {productCount} produk · PO ~{isCategoryTab ? item.defaultPoDays : item.poDurationDays} hari
                      {!isCategoryTab && Array.isArray(item.categoryIds) && item.categoryIds.length > 0 && (
                        <> · {item.categoryIds.map(getCategoryName).join(", ")}</>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-1">
                  <ReorderButtons
                    itemLabel={item.name}
                    isFirst={index === 0}
                    isLast={index === activeList.length - 1}
                    disabled={isReordering}
                    onMoveUp={() => handleMove(type, index, -1)}
                    onMoveDown={() => handleMove(type, index, 1)}
                  />
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(type, item)}
                      aria-label={item.isActive ? `Sembunyikan ${item.name}` : `Tampilkan ${item.name}`}
                      title={item.isActive ? "Sembunyikan" : "Tampilkan"}
                      className={`${iconButtonClass} text-[#4F4347] hover:bg-[#FAF6F7]`}
                    >
                      {item.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        isCategoryTab ? setCategoryModal({ isOpen: true, item }) : setSubcategoryModal({ isOpen: true, item })
                      }
                      aria-label={`Edit ${item.name}`}
                      className={`${iconButtonClass} text-[#4F4347] hover:bg-[#FAF6F7]`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError("");
                        setDeleteTarget({ type, item });
                      }}
                      aria-label={`Hapus ${item.name}`}
                      className={`${iconButtonClass} text-[#9A3849] hover:bg-[#FDF4F5]`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <CategoryModal
        isOpen={categoryModal.isOpen}
        onClose={() => setCategoryModal({ isOpen: false, item: null })}
        onSuccess={(message) => {
          showToast({ message });
          refreshInBackground();
        }}
        categoryToEdit={categoryModal.item}
        existingIds={categories.map((cat) => cat.id)}
        nextDisplayOrder={nextDisplayOrder}
      />

      <SubcategoryModal
        isOpen={subcategoryModal.isOpen}
        onClose={() => setSubcategoryModal({ isOpen: false, item: null })}
        onSuccess={(message) => {
          showToast({ message });
          refreshInBackground();
        }}
        subcategoryToEdit={subcategoryModal.item}
        availableCategories={categories}
        existingIds={subcategories.map((sub) => sub.id)}
        nextDisplayOrder={nextDisplayOrder}
        productCountById={productCountBySubcategory}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title={deleteTarget ? `Hapus "${deleteTarget.item.name}"?` : ""}
        description={
          deleteTarget?.type === "category"
            ? "Kategori akan hilang dari katalog. Produk di dalamnya tidak ikut terhapus, tetapi perlu dipindah ke kategori lain."
            : "Jenis ini akan dihapus. Produk berjenis ini tidak ikut terhapus dan akan memakai lama pengerjaan dari kategorinya."
        }
        isWorking={isDeleting}
        errorMessage={deleteError}
      />
    </div>
  );
}
