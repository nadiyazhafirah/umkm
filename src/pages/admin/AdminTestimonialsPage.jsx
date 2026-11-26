import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, Star, MessageSquareQuote, RefreshCw, MapPin } from "lucide-react";
import TestimonialModal from "../../components/admin/TestimonialModal";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { getTestimonials, updateTestimonial, deleteTestimonial } from "../../lib/supabase/testimonials";
import { useAdminToast } from "../../context/useAdminToast";
import { deleteImageByPublicUrl } from "../../lib/supabase/storage";

const FILTERS = [
  { id: "pending", label: "Menunggu" },
  { id: "active", label: "Tampil" },
  { id: "all", label: "Semua" },
];

// Urutkan: ulasan menunggu persetujuan selalu di atas, lalu yang terbaru
function sortPendingFirst(items) {
  return [...items].sort(
    (a, b) => Number(a.is_active) - Number(b.is_active) || new Date(b.created_at || 0) - new Date(a.created_at || 0)
  );
}

/**
 * Halaman Moderasi Ulasan (AdminTestimonialsPage)
 * Tugas harian utama = menyetujui ulasan baru dari pembeli, jadi:
 * - tab "Menunggu" terbuka otomatis bila ada ulasan baru,
 * - tombol "Setujui & Tampilkan" 44px yang jelas (bukan pil status),
 * - setiap perubahan memberi toast + Urungkan, dan pesan bila gagal.
 */
