import { useState, useEffect } from "react";
import { X, Loader2, Save, Tags } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { addSubcategory, updateSubcategory } from "../../lib/supabase/subcategories";
import { getCategories } from "../../lib/supabase/categories";
import { PRODUCT_CATEGORIES } from "../../constants/categories";

/**
 * Modal Tambah & Edit Subkategori Kriya Shafina Craft
 * Mendukung relasi multi-induk (multi-parent) di mana sebuah subkategori
 * dapat dihubungkan ke lebih dari satu kategori utama sekaligus.
 */
export default function SubcategoryModal({
  isOpen,
  onClose,
  onSuccess,
  subcategoryToEdit = null,
  availableCategories = [],
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 selection:bg-[#B84A5E] selection:text-white"
          onClick={onClose}
        >
          <SubcategoryModalContent
            key={subcategoryToEdit?.id || "new-subcategory"}
            onClose={onClose}
            onSuccess={onSuccess}
            subcategoryToEdit={subcategoryToEdit}
            availableCategories={availableCategories}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SubcategoryModalContent({ onClose, onSuccess, subcategoryToEdit, availableCategories }) {
  const isEditing = Boolean(subcategoryToEdit);

  // Langkah 1: Inisialisasi formulir state
  const [categoriesList, setCategoriesList] = useState(
    Array.isArray(availableCategories) && availableCategories.length > 0 ? availableCategories : []
  );
  const [subcategoryId, setSubcategoryId] = useState(subcategoryToEdit?.id || "");
  const [name, setName] = useState(subcategoryToEdit?.name || "");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState(
    Array.isArray(subcategoryToEdit?.categoryIds) ? subcategoryToEdit.categoryIds : []
  );
  const [poDurationDays, setPoDurationDays] = useState(subcategoryToEdit?.poDurationDays || 14);
  const [displayOrder, setDisplayOrder] = useState(subcategoryToEdit?.displayOrder || 1);
  const [isActive, setIsActive] = useState(subcategoryToEdit?.isActive !== false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Ambil data kategori induk segar dari Supabase jika belum tersedia
  useEffect(() => {
    let ignore = false;
    if (!availableCategories || availableCategories.length === 0) {
      getCategories({ activeOnly: false }).then((data) => {
        if (!ignore && Array.isArray(data) && data.length > 0) {
          setCategoriesList(data);
        }
      });
    }
    return () => {
      ignore = true;
    };
  }, [availableCategories]);

  // Langkah 2: Helper slug generator untuk ID subkategori baru
  function handleNameChange(newName) {
    setName(newName);
    if (!isEditing && !subcategoryId) {
      const generatedSlug = newName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setSubcategoryId(generatedSlug);
    }
  }

  // Langkah 3: Toggle pilihan kategori induk (Multi-Parent)
  function handleToggleParentCategory(catId) {
    setSelectedCategoryIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  }

  // Langkah 4: Handler simpan subkategori
  async function handleSubmit(e) {
    e.preventDefault();

    if (!subcategoryId.trim()) {
      setErrorMessage("Mohon tentukan ID unik subkategori (huruf kecil tanpa spasi).");
      return;
    }

    if (!name.trim()) {
      setErrorMessage("Mohon masukkan nama subkategori.");
      return;
    }

    if (selectedCategoryIds.length === 0) {
      setErrorMessage("Mohon hubungkan ke minimal 1 Kategori Utama.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const payload = {
        id: subcategoryId.trim().toLowerCase(),
        name: name.trim(),
        categoryIds: selectedCategoryIds,
        poDurationDays: Number(poDurationDays) > 0 ? Number(poDurationDays) : 14,
        displayOrder: Number(displayOrder) || 1,
        isActive,
      };

      if (isEditing) {
        await updateSubcategory(subcategoryToEdit.id, payload);
      } else {
        await addSubcategory(payload);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("[SubcategoryModal] Gagal menyimpan subkategori:", error);
      setErrorMessage(error?.message || "Gagal menyimpan subkategori.");
    } finally {
      setIsSubmitting(false);
    }
  }

  // Saring kategori utama yang valid (selain 'all'), fallback ke PRODUCT_CATEGORIES jika Supabase belum ada kategori kustom
  const validParentCategories =
    categoriesList && categoriesList.length > 0
      ? categoriesList.filter((c) => c.id !== "all")
      : PRODUCT_CATEGORIES.filter((c) => c.id !== "all");

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 16 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 16 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="w-full max-w-lg bg-white rounded-2xl border border-[#EFE6E9] shadow-xl overflow-hidden flex flex-col max-h-[90vh] my-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header Modal */}
      <div className="px-5 py-4 border-b border-[#EFE6E9] flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FBF0F2] text-[#B84A5E] flex items-center justify-center">
            <Tags className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#2E2427] leading-tight">
              {isEditing ? "Edit Subkategori" : "Tambah Subkategori Baru"}
            </h2>
            <p className="text-xs text-[#75676B]">
              Atur sub-klasifikasi kriya dan hubungkan ke 1 atau lebih kategori induk.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-[#8C8084] hover:text-[#2E2427] hover:bg-[#FAF6F7] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 text-xs">
        {errorMessage && (
          <div className="p-3 rounded-xl bg-[#FDF4F5] border border-[#F5D5D8] text-[#8F2939] leading-relaxed">
            {errorMessage}
          </div>
        )}

        {/* Nama Subkategori */}
        <div className="space-y-1.5">
          <label className="font-semibold text-[#2E2427]">
            Nama Subkategori <span className="text-[#B84A5E]">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="Contoh: Bros Rajutan, Bros Akrilik, Tas Rajut"
            className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white transition-colors"
          />
        </div>

        {/* ID Unik (Slug) */}
        <div className="space-y-1.5">
          <label className="font-semibold text-[#2E2427]">
            ID Unik / Slug <span className="text-[#B84A5E]">*</span>
          </label>
          <input
            type="text"
            value={subcategoryId}
            onChange={(e) => setSubcategoryId(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
            disabled={isEditing}
            placeholder="contoh: bros-rajutan"
            className={`w-full h-10 px-3.5 rounded-xl border text-[#2E2427] placeholder:text-[#A89CA0] focus:outline-hidden transition-colors ${
              isEditing
                ? "bg-[#F5EFF1] border-[#E0D4D8] text-[#8C8084] cursor-not-allowed"
                : "bg-[#FAF6F7] border-[#E0D4D8] focus:border-[#B84A5E] focus:bg-white"
            }`}
          />
          <p className="text-[11px] text-[#8C8084]">
            Digunakan sebagai pengenal unik dalam sistem URL dan filter.
          </p>
        </div>

        {/* Kategori Induk Terhubung (Multi-Parent) */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <label className="font-semibold text-[#2E2427]">
              Hubungkan ke Kategori Utama <span className="text-[#B84A5E]">*</span>
            </label>
            <span className="text-[11px] text-[#B84A5E] font-medium">Bisa pilih lebih dari satu</span>
          </div>
          <p className="text-[11px] text-[#6E6266] leading-relaxed">
            Pilih kategori mana saja yang menampung subkategori ini. Misalnya subkategori{" "}
            <strong>Bros Rajutan</strong> dapat dicentang pada kategori <strong>Bros</strong> sekaligus{" "}
            <strong>Rajutan</strong>.
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {validParentCategories.map((cat) => {
              const isChecked = selectedCategoryIds.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleToggleParentCategory(cat.id)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isChecked
                      ? "border-[#B84A5E] bg-[#FBF0F2] text-[#B84A5E] shadow-2xs font-semibold"
                      : "border-[#EFE6E9] bg-[#FAF6F7] text-[#4A3E42] hover:bg-white hover:border-[#F3D9DE]"
                  }`}
                >
                  <span className="text-xs">{cat.name || cat.label}</span>
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                      isChecked ? "border-[#B84A5E] bg-[#B84A5E] text-white" : "border-[#D0C2C6] bg-white"
                    }`}
                  >
                    {isChecked && (
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Baris Durasi PO & Urutan Tampilan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EFE6E9]">
          <div className="space-y-1.5 p-3 rounded-xl bg-[#FAF6F7] border border-[#F3D9DE]">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-xs text-[#2E2427]">
                Estimasi PO (Hari) <span className="text-[#B84A5E]">*</span>
              </label>
              <span className="text-[10px] text-[#B84A5E] font-medium">Bawaan Produk</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="120"
                value={poDurationDays}
                onChange={(e) => setPoDurationDays(e.target.value)}
                required
                className="w-20 h-9 px-3 rounded-lg bg-white border border-[#E0D4D8] text-xs text-[#2E2427] font-semibold tabular-nums focus:outline-hidden focus:border-[#B84A5E]"
              />
              <span className="text-[11px] text-[#6E6266] leading-tight">
                Hari kerja pengerjaan.
              </span>
            </div>
            <p className="text-[10px] text-[#8C8084] leading-tight pt-0.5">
              Semua produk berkatalog ini otomatis memakai durasi ini.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-[#2E2427]">Urutan Tampilan</label>
            <input
              type="number"
              min="1"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
              className="w-full h-10 px-3.5 rounded-xl bg-[#FAF6F7] border border-[#E0D4D8] text-[#2E2427] focus:outline-hidden focus:border-[#B84A5E] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Status Tampil Publik */}
        <div className="space-y-1.5 pt-1">
          <label className="font-semibold text-[#2E2427]">Status Tampil Publik</label>
          <div className="flex items-center gap-2 h-10">
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isActive ? "bg-[#B84A5E]" : "bg-[#D8CACE]"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isActive ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span className="text-xs text-[#6E6266]">
              {isActive ? "Aktif di Etalase" : "Disembunyikan"}
            </span>
          </div>
        </div>

        {/* Footer Tombol Aksi */}
        <div className="pt-4 border-t border-[#EFE6E9] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 rounded-xl border border-[#EFE6E9] text-[#6E6266] hover:bg-[#FAF6F7] transition-colors font-medium"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#B84A5E] hover:bg-[#A33D50] text-white font-medium shadow-xs transition-colors disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{isEditing ? "Simpan Perubahan" : "Tambah Subkategori"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
