import { useMemo, useState } from "react";
import { Loader2, Save, Images } from "lucide-react";
import AdminDialog from "./AdminDialog";
import ImageUploader from "./ImageUploader";
import ProductPhotoPicker from "./ProductPhotoPicker";
import { addGalleryItem, updateGalleryItem } from "../../lib/supabase/gallery";
import { copyImageToFolder } from "../../lib/supabase/storage";
import { useImageCleanup } from "../../lib/hooks/useImageCleanup";

const FIELD_CLASS =
  "w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15";
const LABEL_CLASS = "block font-semibold text-[#2E2427] mb-1.5";
const GALLERY_FOLDER = "gallery";

/**
 * Modal Tambah & Edit Foto Galeri Pesanan (GalleryItemModal)
 * Satu entri = satu foto hasil pesanan custom + judul + keterangan.
 * Foto bisa diunggah baru atau dipilih dari katalog (file DISALIN ke folder gallery/,
 * agar menghapus produk tidak merusak galeri dan sebaliknya).
 *
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {() => void} props.onClose
 * @param {(message: string) => void} props.onSuccess
 * @param {Object|null} [props.itemToEdit]
 * @param {Array<{id: string, name: string}>} [props.categories]
 * @param {number} [props.nextDisplayOrder] - Urutan untuk foto baru (paling akhir)
 */
export default function GalleryItemModal({ isOpen, onClose, onSuccess, itemToEdit = null, categories = [], nextDisplayOrder = 1 }) {
  return isOpen ? (
    <GalleryItemModalContent
      key={itemToEdit?.id || "new-gallery-item"}
      onClose={onClose}
      onSuccess={onSuccess}
      itemToEdit={itemToEdit}
      categories={categories}
      nextDisplayOrder={nextDisplayOrder}
    />
  ) : null;
}

