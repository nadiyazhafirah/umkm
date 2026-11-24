import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Star,
  MessageSquareQuote,
  Loader2,
  AlertCircle,
  RefreshCw,
  Eye,
  EyeOff,
  User,
} from "lucide-react";
import TestimonialModal from "../../components/admin/TestimonialModal";
import {
  getTestimonials,
  updateTestimonial,
  deleteTestimonial,
} from "../../lib/supabase/testimonials";

// Langkah 1: Komponen halaman manajemen ulasan pelanggan di dashboard pengelola
export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [refreshIndex, setRefreshIndex] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // "all" | "active" | "pending"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [testimonialToEdit, setTestimonialToEdit] = useState(null);

  const [deletingId, setDeletingId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Langkah 2: Ambil seluruh testimoni (baik aktif maupun nonaktif) secara asinkron
  useEffect(() => {
    let ignore = false;

    async function fetchTestimonials() {
      try {
        const data = await getTestimonials(false);
        if (!ignore) {
          setTestimonials(data);
          setIsLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("[AdminTestimonialsPage] Gagal memuat ulasan pelanggan:", error);
          setErrorMessage("Gagal memuat ulasan pelanggan.");
          setIsLoading(false);
        }
      }
    }

    fetchTestimonials();

    return () => {
      ignore = true;
    };
  }, [refreshIndex]);

  // Langkah 2.1: Handler muat ulang data secara manual
  function handleReload() {
    setIsLoading(true);
    setRefreshIndex((prev) => prev + 1);
  }

  // Langkah 3: Filter testimoni secara real-time berdasarkan teks dan tab status moderasi
  const filteredTestimonials = testimonials.filter((item) => {
    if (statusFilter === "active" && !item.is_active) return false;
    if (statusFilter === "pending" && item.is_active) return false;

    const q = searchQuery.toLowerCase();
    return (
      item.customer_name.toLowerCase().includes(q) ||
      (item.review_text && item.review_text.toLowerCase().includes(q)) ||
      (item.product_name && item.product_name.toLowerCase().includes(q))
    );
  });

  const pendingCount = testimonials.filter((t) => !t.is_active).length;
  const activeCount = testimonials.filter((t) => t.is_active).length;

  // Langkah 4: Toggle status tampil publik (is_active)
  async function handleToggleActive(item) {
    const nextActive = !item.is_active;

    try {
      setTestimonials((prev) =>
        prev.map((t) => (t.id === item.id ? { ...t, is_active: nextActive } : t))
      );
      await updateTestimonial(item.id, { is_active: nextActive });
    } catch (error) {
      console.error("[AdminTestimonialsPage] Gagal toggle status aktif:", error);
      handleReload();
    }
  }

  // Langkah 5: Toggle status featured
  async function handleToggleFeatured(item) {
    const nextFeatured = !item.is_featured;

    try {
      setTestimonials((prev) =>
        prev.map((t) => (t.id === item.id ? { ...t, is_featured: nextFeatured } : t))
      );
      await updateTestimonial(item.id, { is_featured: nextFeatured });
    } catch (error) {
      console.error("[AdminTestimonialsPage] Gagal toggle featured:", error);
      handleReload();
    }
  }

  // Langkah 6: Hapus testimoni
  async function handleConfirmDelete() {
    if (!deletingId) return;

    try {
      setIsDeleting(true);
      await deleteTestimonial(deletingId);
      setTestimonials((prev) => prev.filter((t) => t.id !== deletingId));
      setDeletingId(null);
    } catch (error) {
      console.error("[AdminTestimonialsPage] Gagal menghapus ulasan:", error);
      setErrorMessage("Gagal menghapus ulasan pembeli.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2E2427] leading-tight">
            Ulasan &amp; Kepuasan Pembeli
          </h1>
          <p className="text-xs sm:text-sm text-[#75676B] mt-0.5">
            Kelola ulasan pembeli, foto bukti chat, dan atur tampilan carousel etalase publik.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReload}
            disabled={isLoading}
            className="p-2.5 rounded-xl bg-white border border-[#EFE6E9] hover:bg-[#FAF6F7] text-[#6E6266] transition-colors"
            title="Muat ulang testimoni"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>

          <button
            onClick={() => {
              setTestimonialToEdit(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white text-xs sm:text-sm font-medium transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Ulasan</span>
          </button>
        </div>
      </div>

      {/* Baris Pencarian & Tab Status Moderasi */}
      <div className="bg-white rounded-2xl p-4 border border-[#EFE6E9] shadow-xs space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8C8084] absolute inset-y-0 left-3 my-auto pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama pembeli, teks ulasan, atau nama produk kriya..."
            className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-xs text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white transition-colors"
          />
        </div>

        {/* Tab Status Moderasi */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${statusFilter === "all"
                ? "bg-[#2E2427] text-white shadow-2xs"
                : "bg-[#FAF6F7] text-[#6E6266] hover:bg-[#F3E8EB] border border-[#EFE6E9]"
              }`}
          >
            Semua ({testimonials.length})
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter("active")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${statusFilter === "active"
                ? "bg-[#137333] text-white shadow-2xs"
                : "bg-[#FAF6F7] text-[#6E6266] hover:bg-[#F3E8EB] border border-[#EFE6E9]"
              }`}
          >
            Tampil di Web ({activeCount})
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter("pending")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${statusFilter === "pending"
                ? "bg-amber-600 text-white shadow-2xs"
                : "bg-[#FAF6F7] text-[#6E6266] hover:bg-[#F3E8EB] border border-[#EFE6E9]"
              }`}
          >
            <span>Menunggu Moderasi ({pendingCount})</span>
            {pendingCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {/* Banner Error */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Daftar Testimoni */}
      {isLoading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#EFE6E9]">
          <Loader2 className="w-7 h-7 animate-spin text-[#B84A5E] mx-auto mb-2" />
          <p className="text-xs text-[#75676B]">Memuat data ulasan pelanggan...</p>
        </div>
      ) : filteredTestimonials.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#EFE6E9] space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center mx-auto">
            <MessageSquareQuote className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#2E2427]">Belum ada ulasan</h3>
            <p className="text-xs text-[#8C8084] mt-0.5">
              Tambahkan testimoni pembeli untuk meningkatkan kepercayaan calon pembeli.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl p-5 border shadow-xs space-y-3 flex flex-col justify-between transition-colors ${item.is_active ? "border-[#EFE6E9]" : "border-[#EFE6E9] opacity-60 bg-[#FAF9FA]"
                }`}
            >
              <div className="space-y-3">
                {/* Header Kartu: Profil & Rating */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF6F7] border border-[#EFE6E9] overflow-hidden shrink-0 flex items-center justify-center">
                      {item.avatar_url ? (
                        <img
                          src={item.avatar_url}
                          alt={item.customer_name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-5 h-5 text-[#8C8084]" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-[#2E2427] leading-tight">
                        {item.customer_name}
                      </h3>
                      <p className="text-[11px] text-[#8C8084]">
                        {item.customer_city || "Kota Padang"}
                      </p>
                    </div>
                  </div>

                  {/* Rating Bintang */}
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${s <= item.rating
                            ? "fill-amber-400 text-amber-500"
                            : "text-[#D6C5CB]"
                          }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Teks Ulasan */}
                <p className="text-xs text-[#4A3E42] leading-relaxed italic">
                  "{item.review_text}"
                </p>

                {/* Produk Terkait */}
                {item.product_name && (
                  <p className="text-[11px] text-[#8C8084]">
                    Produk: <strong className="text-[#2E2427] font-medium">{item.product_name}</strong>
                  </p>
                )}
              </div>

              {/* Footer Kartu & Aksi */}
              <div className="pt-3 border-t border-[#EFE6E9] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {/* Toggle Status Aktif & Moderasi */}
                  <button
                    type="button"
                    onClick={() => handleToggleActive(item)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${item.is_active
                        ? "bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9] hover:bg-[#C8E6C9]"
                        : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
                      }`}
                    title={item.is_active ? "Klik untuk sembunyikan dari web" : "Klik untuk setujui & tampilkan di web"}
                  >
                    {item.is_active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{item.is_active ? "Tampil di Web" : "Menunggu Moderasi"}</span>
                  </button>

                  {/* Toggle Featured */}
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(item)}
                    aria-label={item.is_featured ? "Hapus dari ulasan unggulan" : "Jadikan unggulan"}
                    className={`p-1.5 rounded-lg border text-xs transition-colors ${item.is_featured
                        ? "bg-amber-50 text-amber-600 border-amber-200"
                        : "bg-white text-[#8C8084] border-[#EFE6E9] hover:bg-[#FAF6F7]"
                      }`}
                    title={item.is_featured ? "Ulasan Unggulan (Carousel)" : "Tandai sebagai ulasan unggulan"}
                  >
                    <Star className={`w-3.5 h-3.5 ${item.is_featured ? "fill-amber-400" : ""}`} />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTestimonialToEdit(item);
                      setIsModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg text-[#6E6266] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletingId(item.id)}
                    className="p-1.5 rounded-lg text-[#B84A5E] hover:text-[#A33D50] hover:bg-[#FDF4F5] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Tambah/Edit */}
      <TestimonialModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleReload}
        testimonialToEdit={testimonialToEdit}
      />

      {/* Dialog Konfirmasi Hapus */}
      {deletingId && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !isDeleting && setDeletingId(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl p-5 border border-[#EFE6E9] shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-10 rounded-xl bg-[#FDF4F5] text-[#B84A5E] flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>

            <div>
              <h3 className="font-semibold text-sm text-[#2E2427]">Hapus Ulasan Pelanggan?</h3>
              <p className="text-xs text-[#8C8084] mt-1 leading-relaxed">
                Ulasan ini akan dihapus dari etalase toko dan database secara permanen.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFE6E9]">
              <button
                type="button"
                onClick={() => setDeletingId(null)}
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
                {isDeleting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