export default function AdminTestimonialsPage() {
  const { showToast } = useAdminToast();
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState(null); // null = ditentukan otomatis setelah data termuat
  const [modalState, setModalState] = useState({ isOpen: false, item: null });

  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Langkah 1: Ambil semua ulasan (tampil & menunggu)
  useEffect(() => {
    let ignore = false;
    getTestimonials(false)
      .then((data) => {
        if (ignore) return;
        const list = sortPendingFirst(Array.isArray(data) ? data : []);
        setTestimonials(list);
        setLoadError("");
        // Tab bawaan: "Menunggu" bila ada ulasan baru, selain itu "Tampil"
        setStatusFilter((current) => current || (list.some((item) => !item.is_active) ? "pending" : "active"));
      })
      .catch((error) => {
        console.error("[AdminTestimonialsPage] Gagal memuat ulasan:", { errorMessage: error?.message });
        if (ignore) return;
        if (reloadKey > 0) showToast({ tone: "error", message: "Daftar belum berhasil diperbarui. Periksa koneksi." });
        else setLoadError("Ulasan belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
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

  const activeFilter = statusFilter || "pending";
  const pendingCount = testimonials.filter((item) => !item.is_active).length;
  const activeCount = testimonials.length - pendingCount;
  const keyword = searchQuery.trim().toLowerCase();
  const filteredTestimonials = testimonials.filter((item) => {
    if (activeFilter === "active" && !item.is_active) return false;
    if (activeFilter === "pending" && item.is_active) return false;
    if (!keyword) return true;
    return [item.customer_name, item.review_text, item.product_name].some((text) => (text || "").toLowerCase().includes(keyword));
  });

  // Langkah 2: Perubahan cepat yang optimis + toast Urungkan + pesan bila gagal
  async function applyQuickChange(item, fields, successMessage) {
    const previousFields = Object.fromEntries(Object.keys(fields).map((key) => [key, item[key]]));
    const patch = (values) => setTestimonials((prev) => prev.map((row) => (row.id === item.id ? { ...row, ...values } : row)));
    patch(fields);
    try {
      await updateTestimonial(item.id, fields);
      showToast({
        message: successMessage,
        actionLabel: "Urungkan",
        onAction: async () => {
          patch(previousFields);
          try {
            await updateTestimonial(item.id, previousFields);
          } catch {
            patch(fields);
            showToast({ tone: "error", message: "Gagal mengurungkan. Periksa koneksi, lalu coba lagi." });
          }
        },
      });
    } catch (error) {
      console.error("[AdminTestimonialsPage.applyQuickChange] Gagal memperbarui ulasan:", {
        testimonialId: item.id,
        fields,
        errorMessage: error?.message,
      });
      patch(previousFields);
      showToast({ tone: "error", message: "Perubahan ulasan belum tersimpan. Periksa koneksi, lalu coba lagi." });
    }
  }

  function handleApprove(item) {
    applyQuickChange(item, { is_active: true }, `Ulasan ${item.customer_name} kini tampil di situs.`);
  }

  function handleHide(item) {
    applyQuickChange(item, { is_active: false, is_featured: false }, `Ulasan ${item.customer_name} disembunyikan.`);
  }

  function handleToggleFeatured(item) {
    const next = !item.is_featured;
    applyQuickChange(item, { is_featured: next }, next ? "Ulasan dijadikan unggulan." : "Ulasan tidak lagi unggulan.");
  }

  // Langkah 3: Hapus ulasan
  async function handleConfirmDelete() {
    if (!itemToDelete) return;
    try {
      setIsDeleting(true);
      setDeleteError("");
      await deleteTestimonial(itemToDelete.id);
      // Foto pembeli ikut dihapus dari Storage
      deleteImageByPublicUrl(itemToDelete.avatar_url);
      setTestimonials((prev) => prev.filter((row) => row.id !== itemToDelete.id));
      showToast({ message: `Ulasan ${itemToDelete.customer_name} dihapus.` });
      setItemToDelete(null);
    } catch (error) {
      console.error("[AdminTestimonialsPage.handleConfirmDelete] Gagal menghapus ulasan:", { errorMessage: error?.message });
      setDeleteError("Ulasan belum berhasil dihapus. Periksa koneksi, lalu coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  }

  const emptyMessage = keyword
    ? `Tidak ada ulasan yang cocok dengan "${searchQuery.trim()}".`
    : activeFilter === "pending"
      ? "Semua ulasan sudah dimoderasi. Ulasan baru dari pembeli akan muncul di sini."
      : activeFilter === "active"
        ? "Belum ada ulasan yang tampil di situs."
        : "Belum ada ulasan.";

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-serif-heading text-2xl md:text-3xl font-bold text-[#2E2427] leading-tight">Ulasan</h1>
          <p className="text-sm text-[#5E5256] mt-1">Setujui ulasan pembeli sebelum tampil di Beranda.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshInBackground}
            disabled={isRefreshing}
            aria-label="Muat ulang ulasan"
            className="w-11 h-11 rounded-xl bg-white border border-[#E3D5DA] hover:bg-[#FAF6F7] text-[#4F4347] flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin motion-reduce:animate-none" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setModalState({ isOpen: true, item: null })}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Ulasan</span>
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Status ulasan" className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white border border-[#EFE6E9] sm:inline-grid">
        {FILTERS.map((filter) => {
          const count = filter.id === "pending" ? pendingCount : filter.id === "active" ? activeCount : testimonials.length;
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setStatusFilter(filter.id)}
              className={`min-h-11 px-3 rounded-xl text-sm font-semibold cursor-pointer ${
                isActive ? "bg-[#FBF0F2] text-[#9A3849]" : "text-[#4F4347] hover:bg-[#FAF6F7]"
              }`}
            >
              {filter.label} <span className="tabular-nums font-normal">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#5E5256] absolute inset-y-0 left-3.5 my-auto pointer-events-none" aria-hidden="true" />
        <label htmlFor="admin-review-search" className="sr-only">
          Cari ulasan
        </label>
        <input
          id="admin-review-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Cari nama, isi, atau produk"
          className="w-full min-h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#E3D5DA] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E]"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3" aria-hidden="true">
          {[1, 2].map((n) => (
            <div key={n} className="h-40 rounded-2xl bg-white border border-[#EFE6E9] animate-pulse motion-reduce:animate-none" />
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
      ) : filteredTestimonials.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <MessageSquareQuote className="w-7 h-7 text-[#B84A5E] mx-auto" aria-hidden="true" />
          <p className="mt-2 text-sm md:text-[15px] text-[#4F4347]">{emptyMessage}</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filteredTestimonials.map((item) => {
            const rating = Math.round(Number(item.rating));
            return (
              <li key={item.id} className="bg-white rounded-2xl border border-[#EFE6E9] p-4 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[15px] text-[#2E2427]">{item.customer_name}</p>
                    <p className="text-sm text-[#5E5256] flex flex-wrap items-center gap-x-1.5">
                      {item.customer_city && (
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.customer_city}
                        </span>
                      )}
                      {item.product_name && <span>{item.customer_city ? "· " : ""}{item.product_name}</span>}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] md:text-xs font-semibold ${
                      item.is_active ? "bg-[#E8F5E9] text-[#256B29]" : "bg-[#FFF8E6] text-[#6B4E00]"
                    }`}
                  >
                    {item.is_active ? (item.is_featured ? "Tampil · Unggulan" : "Tampil") : "Menunggu"}
                  </span>
                </div>

                {rating >= 1 && rating <= 5 && (
                  <p className="flex items-center gap-0.5" role="img" aria-label={`Rating ${rating} dari 5`}>
                    {[1, 2, 3, 4, 5].map((value) => (
                      <Star
                        key={value}
                        aria-hidden="true"
                        className={`w-4 h-4 ${value <= rating ? "fill-[#B84A5E] text-[#B84A5E]" : "text-[#D9C9CE]"}`}
                      />
                    ))}
                  </p>
                )}

                <p className="text-sm md:text-[15px] text-[#2E2427] leading-relaxed whitespace-pre-line">{item.review_text}</p>

                <div className="mt-auto pt-3 border-t border-[#EFE6E9] flex flex-wrap items-center gap-2">
                  {item.is_active ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(item)}
                        aria-pressed={Boolean(item.is_featured)}
                        className={`inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl border text-sm font-semibold cursor-pointer ${
                          item.is_featured ? "border-[#B84A5E] bg-[#FBF0F2] text-[#9A3849]" : "border-[#E3D5DA] text-[#2E2427]"
                        }`}
                      >
                        <Star className={`w-4 h-4 ${item.is_featured ? "fill-[#B84A5E]" : ""}`} aria-hidden="true" />
                        <span>Unggulan</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleHide(item)}
                        className="min-h-11 px-3 rounded-xl border border-[#E3D5DA] text-sm font-semibold text-[#2E2427] cursor-pointer"
                      >
                        Sembunyikan
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApprove(item)}
                      className="flex-1 sm:flex-none min-h-11 px-4 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold cursor-pointer"
                    >
                      Setujui &amp; Tampilkan
                    </button>
                  )}
                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setModalState({ isOpen: true, item })}
                      aria-label={`Ubah ulasan ${item.customer_name}`}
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
                      aria-label={`Hapus ulasan ${item.customer_name}`}
                      className="w-11 h-11 rounded-xl text-[#9A3849] hover:bg-[#FDF4F5] flex items-center justify-center cursor-pointer"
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

      <TestimonialModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, item: null })}
        onSuccess={(message) => {
          showToast({ message });
          refreshInBackground();
        }}
        testimonialToEdit={modalState.item}
      />

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleConfirmDelete}
        title={itemToDelete ? `Hapus ulasan ${itemToDelete.customer_name}?` : ""}
        description="Ulasan ini akan dihapus permanen dan tidak bisa dipulihkan. Untuk menyembunyikan sementara, pakai tombol Sembunyikan."
        isWorking={isDeleting}
        errorMessage={deleteError}
      />
    </div>
  );
}
