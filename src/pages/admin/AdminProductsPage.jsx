import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Star,
  Package,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import ProductModal from "../../components/admin/ProductModal";
import { getProducts, updateProduct, deleteProduct } from "../../lib/supabase/products";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";
import { PRODUCT_CATEGORIES } from "../../constants/categories";
import { formatRupiah } from "../../lib/utils/whatsapp";

// Langkah 1: Komponen halaman manajemen produk kriya di dashboard pengelola
export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categoriesList, setCategoriesList] = useState(PRODUCT_CATEGORIES);
  const [subcategoriesList, setSubcategoriesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [refreshIndex, setRefreshIndex] = useState(0);

  // State pencarian dan penyaringan
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // State modal tambah/edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  // State dialog hapus
  const [deletingProductId, setDeletingProductId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Langkah 2: Ambil daftar seluruh produk dari database Supabase secara asinkron
  useEffect(() => {
    let ignore = false;

    async function fetchProducts() {
      try {
        const [productsData, categoriesData, subcategoriesData] = await Promise.all([
          getProducts({ category: "all", status: "all" }),
          getCategories({ activeOnly: false }),
          getSubcategories({ activeOnly: false }),
        ]);
        if (!ignore) {
          setProducts(productsData);
          if (Array.isArray(subcategoriesData)) {
            setSubcategoriesList(subcategoriesData);
          }
          if (Array.isArray(categoriesData) && categoriesData.length > 0) {
            setCategoriesList([
              { id: "all", label: "Semua Kategori" },
              ...categoriesData.map((c) => ({
                id: c.id,
                label: c.name || c.label,
                defaultPoDays: c.defaultPoDays,
                defaultPoText: c.defaultPoText,
              })),
            ]);
          }
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[AdminProductsPage] Gagal memuat daftar produk:", error);
          setErrorMessage("Gagal memuat katalog produk. Periksa koneksi internet Anda.");
          setIsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [refreshIndex]);

  // Langkah 2.1: Handler muat ulang data secara manual
  function handleReload() {
    setIsLoading(true);
    setRefreshIndex((prev) => prev + 1);
  }

  // Langkah 3: Filter produk di sisi klien secara real-time
  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Langkah 4: Aksi cepat toggle status Ready Stock vs PO
  async function handleToggleStatus(product) {
    const nextStatus = product.status === "ready" ? "po" : "ready";
    const nextPoDays =
      nextStatus === "po"
        ? product.po_duration_days || (product.category === "crochet" ? 30 : 14)
        : 0;

    try {
      // Optimistic update pada antarmuka
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, status: nextStatus, po_duration_days: nextPoDays } : p
        )
      );

      await updateProduct(product.id, {
        status: nextStatus,
        po_duration_days: nextPoDays,
      });
    } catch (error) {
      console.error("[AdminProductsPage] Gagal toggle status produk:", error);
      handleReload(); // Rollback jika gagal
    }
  }

  // Langkah 5: Aksi cepat toggle produk unggulan (is_featured)
  async function handleToggleFeatured(product) {
    const nextFeatured = !product.is_featured;

    try {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_featured: nextFeatured } : p))
      );

      await updateProduct(product.id, { is_featured: nextFeatured });
    } catch (error) {
      console.error("[AdminProductsPage] Gagal toggle featured:", error);
      handleReload();
    }
  }

  // Langkah 6: Handler hapus produk permanen
  async function handleConfirmDelete() {
    if (!deletingProductId) return;

    try {
      setIsDeleting(true);
      await deleteProduct(deletingProductId);
      setProducts((prev) => prev.filter((p) => p.id !== deletingProductId));
      setDeletingProductId(null);
    } catch (error) {
      console.error("[AdminProductsPage] Gagal menghapus produk:", error);
      setErrorMessage("Gagal menghapus produk. Silakan coba kembali.");
    } finally {
      setIsDeleting(false);
    }
  }

  // Label kategori ramah pengguna
  function getCategoryLabel(catId) {
    const found = categoriesList.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  return (
    <div className="space-y-6">
      {/* =========================================================================
          HEADER SEKSI BERSIH (Hanya Judul & Deskripsi + Tombol Aksi)
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2E2427] leading-tight">
            Katalog Produk Studio
          </h1>
          <p className="text-xs sm:text-sm text-[#75676B] mt-0.5">
            Kelola foto, harga dinamis, durasi PO, dan ketersediaan stok etalase kriya.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReload}
            disabled={isLoading}
            className="p-2.5 rounded-xl bg-white border border-[#EFE6E9] hover:bg-[#FAF6F7] text-[#6E6266] transition-colors"
            title="Muat ulang data produk"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>

          <button
            onClick={() => {
              setProductToEdit(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs sm:text-sm font-medium transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Produk</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          BARIS PENCARIAN & FILTER REAL-TIME
          ========================================================================= */}
      <div className="bg-white rounded-2xl p-4 border border-[#EFE6E9] shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Input Pencarian */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8C8084] absolute inset-y-0 left-3 my-auto pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama produk atau deskripsi kriya..."
              className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white transition-colors"
            />
          </div>

          {/* Filter Status Stok */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs text-[#8C8084] font-medium hidden sm:inline mr-1">Status:</span>
            {[
              { id: "all", label: "Semua" },
              { id: "ready", label: "Ready Stock" },
              { id: "po", label: "Pre-Order" },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStatus(st.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${selectedStatus === st.id
                    ? "bg-[#2E2427] text-white"
                    : "bg-[#FAF6F7] text-[#6E6266] hover:bg-[#F3E8EB]"
                  }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Kategori */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-1 border-t border-[#EFE6E9]">
          <span className="text-xs text-[#8C8084] font-medium hidden sm:inline mr-1">Kategori:</span>
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${selectedCategory === cat.id
                  ? "bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]"
                  : "text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7]"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Banner Error */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* =========================================================================
          DAFTAR PRODUK (KARTU PADA MOBILE & TABEL PADA TABLET/DESKTOP)
          ========================================================================= */}
      {isLoading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <Loader2 className="w-7 h-7 animate-spin text-[#B84A5E] mx-auto mb-2" />
          <p className="text-xs text-[#75676B]">Memuat data produk studio...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#EFE6E9] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center mx-auto">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#2E2427]">Belum ada produk kriya</h3>
            <p className="text-xs text-[#8C8084] mt-0.5 max-w-sm mx-auto">
              {searchQuery || selectedCategory !== "all" || selectedStatus !== "all"
                ? "Tidak ada produk yang cocok dengan penyaringan pencarian saat ini."
                : "Klik tombol Tambah Produk untuk mengunggah katalog pertama Anda."}
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Tampilan Desktop & Tablet: Tabel Data Bersih */}
          <div className="hidden md:block bg-white rounded-2xl border border-[#EFE6E9] overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF6F7] border-b border-[#EFE6E9] text-[#6E6266] font-medium">
                <tr>
                  <th className="py-3 px-4">Produk</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Harga Satuan</th>
                  <th className="py-3 px-4 text-center">Status Stok</th>
                  <th className="py-3 px-4 text-center">Estimasi PO</th>
                  <th className="py-3 px-4 text-center">Favorit</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE6E9]">
                {filteredProducts.map((product) => {
                  const isReady = product.status === "ready";

                  return (
                    <tr key={product.id} className="hover:bg-[#FFFDFE] transition-colors">
                      {/* Kolom Foto & Nama */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-lg bg-[#FAF6F7] border border-[#EFE6E9] overflow-hidden shrink-0 flex items-center justify-center">
                            {product.image_url ? (
                              <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Package className="w-5 h-5 text-[#8C8084]" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-[#2E2427] leading-tight">
                              {product.name}
                            </p>
                            {product.description && (
                              <p className="text-[11px] text-[#8C8084] truncate max-w-xs mt-0.5">
                                {product.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Kategori */}
                      <td className="py-3 px-4 font-medium text-[#6E6266]">
                        {getCategoryLabel(product.category)}
                      </td>

                      {/* Harga */}
                      <td className="py-3 px-4">
                        {product.hide_price ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]">
                            Konsultasi WA
                          </span>
                        ) : (
                          <>
                            <p className="font-semibold text-sm text-[#2E2427] tabular-nums">
                              {formatRupiah(product.price)}
                            </p>
                            {product.is_starting_price && (
                              <span className="text-[10px] text-[#B84A5E] font-medium">
                                Mulai dari
                              </span>
                            )}
                          </>
                        )}
                      </td>

                      {/* Toggle Status Stok */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(product)}
                          title="Klik untuk mengubah status Ready Stock / PO"
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${isReady
                              ? "bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9] hover:bg-[#C8E6C9]"
                              : "bg-[#FFF8E1] text-[#F57F17] border-[#FFE082] hover:bg-[#FFE082]"
                            }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isReady ? "bg-[#2E7D32]" : "bg-[#F57F17]"}`} />
                          <span>{isReady ? "Ready Stock" : "Pre-Order"}</span>
                        </button>
                      </td>

                      {/* Durasi PO */}
                      <td className="py-3 px-4 text-center text-[#6E6266] tabular-nums">
                        {isReady ? "-" : `~${product.po_duration_days || 14} hari`}
                      </td>

                      {/* Toggle Favorit */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(product)}
                          aria-label={product.is_featured ? "Hapus dari favorit" : "Jadikan favorit"}
                          className={`p-1.5 rounded-lg transition-colors ${product.is_featured
                              ? "text-amber-500 hover:text-amber-600 bg-amber-50"
                              : "text-[#8C8084] hover:text-[#2E2427] hover:bg-[#FAF6F7]"
                            }`}
                        >
                          <Star className={`w-4 h-4 ${product.is_featured ? "fill-amber-400" : ""}`} />
                        </button>
                      </td>

                      {/* Tombol Aksi */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setProductToEdit(product);
                              setIsModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
                            title="Edit informasi produk"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeletingProductId(product.id)}
                            className="p-1.5 rounded-lg text-[#B84A5E] hover:text-[#A33D50] hover:bg-[#FDF4F5] transition-colors"
                            title="Hapus produk"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Tampilan Mobile: Kartu Fleksibel Touch-Friendly (< 768px) */}
          <div className="md:hidden space-y-3">
            {filteredProducts.map((product) => {
              const isReady = product.status === "ready";

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl p-4 border border-[#EFE6E9] shadow-xs space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-16 rounded-xl bg-[#FAF6F7] border border-[#EFE6E9] overflow-hidden shrink-0 flex items-center justify-center">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="w-6 h-6 text-[#8C8084]" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h3 className="font-semibold text-sm text-[#2E2427] leading-tight truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(product)}
                          aria-label={product.is_featured ? "Hapus dari favorit" : "Jadikan favorit"}
                          className="p-1 text-[#8C8084]"
                        >
                          <Star
                            className={`w-4 h-4 ${product.is_featured ? "fill-amber-400 text-amber-500" : ""}`}
                          />
                        </button>
                      </div>

                      <p className="text-[11px] text-[#8C8084] mt-0.5">
                        {getCategoryLabel(product.category)}
                      </p>

                      <div className="flex items-baseline gap-1 mt-1.5">
                        {product.hide_price ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE]">
                            Konsultasi WA
                          </span>
                        ) : (
                          <>
                            {product.is_starting_price && (
                              <span className="text-[10px] text-[#B84A5E] font-medium">Mulai dari</span>
                            )}
                            <span className="font-bold text-sm text-[#2E2427] tabular-nums">
                              {formatRupiah(product.price)}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Baris Status & Tombol Aksi Cepat Mobile */}
                  <div className="pt-2 border-t border-[#EFE6E9] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(product)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${isReady
                          ? "bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9]"
                          : "bg-[#FFF8E1] text-[#F57F17] border-[#FFE082]"
                        }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isReady ? "bg-[#2E7D32]" : "bg-[#F57F17]"}`} />
                      <span>{isReady ? "Ready Stock" : `PO (~${product.po_duration_days || 14}h)`}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setProductToEdit(product);
                          setIsModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF6F7] border border-[#E0D4D8] text-xs font-medium text-[#2E2427]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingProductId(product.id)}
                        className="px-2.5 py-1 rounded-lg bg-[#FDF4F5] border border-[#F5D5D8] text-xs font-medium text-[#B84A5E]"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* =========================================================================
          MODAL TAMBAH & EDIT PRODUK
          ========================================================= */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleReload}
        productToEdit={productToEdit}
        availableCategories={categoriesList}
        availableSubcategories={subcategoriesList}
      />

      {/* =========================================================================
          DIALOG KONFIRMASI HAPUS PRODUK
          ========================================================= */}
      {deletingProductId && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !isDeleting && setDeletingProductId(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl p-5 border border-[#EFE6E9] shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-10 rounded-xl bg-[#FDF4F5] text-[#B84A5E] flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-semibold text-sm text-[#2E2427]">Hapus Produk Kriya?</h3>
              <p className="text-xs text-[#8C8084] mt-1 leading-relaxed">
                Tindakan ini akan menghapus produk dari database etalase toko. Produk yang dihapus tidak dapat dipulihkan.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFE6E9]">
              <button
                type="button"
                onClick={() => setDeletingProductId(null)}
                disabled={isDeleting}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#6E6266] hover:bg-[#FAF6F7]"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs font-medium transition-colors disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <span>Ya, Hapus</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
