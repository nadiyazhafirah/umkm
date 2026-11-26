import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, HelpCircle, RefreshCw } from "lucide-react";
import FaqModal from "../../components/admin/FaqModal";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import ReorderButtons from "../../components/admin/ReorderButtons";
import { getFaqs, updateFaq, deleteFaq } from "../../lib/supabase/faqs";
import { useAdminToast } from "../../context/useAdminToast";

// Jumlah FAQ teratas yang tampil di Beranda (HomeFaqSection)
const HOME_FAQ_LIMIT = 3;

function sortByDisplayOrder(items) {
  return [...items].sort(
    (a, b) => (Number(a.display_order) || 0) - (Number(b.display_order) || 0) || new Date(a.created_at || 0) - new Date(b.created_at || 0)
  );
}

/**
 * Halaman FAQ (AdminFaqsPage)
 * - Urutan diatur dengan tombol naik/turun (tanpa mengetik nomor, tanpa nomor ganda).
 * - Penanda "Tampil di Beranda" untuk 3 FAQ aktif teratas.
 * - Jawaban panjang diringkas 2 baris, ketuk untuk membaca semua.
 */
export default function AdminFaqsPage() {
  const { showToast } = useAdminToast();
  const [faqs, setFaqs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [isReordering, setIsReordering] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [modalState, setModalState] = useState({ isOpen: false, item: null });
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Langkah 1: Ambil semua FAQ (aktif & tersembunyi)
  useEffect(() => {
    let ignore = false;
    getFaqs(false)
      .then((data) => {
        if (ignore) return;
        setFaqs(sortByDisplayOrder(Array.isArray(data) ? data : []));
        setLoadError("");
      })
      .catch((error) => {
        console.error("[AdminFaqsPage] Gagal memuat FAQ:", { errorMessage: error?.message });
        if (ignore) return;
        if (reloadKey > 0) showToast({ tone: "error", message: "Daftar belum berhasil diperbarui. Periksa koneksi." });
        else setLoadError("FAQ belum berhasil dimuat. Periksa koneksi internet Anda, lalu coba lagi.");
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

  // Langkah 2: Tandai 3 FAQ aktif teratas yang tampil di Beranda
  const homeFaqIds = new Set(faqs.filter((faq) => faq.is_active).slice(0, HOME_FAQ_LIMIT).map((faq) => faq.id));
  const keyword = searchQuery.trim().toLowerCase();
  const isSearching = Boolean(keyword);
  const visibleFaqs = isSearching
    ? faqs.filter((faq) => `${faq.question} ${faq.answer}`.toLowerCase().includes(keyword))
    : faqs;

  // Langkah 3: Pindahkan urutan (nomor dinormalkan 1..n, hanya yang berubah disimpan)
  async function handleMove(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= faqs.length) return;
    const reordered = [...faqs];
    [reordered[index], reordered[targetIndex]] = [reordered[targetIndex], reordered[index]];
    const normalized = reordered.map((faq, position) => ({ ...faq, display_order: position + 1 }));
    const changed = normalized.filter((faq) => Number(faqs.find((old) => old.id === faq.id)?.display_order) !== faq.display_order);

    const previous = faqs;
    setFaqs(normalized);
    setIsReordering(true);
    try {
      await Promise.all(changed.map((faq) => updateFaq(faq.id, { display_order: faq.display_order })));
    } catch (error) {
      console.error("[AdminFaqsPage.handleMove] Gagal menyimpan urutan:", { errorMessage: error?.message });
      setFaqs(previous);
      showToast({ tone: "error", message: "Urutan belum tersimpan. Periksa koneksi, lalu coba lagi." });
    } finally {
      setIsReordering(false);
    }
  }

  // Langkah 4: Tampilkan/sembunyikan dengan toast + Urungkan
  async function handleToggleActive(faq) {
    const nextActive = !faq.is_active;
    const patch = (value) => setFaqs((prev) => prev.map((row) => (row.id === faq.id ? { ...row, is_active: value } : row)));
    patch(nextActive);
    try {
      await updateFaq(faq.id, { is_active: nextActive });
      showToast({
        message: nextActive ? "FAQ ditampilkan di situs." : "FAQ disembunyikan dari situs.",
        actionLabel: "Urungkan",
        onAction: async () => {
          patch(faq.is_active);
          try {
            await updateFaq(faq.id, { is_active: faq.is_active });
          } catch {
            patch(nextActive);
            showToast({ tone: "error", message: "Gagal mengurungkan. Periksa koneksi, lalu coba lagi." });
          }
        },
      });
    } catch (error) {
      console.error("[AdminFaqsPage.handleToggleActive] Gagal memperbarui FAQ:", { errorMessage: error?.message });
      patch(faq.is_active);
      showToast({ tone: "error", message: "Perubahan belum tersimpan. Periksa koneksi, lalu coba lagi." });
    }
  }

  async function handleConfirmDelete() {
    if (!itemToDelete) return;
    try {
      setIsDeleting(true);
      setDeleteError("");
      await deleteFaq(itemToDelete.id);
      setFaqs((prev) => prev.filter((row) => row.id !== itemToDelete.id));
      showToast({ message: "FAQ dihapus." });
      setItemToDelete(null);
    } catch (error) {
      console.error("[AdminFaqsPage.handleConfirmDelete] Gagal menghapus FAQ:", { errorMessage: error?.message });
      setDeleteError("FAQ belum berhasil dihapus. Periksa koneksi, lalu coba lagi.");
    } finally {
      setIsDeleting(false);
    }
  }

  const nextDisplayOrder = faqs.reduce((max, faq) => Math.max(max, Number(faq.display_order) || 0), 0) + 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="font-serif-heading text-2xl md:text-3xl font-bold text-[#2E2427] leading-tight">FAQ</h1>
          <p className="text-sm text-[#5E5256] mt-1">
            {HOME_FAQ_LIMIT} FAQ aktif teratas tampil di Beranda; semuanya tampil di halaman Ketentuan.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshInBackground}
            disabled={isRefreshing}
            aria-label="Muat ulang FAQ"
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
            <span>Tambah FAQ</span>
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#5E5256] absolute inset-y-0 left-3.5 my-auto pointer-events-none" aria-hidden="true" />
        <label htmlFor="admin-faq-search" className="sr-only">
          Cari FAQ
        </label>
        <input
          id="admin-faq-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Cari pertanyaan atau jawaban"
          className="w-full min-h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#E3D5DA] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E]"
        />
      </div>
      {isSearching && <p className="text-sm text-[#5E5256]">Tombol urutan dinonaktifkan selama pencarian.</p>}

      {isLoading ? (
        <div className="space-y-3" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 rounded-2xl bg-white border border-[#EFE6E9] animate-pulse motion-reduce:animate-none" />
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
      ) : visibleFaqs.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <HelpCircle className="w-7 h-7 text-[#B84A5E] mx-auto" aria-hidden="true" />
          <p className="mt-2 text-sm md:text-[15px] text-[#4F4347]">
            {isSearching ? `Tidak ada FAQ yang cocok dengan "${searchQuery.trim()}".` : "Belum ada FAQ. Tekan Tambah FAQ untuk membuat yang pertama."}
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {visibleFaqs.map((faq) => {
            const index = faqs.findIndex((row) => row.id === faq.id);
            const isExpanded = expandedId === faq.id;
            return (
              <li key={faq.id} className={`rounded-2xl border border-[#EFE6E9] p-4 ${faq.is_active ? "bg-white" : "bg-[#FAF6F7]"}`}>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {homeFaqIds.has(faq.id) && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] md:text-xs font-semibold bg-[#FBF0F2] text-[#9A3849]">
                      Tampil di Beranda
                    </span>
                  )}
                  {!faq.is_active && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] md:text-xs font-semibold bg-[#EFE6E9] text-[#4F4347]">
                      Disembunyikan
                    </span>
                  )}
                </div>
                <p className="font-semibold text-[15px] text-[#2E2427] leading-snug">{faq.question}</p>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                  aria-expanded={isExpanded}
                  className="mt-1 text-left w-full cursor-pointer"
                >
                  <span className={`block text-sm text-[#5E5256] leading-relaxed whitespace-pre-line ${isExpanded ? "" : "line-clamp-2"}`}>
                    {faq.answer}
                  </span>
                  <span className="inline-flex items-center min-h-11 text-sm font-semibold text-[#9A3849]">
                    {isExpanded ? "Ringkas jawaban" : "Baca jawaban lengkap"}
                  </span>
                </button>

                <div className="pt-2 border-t border-[#EFE6E9] flex flex-wrap items-center justify-between gap-2">
                  <ReorderButtons
                    itemLabel={faq.question}
                    isFirst={index === 0}
                    isLast={index === faqs.length - 1}
                    disabled={isReordering || isSearching}
                    onMoveUp={() => handleMove(index, -1)}
                    onMoveDown={() => handleMove(index, 1)}
                  />
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(faq)}
                      className="min-h-11 px-3 rounded-xl border border-[#E3D5DA] text-sm font-semibold text-[#2E2427] cursor-pointer"
                    >
                      {faq.is_active ? "Sembunyikan" : "Tampilkan"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalState({ isOpen: true, item: faq })}
                      aria-label={`Edit FAQ: ${faq.question}`}
                      className="w-11 h-11 rounded-xl text-[#4F4347] hover:bg-[#FAF6F7] flex items-center justify-center cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError("");
                        setItemToDelete(faq);
                      }}
                      aria-label={`Hapus FAQ: ${faq.question}`}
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

      <FaqModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ isOpen: false, item: null })}
        onSuccess={(message) => {
          showToast({ message });
          refreshInBackground();
        }}
        faqToEdit={modalState.item}
        nextDisplayOrder={nextDisplayOrder}
      />

      <ConfirmDialog
        isOpen={Boolean(itemToDelete)}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Hapus FAQ ini?"
        description={itemToDelete ? `"${itemToDelete.question}" akan dihapus permanen. Untuk menyembunyikan sementara, pakai tombol Sembunyikan.` : ""}
        isWorking={isDeleting}
        errorMessage={deleteError}
      />
    </div>
  );
}
