import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  FolderTree,
  Loader2,
  AlertCircle,
  RefreshCw,
  Eye,
  EyeOff,
  Clock,
  Tags,
  Layers,
} from "lucide-react";
import CategoryModal from "../../components/admin/CategoryModal";
import SubcategoryModal from "../../components/admin/SubcategoryModal";
import { getCategories, updateCategory, deleteCategory } from "../../lib/supabase/categories";
import {
  getSubcategories,
  updateSubcategory,
  deleteSubcategory,
} from "../../lib/supabase/subcategories";

/**
 * Halaman Manajemen Kategori & Subkategori Kriya Studio di Dashboard Pengelola
 * Memungkinkan admin mengelola Kategori Utama dan Subkategori Multi-Induk (Cross-Category).
 */
export default function AdminCategoriesPage() {
  // Tab aktif: 'categories' (Kategori Utama) atau 'subcategories' (Subkategori)
  const [activeTab, setActiveTab] = useState("categories");

  // State data kategori utama
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  // State data subkategori
  const [subcategories, setSubcategories] = useState([]);
  const [isLoadingSubcategories, setIsLoadingSubcategories] = useState(true);

  const [errorMessage, setErrorMessage] = useState("");
  const [refreshIndex, setRefreshIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal state untuk Kategori Utama
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState(null);

  // Modal state untuk Subkategori
  const [isSubcategoryModalOpen, setIsSubcategoryModalOpen] = useState(false);
  const [subcategoryToEdit, setSubcategoryToEdit] = useState(null);

  // Deletion dialog states
  const [deletingCategoryTarget, setDeletingCategoryTarget] = useState(null);
  const [deletingSubcategoryTarget, setDeletingSubcategoryTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Langkah 1: Ambil data Kategori Utama & Subkategori secara asinkron
  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        setIsLoadingCategories(true);
        setIsLoadingSubcategories(true);

        const [catData, subData] = await Promise.all([
          getCategories({ activeOnly: false }),
          getSubcategories({ activeOnly: false }),
        ]);

        if (!ignore) {
          setCategories(catData || []);
          setSubcategories(subData || []);
          setIsLoadingCategories(false);
          setIsLoadingSubcategories(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[AdminCategoriesPage] Gagal memuat data kategori:", error);
          setErrorMessage("Gagal memuat kategori. Periksa koneksi internet Anda.");
          setIsLoadingCategories(false);
          setIsLoadingSubcategories(false);
        }
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, [refreshIndex]);

  // Handler muat ulang data secara manual
  function handleReload() {
    setRefreshIndex((prev) => prev + 1);
  }

  // =========================================================================
  // HANDLER KATEGORI UTAMA
  // =========================================================================
  const filteredCategories = categories.filter((item) => {
    const q = searchQuery.toLowerCase();
    const nameMatch = (item.name || item.label || "").toLowerCase().includes(q);
    const idMatch = (item.id || "").toLowerCase().includes(q);
    const descMatch = (item.description || "").toLowerCase().includes(q);
    return nameMatch || idMatch || descMatch;
  });

  async function handleToggleCategoryActive(item) {
    const nextActive = !item.isActive;
    try {
      setCategories((prev) =>
        prev.map((c) => (c.id === item.id ? { ...c, isActive: nextActive } : c))
      );
      await updateCategory(item.id, { isActive: nextActive });
    } catch (error) {
      console.error("[AdminCategoriesPage] Gagal toggle status kategori:", error);
      handleReload();
    }
  }

  async function handleConfirmDeleteCategory() {
    if (!deletingCategoryTarget) return;
    try {
      setIsDeleting(true);
      await deleteCategory(deletingCategoryTarget.id);
      setCategories((prev) => prev.filter((c) => c.id !== deletingCategoryTarget.id));
      setDeletingCategoryTarget(null);
    } catch (error) {
      console.error("[AdminCategoriesPage] Gagal menghapus kategori:", error);
      setErrorMessage(error?.message || "Gagal menghapus kategori.");
    } finally {
      setIsDeleting(false);
    }
  }

  // =========================================================================
  // HANDLER SUBKATEGORI (MULTI-PARENT)
  // =========================================================================
  const filteredSubcategories = subcategories.filter((item) => {
    const q = searchQuery.toLowerCase();
    const nameMatch = (item.name || "").toLowerCase().includes(q);
    const idMatch = (item.id || "").toLowerCase().includes(q);
    const parentMatch = Array.isArray(item.categoryIds)
      ? item.categoryIds.some((cid) => cid.toLowerCase().includes(q))
      : false;
    return nameMatch || idMatch || parentMatch;
  });

  async function handleToggleSubcategoryActive(item) {
    const nextActive = !item.isActive;
    try {
      setSubcategories((prev) =>
        prev.map((s) => (s.id === item.id ? { ...s, isActive: nextActive } : s))
      );
      await updateSubcategory(item.id, { isActive: nextActive });
    } catch (error) {
      console.error("[AdminCategoriesPage] Gagal toggle status subkategori:", error);
      handleReload();
    }
  }

  async function handleConfirmDeleteSubcategory() {
    if (!deletingSubcategoryTarget) return;
    try {
      setIsDeleting(true);
      await deleteSubcategory(deletingSubcategoryTarget.id);
      setSubcategories((prev) => prev.filter((s) => s.id !== deletingSubcategoryTarget.id));
      setDeletingSubcategoryTarget(null);
    } catch (error) {
      console.error("[AdminCategoriesPage] Gagal menghapus subkategori:", error);
      setErrorMessage(error?.message || "Gagal menghapus subkategori.");
    } finally {
      setIsDeleting(false);
    }
  }

  // Helper untuk mendapatkan nama kategori induk dari ID
  function getParentName(categoryId) {
    const match = categories.find((c) => c.id === categoryId);
    return match ? match.name || match.label : categoryId;
  }

  return (
    <div className="space-y-6">
      {/* =========================================================================
          HEADER HALAMAN (Judul & Tombol Tambah Dinamis Sesuai Tab)
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2E2427] leading-tight">
            Manajemen Kategori &amp; Subkategori
          </h1>
          <p className="text-xs sm:text-sm text-[#75676B] mt-0.5">
            Atur kelompok kriya utama dan subkategori multi-induk (cross-category) untuk etalase.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {activeTab === "categories" ? (
            <button
              onClick={() => {
                setCategoryToEdit(null);
                setIsCategoryModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Kategori Utama</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setSubcategoryToEdit(null);
                setIsSubcategoryModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A03C4F] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Subkategori Baru</span>
            </button>
          )}
        </div>
      </div>

      {/* =========================================================================
          TAB NAVIGASI: KATEGORI UTAMA VS SUBKATEGORI
          ========================================================================= */}
      <div className="flex items-center gap-2 p-1.5 bg-[#FAF6F7] rounded-2xl border border-[#EFE6E9] w-fit">
        <button
          type="button"
          onClick={() => {
            setActiveTab("categories");
            setSearchQuery("");
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "categories"
              ? "bg-white text-[#B84A5E] shadow-2xs border border-[#F3D9DE]"
              : "text-[#6E6266] hover:text-[#2E2427] hover:bg-white/50"
          }`}
        >
          <FolderTree className="w-4 h-4" />
          <span>Kategori Utama ({categories.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab("subcategories");
            setSearchQuery("");
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeTab === "subcategories"
              ? "bg-white text-[#B84A5E] shadow-2xs border border-[#F3D9DE]"
              : "text-[#6E6266] hover:text-[#2E2427] hover:bg-white/50"
          }`}
        >
          <Tags className="w-4 h-4" />
          <span>Subkategori Multi-Induk ({subcategories.length})</span>
        </button>
      </div>

      {/* Banner Pesan Error jika ada */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] flex items-start justify-between gap-3 text-xs text-[#8F2939]">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{errorMessage}</p>
          </div>
          <button
            onClick={handleReload}
            className="inline-flex items-center gap-1.5 font-medium underline hover:text-[#B84A5E] shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Coba Lagi</span>
          </button>
        </div>
      )}

      {/* =========================================================================
          BAR PENCARIAN
          ========================================================================= */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#EFE6E9] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8084]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeTab === "categories"
                ? "Cari nama atau slug kategori..."
                : "Cari nama subkategori atau kategori induk..."
            }
            className="w-full h-9 pl-9 pr-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-[#8C8084] w-full sm:w-auto justify-between sm:justify-end">
          <span>
            Menampilkan:{" "}
            <strong className="text-[#2E2427] font-semibold">
              {activeTab === "categories" ? filteredCategories.length : filteredSubcategories.length}
            </strong>{" "}
            data
          </span>
          <button
            onClick={handleReload}
            className="p-1.5 rounded-lg hover:bg-[#FAF6F7] text-[#8C8084] hover:text-[#2E2427] transition-colors"
            title="Muat ulang data"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${
                isLoadingCategories || isLoadingSubcategories ? "animate-spin" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* =========================================================================
          KONTEN TAB 1: KATEGORI UTAMA
          ========================================================================= */}
      {activeTab === "categories" && (
        <>
          {isLoadingCategories ? (
            <div className="bg-white rounded-2xl border border-[#EFE6E9] p-12 flex flex-col items-center justify-center text-center">
              <Loader2 className="w-6 h-6 text-[#B84A5E] animate-spin mb-3" />
              <p className="text-xs text-[#8C8084]">Memuat daftar kategori studio...</p>
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EFE6E9] p-12 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] flex items-center justify-center text-[#B84A5E] mb-3">
                <FolderTree className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-semibold text-[#2E2427]">Tidak ada kategori ditemukan</h3>
              <p className="text-xs text-[#8C8084] max-w-xs mt-1">
                {searchQuery
                  ? "Tidak ada kategori yang cocok dengan pencarian."
                  : "Belum ada kategori yang ditambahkan. Buat kategori pertama Anda sekarang."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCategories.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col ${
                    item.isActive ? "border-[#EFE6E9] shadow-xs" : "border-[#E0D4D8] opacity-70 bg-[#FAF6F7]"
                  }`}
                >
                  {/* Foto Sampul Kategori */}
                  <div className="relative h-36 bg-[#FBF0F2] overflow-hidden">
                    {item.coverImageUrl ? (
                      <img
                        src={item.coverImageUrl}
                        alt={item.name || item.label}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#B84A5E]/40">
                        <FolderTree className="w-10 h-10 mb-1" />
                        <span className="text-[11px] font-medium text-[#8C8084]">Belum ada foto sampul</span>
                      </div>
                    )}

                    {/* Badge Status Aktif */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold border backdrop-blur-md ${
                          item.isActive
                            ? "bg-white/90 text-[#3C6E47] border-[#CFDFD3]"
                            : "bg-white/90 text-[#8C8084] border-[#E0D4D8]"
                        }`}
                      >
                        {item.isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        <span>{item.isActive ? "Aktif di Etalase" : "Disembunyikan"}</span>
                      </span>
                    </div>

                    {/* Badge ID Slug */}
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-mono">
                        /{item.id}
                      </span>
                    </div>
                  </div>

                  {/* Konten Kartu Kategori */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm font-bold text-[#2E2427] truncate">
                          {item.name || item.label}
                        </h3>
                        <span className="text-[10px] font-mono text-[#8C8084] shrink-0" title="Urutan Tampilan">
                          #{item.displayOrder}
                        </span>
                      </div>

                      <p className="text-xs text-[#6E6266] line-clamp-2 min-h-[32px] leading-relaxed">
                        {item.description || "Tidak ada deskripsi kategori."}
                      </p>
                    </div>

                    {/* Info Durasi PO Bawaan */}
                    <div className="pt-2 border-t border-[#F3E8EB] flex items-center justify-between text-xs text-[#8C8084]">
                      <div className="flex items-center gap-1.5 text-[#B84A5E] font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        <span>PO Standar: {item.defaultPoText}</span>
                      </div>
                    </div>

                    {/* Tombol Aksi Bawah */}
                    <div className="pt-3 border-t border-[#EFE6E9] flex items-center justify-between gap-2">
                      <button
                        onClick={() => handleToggleCategoryActive(item)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
                        title={item.isActive ? "Sembunyikan dari publik" : "Tampilkan ke publik"}
                      >
                        {item.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">{item.isActive ? "Nonaktifkan" : "Aktifkan"}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setCategoryToEdit(item);
                            setIsCategoryModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg text-[#6E6266] hover:text-[#B84A5E] hover:bg-[#FAF6F7] transition-colors"
                          title="Edit kategori"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => setDeletingCategoryTarget(item)}
                          className="p-1.5 rounded-lg text-[#6E6266] hover:text-[#8F2939] hover:bg-[#FDF4F5] transition-colors"
                          title="Hapus kategori"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* =========================================================================
          KONTEN TAB 2: SUBKATEGORI (MULTI-PARENT)
          ========================================================================= */}
      {activeTab === "subcategories" && (
        <>
          {isLoadingSubcategories ? (
            <div className="bg-white rounded-2xl border border-[#EFE6E9] p-12 flex flex-col items-center justify-center text-center">
              <Loader2 className="w-6 h-6 text-[#B84A5E] animate-spin mb-3" />
              <p className="text-xs text-[#8C8084]">Memuat daftar subkategori...</p>
            </div>
          ) : filteredSubcategories.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EFE6E9] p-12 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] flex items-center justify-center text-[#B84A5E] mb-3">
                <Tags className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-semibold text-[#2E2427]">Tidak ada subkategori ditemukan</h3>
              <p className="text-xs text-[#8C8084] max-w-xs mt-1">
                {searchQuery
                  ? "Tidak ada subkategori yang cocok dengan pencarian."
                  : "Belum ada subkategori kriya. Tambahkan subkategori pertama seperti 'Bros Rajutan' atau 'Bros Akrilik'."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSubcategories.map((sub) => (
                <div
                  key={sub.id}
                  className={`bg-white rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between space-y-3.5 ${
                    sub.isActive ? "border-[#EFE6E9] shadow-xs" : "border-[#E0D4D8] opacity-70 bg-[#FAF6F7]"
                  }`}
                >
                  <div>
                    {/* Header Kartu Subkategori */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-[#FAF6F7] border border-[#F3D9DE] text-[#B84A5E] flex items-center justify-center shrink-0">
                          <Tags className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#2E2427] leading-snug">
                            {sub.name}
                          </h3>
                          <span className="text-[10px] font-mono text-[#8C8084]">
                            /{sub.id}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono text-[#8C8084] shrink-0" title="Urutan Tampilan">
                        #{sub.displayOrder}
                      </span>
                    </div>

                    {/* Kategori Induk Terhubung & Estimasi PO */}
                    <div className="space-y-2 pt-2 border-t border-[#F3E8EB]">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1 text-[11px] font-medium text-[#75676B]">
                          <Layers className="w-3.5 h-3.5 text-[#B84A5E]" />
                          <span>Kategori Induk:</span>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF9F5] border border-[#F3D9DE] text-[#B84A5E] text-[11px] font-bold">
                          <Clock className="w-3 h-3 text-[#B84A5E]" />
                          PO ~{sub.poDurationDays || 14} Hari
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {Array.isArray(sub.categoryIds) && sub.categoryIds.length > 0 ? (
                          sub.categoryIds.map((cid) => (
                            <span
                              key={cid}
                              className="px-2 py-0.5 rounded-md bg-[#FBF0F2] text-[#B84A5E] border border-[#F3D9DE] text-[11px] font-medium"
                            >
                              {getParentName(cid)}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-[#A89CA0] italic">
                            Belum terhubung ke kategori
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Tombol Aksi Bawah */}
                  <div className="pt-3 border-t border-[#EFE6E9] flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleToggleSubcategoryActive(sub)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
                      title={sub.isActive ? "Sembunyikan dari publik" : "Tampilkan ke publik"}
                    >
                      {sub.isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span className="hidden sm:inline">{sub.isActive ? "Nonaktifkan" : "Aktifkan"}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setSubcategoryToEdit(sub);
                          setIsSubcategoryModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-[#6E6266] hover:text-[#B84A5E] hover:bg-[#FAF6F7] transition-colors"
                        title="Edit subkategori"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setDeletingSubcategoryTarget(sub)}
                        className="p-1.5 rounded-lg text-[#6E6266] hover:text-[#8F2939] hover:bg-[#FDF4F5] transition-colors"
                        title="Hapus subkategori"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* =========================================================================
          MODAL KATEGORI UTAMA
          ========================================================================= */}
      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onSuccess={handleReload}
        categoryToEdit={categoryToEdit}
      />

      {/* =========================================================================
          MODAL SUBKATEGORI MULTI-PARENT
          ========================================================================= */}
      <SubcategoryModal
        isOpen={isSubcategoryModalOpen}
        onClose={() => setIsSubcategoryModalOpen(false)}
        onSuccess={handleReload}
        subcategoryToEdit={subcategoryToEdit}
        availableCategories={categories}
      />

      {/* =========================================================================
          MODAL KONFIRMASI HAPUS KATEGORI UTAMA
          ========================================================================= */}
      {deletingCategoryTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 border border-[#EFE6E9] shadow-xl text-center space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#FDF4F5] text-[#8F2939] flex items-center justify-center mx-auto">
              <Trash2 className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#2E2427]">Hapus Kategori Utama?</h3>
              <p className="text-xs text-[#8C8084] mt-1 leading-relaxed">
                Kategori <span className="font-mono font-semibold">/{deletingCategoryTarget.id}</span> akan dihapus permanen. Produk yang terhubung tidak akan terhapus, namun kategori ini tidak akan muncul di etalase.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeletingCategoryTarget(null)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[#6E6266] hover:bg-[#FAF6F7] transition-colors"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleConfirmDeleteCategory}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#8F2939] hover:bg-[#78222F] text-white text-xs font-semibold shadow-xs transition-colors disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <span>Hapus Kategori</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL KONFIRMASI HAPUS SUBKATEGORI
          ========================================================================= */}
      {deletingSubcategoryTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 border border-[#EFE6E9] shadow-xl text-center space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#FDF4F5] text-[#8F2939] flex items-center justify-center mx-auto">
              <Trash2 className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#2E2427]">Hapus Subkategori?</h3>
              <p className="text-xs text-[#8C8084] mt-1 leading-relaxed">
                Subkategori <strong>{deletingSubcategoryTarget.name}</strong> akan dihapus permanen dari sistem.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeletingSubcategoryTarget(null)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-medium text-[#6E6266] hover:bg-[#FAF6F7] transition-colors"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleConfirmDeleteSubcategory}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#8F2939] hover:bg-[#78222F] text-white text-xs font-semibold shadow-xs transition-colors disabled:opacity-50"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Menghapus...</span>
                  </>
                ) : (
                  <span>Hapus Subkategori</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