function GalleryItemModalContent({ onClose, onSuccess, itemToEdit, categories, nextDisplayOrder }) {
  const isEditing = Boolean(itemToEdit);
  const { trackUpload, commitImages } = useImageCleanup();
  const initialValues = useMemo(
    () => ({
      imageUrl: itemToEdit?.image_url || "",
      title: itemToEdit?.title || "",
      caption: itemToEdit?.caption || "",
      categoryId: itemToEdit?.category_id || "",
      isActive: itemToEdit ? itemToEdit.is_active !== false : true,
    }),
    [itemToEdit]
  );
  const [form, setForm] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialValues);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // Langkah 1: Foto dipilih dari katalog -> salin ke folder gallery/
  async function handlePickCatalogPhoto(product) {
    const { publicUrl } = await copyImageToFolder(product.image_url, GALLERY_FOLDER);
    trackUpload(publicUrl);
    setForm((prev) => ({
      ...prev,
      imageUrl: publicUrl,
      title: prev.title || product.name || "",
      categoryId: prev.categoryId || product.category || "",
    }));
  }

  // Langkah 2: Validasi & simpan
  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.imageUrl) {
      setErrorMessage("Mohon pilih foto pesanan.");
      return;
    }
    if (!form.title.trim()) {
      setErrorMessage("Mohon isi judul pesanan.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const payload = {
        image_url: form.imageUrl,
        title: form.title.trim(),
        caption: form.caption.trim() || null,
        category_id: form.categoryId || null,
        is_active: form.isActive,
        ...(isEditing ? {} : { display_order: nextDisplayOrder }),
      };
      if (isEditing) await updateGalleryItem(itemToEdit.id, payload);
      else await addGalleryItem(payload);

      // Langkah 2.1: Hapus foto lama/unggahan yang tidak dipakai lagi (setelah simpan berhasil)
      await commitImages({ previousUrls: [initialValues.imageUrl], finalUrls: [payload.image_url] });
      onSuccess?.(isEditing ? "Perubahan foto galeri tersimpan." : "Foto pesanan ditambahkan ke Galeri.");
      onClose();
    } catch (error) {
      console.error("[GalleryItemModal.handleSubmit] Gagal menyimpan foto galeri:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
      });
      setErrorMessage(error?.message || "Foto galeri belum berhasil disimpan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const isBusy = isSubmitting || isUploadingPhoto;

  return (
    <>
      <AdminDialog
        isOpen
        onClose={onClose}
        title={isEditing ? "Edit foto galeri" : "Tambah foto pesanan"}
        description="Foto hasil pesanan custom. Tampil di halaman Galeri, tidak di Katalog."
        isDirty={isDirty}
        isBusy={isBusy}
        footer={
          <div className="flex justify-end">
            <button
              type="submit"
              form="gallery-item-form"
              disabled={isBusy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <Save className="w-4 h-4" />}
              <span>{isSubmitting ? "Menyimpan..." : isUploadingPhoto ? "Menunggu foto..." : "Simpan Foto"}</span>
            </button>
          </div>
        }
      >
        <form id="gallery-item-form" onSubmit={handleSubmit} noValidate className="space-y-5">
          {errorMessage && (
            <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-[#8F2939] text-sm">
              {errorMessage}
            </p>
          )}

          <div>
            <span className={LABEL_CLASS}>Foto pesanan</span>
            {/* key berganti saat foto dipilih dari katalog, agar pratinjau ikut berganti */}
            <ImageUploader
              key={form.imageUrl || "empty"}
              currentImageUrl={form.imageUrl}
              bucketName="products"
              folder={GALLERY_FOLDER}
              label="Unggah foto dari galeri"
              onUploadingChange={setIsUploadingPhoto}
              onUploadSuccess={({ publicUrl }) => {
                trackUpload(publicUrl);
                updateField("imageUrl", publicUrl);
              }}
              onRemove={() => updateField("imageUrl", "")}
              extraActions={
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(true)}
                  className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl border border-[#E0D4D8] bg-white text-sm font-medium text-[#2E2427] hover:bg-[#FAF6F7] cursor-pointer"
                >
                  <Images className="w-4 h-4" aria-hidden="true" />
                  <span>{form.imageUrl ? "Ganti dari Katalog" : "Pilih dari Katalog"}</span>
                </button>
              }
            />
          </div>

          <div>
            <label htmlFor="gallery-title" className={LABEL_CLASS}>
              Judul pesanan
            </label>
            <input
              id="gallery-title"
              type="text"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              maxLength={120}
              placeholder="Contoh: Souvenir pernikahan Rina & Andi"
              className={FIELD_CLASS}
            />
          </div>

          <div>
            <label htmlFor="gallery-caption" className={LABEL_CLASS}>
              Keterangan <span className="font-normal text-[#5E5256]">(opsional)</span>
            </label>
            <textarea
              id="gallery-caption"
              rows={3}
              value={form.caption}
              onChange={(event) => updateField("caption", event.target.value)}
              placeholder="Contoh: 150 pcs gantungan kunci rajut, warna sage, Mei 2026"
              className={`${FIELD_CLASS} py-3 leading-relaxed`}
            />
          </div>

          <div>
            <label htmlFor="gallery-category" className={LABEL_CLASS}>
              Kategori <span className="font-normal text-[#5E5256]">(opsional, untuk filter di Galeri)</span>
            </label>
            <select
              id="gallery-category"
              value={form.categoryId}
              onChange={(event) => updateField("categoryId", event.target.value)}
              className={FIELD_CLASS}
            >
              <option value="">Tanpa kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-start gap-3 min-h-11 py-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => updateField("isActive", event.target.checked)}
              className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
            />
            <span>Tampilkan di halaman Galeri</span>
          </label>
        </form>
      </AdminDialog>

      <ProductPhotoPicker
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={handlePickCatalogPhoto}
        title="Pilih foto pesanan dari katalog"
      />
    </>
  );
}
