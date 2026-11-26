import { useMemo, useState } from "react";
import { Loader2, Save } from "lucide-react";
import AdminDialog from "./AdminDialog";
import ImageUploader from "./ImageUploader";
import { addCategory, updateCategory } from "../../lib/supabase/categories";
import { toUniqueSlug } from "../../lib/utils/slug";
import { useImageCleanup } from "../../lib/hooks/useImageCleanup";

const FIELD_CLASS =
  "w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15";
const LABEL_CLASS = "block font-semibold text-[#2E2427] mb-1.5";

/**
 * Modal Tambah & Edit Kategori (CategoryModal)
 * Kode unik (slug) dibuat otomatis dari nama dan disembunyikan di "Pengaturan lanjutan".
 * Urutan tampil diatur dengan tombol naik/turun di halaman Kategori, bukan diketik di sini.
 *
 * @param {Object} props
 * @param {string[]} [props.existingIds] - Kode kategori yang sudah ada (untuk membuat kode unik)
 * @param {number} [props.nextDisplayOrder] - Urutan untuk kategori baru (paling akhir)
 */
export default function CategoryModal({ isOpen, onClose, onSuccess, categoryToEdit = null, existingIds = [], nextDisplayOrder = 1 }) {
  return isOpen ? (
    <CategoryModalContent
      key={categoryToEdit?.id || "new-category"}
      onClose={onClose}
      onSuccess={onSuccess}
      categoryToEdit={categoryToEdit}
      existingIds={existingIds}
      nextDisplayOrder={nextDisplayOrder}
    />
  ) : null;
}

function CategoryModalContent({ onClose, onSuccess, categoryToEdit, existingIds, nextDisplayOrder }) {
  const isEditing = Boolean(categoryToEdit);
  const { trackUpload, commitImages } = useImageCleanup();

  const initialValues = useMemo(
    () => ({
      name: categoryToEdit?.name || categoryToEdit?.label || "",
      description: categoryToEdit?.description || "",
      defaultPoDays: String(categoryToEdit?.defaultPoDays || 14),
      coverImageUrl: categoryToEdit?.coverImageUrl || "",
      isActive: categoryToEdit?.isActive !== false,
    }),
    [categoryToEdit]
  );
  const [form, setForm] = useState(initialValues);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialValues);

  // Kode unik: tetap untuk kategori lama, otomatis dari nama untuk kategori baru
  const slugPreview = isEditing ? categoryToEdit.id : toUniqueSlug(form.name, existingIds);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // Langkah 1: Simpan kategori
  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim()) {
      setErrorMessage("Mohon isi nama kategori.");
      return;
    }
    const poDays = Number(form.defaultPoDays);
    if (!Number.isFinite(poDays) || poDays < 1) {
      setErrorMessage("Mohon isi estimasi Pre-Order minimal 1 hari.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const payload = {
        id: slugPreview,
        name: form.name.trim(),
        description: form.description.trim() || null,
        defaultPoDays: Math.round(poDays),
        defaultPoText: `${Math.round(poDays)} Hari`,
        coverImageUrl: form.coverImageUrl.trim() || null,
        isActive: form.isActive,
        ...(isEditing ? {} : { displayOrder: nextDisplayOrder }),
      };

      if (isEditing) await updateCategory(categoryToEdit.id, payload);
      else await addCategory(payload);

      // Hapus foto sampul lama/unggahan yang tidak dipakai lagi dari Storage
      await commitImages({ previousUrls: [initialValues.coverImageUrl], finalUrls: [payload.coverImageUrl] });
      onSuccess?.(isEditing ? "Perubahan kategori tersimpan." : `Kategori "${payload.name}" ditambahkan.`);
      onClose();
    } catch (error) {
      // Lapisan categories.js sudah mengubah error database menjadi pesan ramah
      setErrorMessage(error?.message || "Kategori belum berhasil disimpan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AdminDialog
      isOpen
      onClose={onClose}
      title={isEditing ? "Edit Kategori" : "Tambah Kategori"}
      isDirty={isDirty}
      isBusy={isSubmitting}
      footer={
        <div className="flex justify-end">
          <button
            type="submit"
            form="category-form"
            disabled={isSubmitting || isUploadingPhoto}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <Save className="w-4 h-4" />}
            <span>{isSubmitting ? "Menyimpan..." : "Simpan Kategori"}</span>
          </button>
        </div>
      }
    >
      <form id="category-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && (
          <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-[#8F2939] text-sm">
            {errorMessage}
          </p>
        )}

        <div>
          <label htmlFor="category-name" className={LABEL_CLASS}>
            Nama kategori
          </label>
          <input
            id="category-name"
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Contoh: Rajutan"
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="category-po-days" className={LABEL_CLASS}>
            Estimasi Pre-Order standar (hari)
          </label>
          <input
            id="category-po-days"
            type="text"
            inputMode="numeric"
            value={form.defaultPoDays}
            onChange={(event) => updateField("defaultPoDays", event.target.value.replace(/\D/g, ""))}
            aria-describedby="category-po-hint"
            className={`${FIELD_CLASS} max-w-40 tabular-nums`}
          />
          <p id="category-po-hint" className="mt-1.5 text-xs md:text-sm text-[#5E5256]">
            Dipakai bila produk belum punya jenis (subkategori). Pembeli melihatnya sebagai hari kalender.
          </p>
        </div>

        <div>
          <label htmlFor="category-desc" className={LABEL_CLASS}>
            Deskripsi <span className="font-normal text-[#5E5256]">(opsional)</span>
          </label>
          <textarea
            id="category-desc"
            rows={2}
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
            className={`${FIELD_CLASS} py-3`}
          />
        </div>

        <div>
          <span className={LABEL_CLASS}>
            Foto sampul <span className="font-normal text-[#5E5256]">(opsional)</span>
          </span>
          <ImageUploader
            currentImageUrl={form.coverImageUrl}
            bucketName="products"
            folder="categories"
            onUploadingChange={setIsUploadingPhoto}
            onUploadSuccess={({ publicUrl }) => {
              trackUpload(publicUrl);
              updateField("coverImageUrl", publicUrl);
            }}
            onRemove={() => updateField("coverImageUrl", "")}
          />
        </div>

        <label className="flex items-start gap-3 min-h-11 py-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => updateField("isActive", event.target.checked)}
            className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
          />
          <span>Tampilkan kategori ini di katalog</span>
        </label>

        <details className="rounded-xl bg-[#FAF6F7] px-3.5 py-2">
          <summary className="min-h-11 flex items-center cursor-pointer text-sm font-semibold text-[#4F4347]">
            Pengaturan lanjutan
          </summary>
          <p className="pb-2 text-sm text-[#5E5256]">
            Kode tautan: <span className="font-medium text-[#2E2427]">{slugPreview || "(diisi otomatis dari nama)"}</span>
            {isEditing && <span className="block text-xs md:text-sm mt-1">Kode tidak berubah setelah kategori dibuat.</span>}
          </p>
        </details>
      </form>
    </AdminDialog>
  );
}
