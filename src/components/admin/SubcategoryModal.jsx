import { useMemo, useState } from "react";
import { Loader2, Save, Check } from "lucide-react";
import AdminDialog from "./AdminDialog";
import { addSubcategory, updateSubcategory } from "../../lib/supabase/subcategories";
import { toUniqueSlug } from "../../lib/utils/slug";

const FIELD_CLASS =
  "w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15";
const LABEL_CLASS = "block font-semibold text-[#2E2427] mb-1.5";

/**
 * Modal Tambah & Edit Jenis Produk / Subkategori (SubcategoryModal)
 * Durasi Pre-Order diatur SEKALI di sini dan otomatis berlaku untuk semua produk berjenis ini
 * (AGENTS.md aturan bisnis 1). Satu jenis boleh terhubung ke beberapa kategori.
 *
 * @param {Object} props
 * @param {Array} props.availableCategories
 * @param {string[]} [props.existingIds]
 * @param {number} [props.nextDisplayOrder]
 * @param {Object<string, number>} [props.productCountById] - Jumlah produk per jenis
 */
export default function SubcategoryModal({
  isOpen,
  onClose,
  onSuccess,
  subcategoryToEdit = null,
  availableCategories = [],
  existingIds = [],
  nextDisplayOrder = 1,
  productCountById = {},
}) {
  return isOpen ? (
    <SubcategoryModalContent
      key={subcategoryToEdit?.id || "new-subcategory"}
      onClose={onClose}
      onSuccess={onSuccess}
      subcategoryToEdit={subcategoryToEdit}
      availableCategories={availableCategories}
      existingIds={existingIds}
      nextDisplayOrder={nextDisplayOrder}
      productCount={subcategoryToEdit ? productCountById[subcategoryToEdit.id] || 0 : 0}
    />
  ) : null;
}

function SubcategoryModalContent({
  onClose,
  onSuccess,
  subcategoryToEdit,
  availableCategories,
  existingIds,
  nextDisplayOrder,
  productCount,
}) {
  const isEditing = Boolean(subcategoryToEdit);
  const initialValues = useMemo(
    () => ({
      name: subcategoryToEdit?.name || "",
      categoryIds: Array.isArray(subcategoryToEdit?.categoryIds) ? subcategoryToEdit.categoryIds : [],
      poDurationDays: String(subcategoryToEdit?.poDurationDays || 14),
      isActive: subcategoryToEdit?.isActive !== false,
    }),
    [subcategoryToEdit]
  );
  const [form, setForm] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialValues);
  const slugPreview = isEditing ? subcategoryToEdit.id : toUniqueSlug(form.name, existingIds);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleParentCategory(categoryId) {
    setForm((prev) => ({
      ...prev,
      categoryIds: prev.categoryIds.includes(categoryId)
        ? prev.categoryIds.filter((id) => id !== categoryId)
        : [...prev.categoryIds, categoryId],
    }));
  }

  // Langkah 1: Simpan jenis produk
  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim()) {
      setErrorMessage("Mohon isi nama jenis produk.");
      return;
    }
    if (form.categoryIds.length === 0) {
      setErrorMessage("Pilih minimal satu kategori untuk jenis ini.");
      return;
    }
    const poDays = Number(form.poDurationDays);
    if (!Number.isFinite(poDays) || poDays < 1) {
      setErrorMessage("Mohon isi lama pengerjaan minimal 1 hari.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const payload = {
        id: slugPreview,
        name: form.name.trim(),
        categoryIds: form.categoryIds,
        poDurationDays: Math.round(poDays),
        isActive: form.isActive,
        ...(isEditing ? {} : { displayOrder: nextDisplayOrder }),
      };

      if (isEditing) await updateSubcategory(subcategoryToEdit.id, payload);
      else await addSubcategory(payload);

      onSuccess?.(isEditing ? "Perubahan jenis produk tersimpan." : `Jenis "${payload.name}" ditambahkan.`);
      onClose();
    } catch (error) {
      setErrorMessage(error?.message || "Jenis produk belum berhasil disimpan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AdminDialog
      isOpen
      onClose={onClose}
      title={isEditing ? "Edit Jenis Produk" : "Tambah Jenis Produk"}
      description="Contoh jenis: Tas Rajut, Bros, Gantungan Kunci."
      isDirty={isDirty}
      isBusy={isSubmitting}
      footer={
        <div className="flex justify-end">
          <button
            type="submit"
            form="subcategory-form"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <Save className="w-4 h-4" />}
            <span>{isSubmitting ? "Menyimpan..." : "Simpan Jenis"}</span>
          </button>
        </div>
      }
    >
      <form id="subcategory-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && (
          <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-[#8F2939] text-sm">
            {errorMessage}
          </p>
        )}

        <div>
          <label htmlFor="subcategory-name" className={LABEL_CLASS}>
            Nama jenis
          </label>
          <input
            id="subcategory-name"
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Contoh: Tas Rajut"
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="subcategory-po-days" className={LABEL_CLASS}>
            Lama pengerjaan Pre-Order (hari)
          </label>
          <input
            id="subcategory-po-days"
            type="text"
            inputMode="numeric"
            value={form.poDurationDays}
            onChange={(event) => updateField("poDurationDays", event.target.value.replace(/\D/g, ""))}
            aria-describedby="subcategory-po-hint"
            className={`${FIELD_CLASS} max-w-40 tabular-nums`}
          />
          <p id="subcategory-po-hint" className="mt-1.5 text-xs md:text-sm text-[#5E5256]">
            Hari kalender. Langsung berlaku untuk{" "}
            {isEditing ? <strong>{productCount} produk</strong> : "semua produk"} berjenis ini di katalog.
          </p>
        </div>

        <fieldset>
          <legend className={LABEL_CLASS}>Masuk ke kategori</legend>
          <p className="-mt-1 mb-2 text-xs md:text-sm text-[#5E5256]">
            Boleh lebih dari satu. Misal "Bros Rajut" bisa masuk Bros dan Rajutan.
          </p>
          {availableCategories.length === 0 ? (
            <p className="text-sm text-[#5E5256]">Belum ada kategori. Buat kategori dulu.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {availableCategories.map((category) => {
                const isChecked = form.categoryIds.includes(category.id);
                return (
                  <label
                    key={category.id}
                    className={`flex items-center gap-3 min-h-11 px-3 rounded-xl border cursor-pointer ${
                      isChecked ? "border-[#B84A5E] bg-[#FBF0F2]" : "border-[#E3D5DA] bg-white"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleParentCategory(category.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        isChecked ? "bg-[#B84A5E] border-[#B84A5E] text-white" : "border-[#C9B8BE]"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-sm font-medium text-[#2E2427]">{category.name}</span>
                  </label>
                );
              })}
            </div>
          )}
        </fieldset>

        <label className="flex items-start gap-3 min-h-11 py-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => updateField("isActive", event.target.checked)}
            className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
          />
          <span>Tampilkan jenis ini sebagai pilihan di katalog</span>
        </label>

        <details className="rounded-xl bg-[#FAF6F7] px-3.5 py-2">
          <summary className="min-h-11 flex items-center cursor-pointer text-sm font-semibold text-[#4F4347]">
            Pengaturan lanjutan
          </summary>
          <p className="pb-2 text-sm text-[#5E5256]">
            Kode tautan: <span className="font-medium text-[#2E2427]">{slugPreview || "(diisi otomatis dari nama)"}</span>
          </p>
        </details>
      </form>
    </AdminDialog>
  );
}
