import { useState, useEffect, useMemo, useCallback } from "react";
import { Plus, Search, Pencil, Trash2, Star, Package, RefreshCw } from "lucide-react";
import ProductModal from "../../components/admin/ProductModal";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { getProducts, updateProduct, deleteProduct } from "../../lib/supabase/products";
import { deleteImageByPublicUrl } from "../../lib/supabase/storage";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";
import { formatRupiah } from "../../lib/utils/whatsapp";
import { enrichProductsWithMeta } from "../../lib/utils/productMeta";
import { useAdminToast } from "../../context/useAdminToast";

const STATUS_FILTERS = [
  { id: "all", label: "Semua" },
  { id: "ready", label: "Ready" },
  { id: "po", label: "Pre-Order" },
];

// Sakelar status berlabel "Ready | PO" (lebih jelas daripada pil yang terlihat seperti badge)
function StatusSwitch({ product, onChange }) {
  const isReady = product.status === "ready";
  return (
    <div role="group" aria-label={`Status stok ${product.name}`} className="inline-flex p-1 rounded-xl bg-[#FAF6F7] border border-[#EFE6E9]">
      {[
        { id: "ready", label: "Ready" },
        { id: "po", label: "PO" },
      ].map((option) => {
        const isActive = (option.id === "ready") === isReady;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => !isActive && onChange(product, option.id)}
            className={`min-h-9 min-w-14 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              isActive
                ? option.id === "ready"
                  ? "bg-[#E8F5E9] text-[#256B29]"
                  : "bg-[#F3E8F5] text-[#6A3F6A]"
                : "text-[#5E5256] hover:text-[#2E2427]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function PriceText({ product }) {
  if (product.hide_price || Number(product.price) <= 0) {
    return <span className="text-sm font-medium text-[#9A3849]">Harga via WhatsApp</span>;
  }
  return (
    <span className="text-sm font-semibold text-[#2E2427] tabular-nums">
      {product.is_starting_price && <span className="font-normal text-[#5E5256]">Mulai </span>}
      {formatRupiah(product.price)}
    </span>
  );
}

// Langkah 1: Halaman manajemen produk (mobile-first: kartu di ponsel, tabel di tablet/desktop)
export default function AdminProductsPage() {
  const { showToast } = useAdminToast();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Langkah 2: Ambil data. Muat ulang berikutnya berjalan di latar tanpa menghapus daftar (posisi gulir tetap).
  const loadData = useCallback(async ({ isBackground = false } = {}) => {
    try {
      const [productsData, categoriesData, subcategoriesData] = await Promise.all([
        getProducts({ category: "all", status: "all" }),
        getCategories({ activeOnly: false }),
        getSubcategories({ activeOnly: false }),
      ]);
      setProducts(Array.isArray(productsData) ? productsData : []);
      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      setSubcategories(Array.isArray(subcategoriesData) ? subcategoriesData : []);
      setLoadError("");
    } catch (error) {
      console.error("[AdminProductsPage.loadData] Gagal memuat produk:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
      });
      if (isBackground) showToast({ tone: "error", message: "Daftar belum berhasil diperbarui. Periksa koneksi." });
      else setLoadError("Katalog belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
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

  // Langkah 2.1: Muat awal saat halaman dibuka (setState hanya di dalam callback promise)
  useEffect(() => {
    let ignore = false;
    Promise.all([
      getProducts({ category: "all", status: "all" }),
      getCategories({ activeOnly: false }),
      getSubcategories({ activeOnly: false }),
    ])
      .then(([productsData, categoriesData, subcategoriesData]) => {
        if (ignore) return;
        setProducts(Array.isArray(productsData) ? productsData : []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setSubcategories(Array.isArray(subcategoriesData) ? subcategoriesData : []);
      })
      .catch((error) => {
        console.error("[AdminProductsPage] Gagal memuat produk:", { errorMessage: error?.message });
        if (!ignore) setLoadError("Katalog belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 3: Perkaya produk dengan durasi PO (subkategori -> kategori) & nama kategori, lalu saring
  const enrichedProducts = useMemo(
    () => enrichProductsWithMeta(products, { categories, subcategories }),
    [products, categories, subcategories]
  );
  const filteredProducts = enrichedProducts.filter((item) => {
    const keyword = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !keyword || item.name.toLowerCase().includes(keyword) || (item.description || "").toLowerCase().includes(keyword);
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Langkah 4: Perubahan cepat (status/favorit) yang optimis, dengan toast + Urungkan, dan pesan bila gagal
  async function applyQuickChange(product, fields, successMessage) {
    const previousFields = Object.fromEntries(Object.keys(fields).map((key) => [key, product[key]]));
    const patchLocal = (patch) => setProducts((prev) => prev.map((item) => (item.id === product.id ? { ...item, ...patch } : item)));

    patchLocal(fields);
    try {
      await updateProduct(product.id, fields);
      showToast({
        message: successMessage,
        actionLabel: "Urungkan",
        onAction: async () => {
          patchLocal(previousFields);
          try {
            await updateProduct(product.id, previousFields);
          } catch {
            patchLocal(fields);
            showToast({ tone: "error", message: "Gagal mengurungkan. Periksa koneksi, lalu coba lagi." });
          }
        },
      });
    } catch (error) {
      console.error("[AdminProductsPage.applyQuickChange] Gagal memperbarui produk:", {
        productId: product.id,
        fields,
        errorMessage: error?.message,
      });
      patchLocal(previousFields);
      showToast({ tone: "error", message: `Perubahan "${product.name}" belum tersimpan. Periksa koneksi, lalu coba lagi.` });
    }
  }

  function handleStatusChange(product, nextStatus) {
    applyQuickChange(
      product,
      { status: nextStatus },
      nextStatus === "ready" ? `"${product.name}" sekarang Ready Stock.` : `"${product.name}" sekarang Pre-Order.`
    );
  }

  function handleToggleFeatured(product) {
    const nextFeatured = !product.is_featured;
    applyQuickChange(
      product,
      { is_featured: nextFeatured },
      nextFeatured ? `"${product.name}" ditandai Terfavorit.` : `"${product.name}" tidak lagi Terfavorit.`
    );
  }

  // Langkah 5: Hapus produk (error tampil di dalam dialog)
  async function handleConfirmDelete() {
    if (!productToDelete) return;
    try {
      setIsDeleting(true);
      setDeleteError("");
      await deleteProduct(productToDelete.id);
      // Foto produk ikut dihapus dari Storage agar tidak menumpuk
      deleteImageByPublicUrl(productToDelete.image_url);
      setProducts((prev) => prev.filter((item) => item.id !== productToDelete.id));
      showToast({ message: `"${productToDelete.name}" dihapus dari katalog.` });
      setProductToDelete(null);
    } catch (error) {
      console.error("[AdminProductsPage.handleConfirmDelete] Gagal menghapus produk:", {
        productId: productToDelete.id,
        errorMessage: error?.message,
      });
      setDeleteError("Produk belum berhasil dihapus. Periksa koneksi, lalu coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  }

  function openEditor(product = null) {
    setProductToEdit(product);
    setIsModalOpen(true);
  }

  const hasActiveFilter = searchQuery.trim() || selectedCategory !== "all" || selectedStatus !== "all";
  const pillClass = (isActive) =>
    `min-h-11 px-4 rounded-full text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
      isActive ? "bg-[#2E2427] text-white" : "bg-white text-[#4F4347] border border-[#E3D5DA] hover:bg-[#FBF0F2]"
    }`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-serif-heading text-2xl md:text-3xl font-bold text-[#2E2427] leading-tight">Produk</h1>
          <p className="text-sm text-[#5E5256] mt-1">Foto, harga, dan status stok katalog.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshInBackground}
            disabled={isRefreshing}
            aria-label="Muat ulang daftar produk"
            className="w-11 h-11 rounded-xl bg-white border border-[#E3D5DA] hover:bg-[#FAF6F7] text-[#4F4347] flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin motion-reduce:animate-none" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => openEditor(null)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Produk</span>
          </button>
        </div>
      </div>

      {/* Pencarian & filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-[#5E5256] absolute inset-y-0 left-3.5 my-auto pointer-events-none" aria-hidden="true" />
          <label htmlFor="admin-product-search" className="sr-only">
            Cari produk
          </label>
          <input
            id="admin-product-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Cari nama produk"
            className="w-full min-h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#E3D5DA] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E]"
          />
        </div>
        <div role="group" aria-label="Saring status" className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto pb-1">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={selectedStatus === filter.id}
              onClick={() => setSelectedStatus(filter.id)}
              className={pillClass(selectedStatus === filter.id)}
            >
              {filter.label}
            </button>
          ))}
          <span className="w-px bg-[#E3D5DA] my-2 shrink-0" aria-hidden="true" />
          <button
            type="button"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={pillClass(selectedCategory === "all")}
          >
            Semua kategori
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={pillClass(selectedCategory === cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar */}
      {isLoading ? (
        <div className="space-y-3" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 rounded-2xl bg-white border border-[#EFE6E9] animate-pulse motion-reduce:animate-none" />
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
      ) : filteredProducts.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <Package className="w-7 h-7 text-[#B84A5E] mx-auto" aria-hidden="true" />
          <p className="mt-2 font-semibold text-[#2E2427]">{hasActiveFilter ? "Tidak ada produk yang cocok" : "Belum ada produk"}</p>
          <p className="mt-1 text-sm text-[#5E5256]">
            {hasActiveFilter ? "Ubah kata kunci atau filter." : "Tekan Tambah Produk untuk mengunggah karya pertama."}
          </p>
        </div>
      ) : (
        <>
          {/* Tabel tablet & desktop */}
          <div className="hidden md:block bg-white rounded-2xl border border-[#EFE6E9] overflow-hidden">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Daftar produk</caption>
              <thead className="bg-[#FAF6F7] text-[#4F4347]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-semibold">Produk</th>
                  <th scope="col" className="py-3 px-4 font-semibold">Harga</th>
                  <th scope="col" className="py-3 px-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 px-4 font-semibold">Estimasi PO</th>
                  <th scope="col" className="py-3 px-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE6E9]">
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF6F7] overflow-hidden shrink-0 flex items-center justify-center">
                          {product.image_url ? (
                            <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <Package className="w-5 h-5 text-[#75676B]" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#2E2427] leading-tight">{product.name}</p>
                          <p className="text-xs md:text-sm text-[#5E5256] mt-0.5">{product.category_name || "Tanpa kategori"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <PriceText product={product} />
                    </td>
                    <td className="py-3 px-4">
                      <StatusSwitch product={product} onChange={handleStatusChange} />
                    </td>
                    <td className="py-3 px-4 text-[#4F4347] tabular-nums">
                      {product.status === "ready" ? "Tidak berlaku" : product.po_duration_days ? `~${product.po_duration_days} hari` : "Belum diatur"}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(product)}
                          aria-pressed={Boolean(product.is_featured)}
                          aria-label={`Terfavorit: ${product.name}`}
                          className={`w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer ${
                            product.is_featured ? "text-[#9A3849] bg-[#FBF0F2]" : "text-[#5E5256] hover:bg-[#FAF6F7]"
                          }`}
                        >
                          <Star className={`w-4 h-4 ${product.is_featured ? "fill-[#B84A5E]" : ""}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditor(product)}
                          aria-label={`Edit ${product.name}`}
                          className="w-11 h-11 rounded-xl text-[#4F4347] hover:bg-[#FAF6F7] flex items-center justify-center cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteError("");
                            setProductToDelete(product);
                          }}
                          aria-label={`Hapus ${product.name}`}
                          className="w-11 h-11 rounded-xl text-[#9A3849] hover:bg-[#FDF4F5] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Kartu ponsel */}
          <ul className="md:hidden space-y-3">
            {filteredProducts.map((product) => (
              <li key={product.id} className="bg-white rounded-2xl p-3 border border-[#EFE6E9]">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 rounded-xl bg-[#FAF6F7] overflow-hidden shrink-0 flex items-center justify-center">
                    {product.image_url ? (
                      <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <Package className="w-6 h-6 text-[#75676B]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[15px] text-[#2E2427] leading-snug line-clamp-2">{product.name}</p>
                    <p className="text-sm text-[#5E5256]">{product.category_name || "Tanpa kategori"}</p>
                    <div className="mt-1">
                      <PriceText product={product} />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(product)}
                    aria-pressed={Boolean(product.is_featured)}
                    aria-label={`Terfavorit: ${product.name}`}
                    className={`w-11 h-11 -mr-1 -mt-1 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
                      product.is_featured ? "text-[#9A3849]" : "text-[#5E5256]"
                    }`}
                  >
                    <Star className={`w-5 h-5 ${product.is_featured ? "fill-[#B84A5E]" : ""}`} />
                  </button>
                </div>

                <div className="mt-3 pt-3 border-t border-[#EFE6E9] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StatusSwitch product={product} onChange={handleStatusChange} />
                    {product.status === "po" && product.po_duration_days ? (
                      <span className="text-sm text-[#5E5256] tabular-nums">~{product.po_duration_days} hari</span>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditor(product)}
                      className="min-h-11 px-3 rounded-xl border border-[#E3D5DA] text-sm font-semibold text-[#2E2427] cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError("");
                        setProductToDelete(product);
                      }}
                      aria-label={`Hapus ${product.name}`}
                      className="w-11 h-11 rounded-xl text-[#9A3849] flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={(message) => {
          showToast({ message: message || "Produk tersimpan." });
          refreshInBackground();
        }}
        productToEdit={productToEdit}
        availableCategories={categories}
        availableSubcategories={subcategories}
      />

      <ConfirmDialog
        isOpen={Boolean(productToDelete)}
        onClose={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
        title={productToDelete ? `Hapus "${productToDelete.name}"?` : ""}
        description="Produk ini akan hilang dari katalog dan tidak bisa dipulihkan."
        isWorking={isDeleting}
        errorMessage={deleteError}
      />
    </div>
  );
}
