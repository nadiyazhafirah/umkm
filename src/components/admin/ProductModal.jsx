import { useState, useEffect, useMemo } from "react";
import { Loader2, Save, Info } from "lucide-react";
import AdminDialog from "./AdminDialog";
import ImageUploader from "./ImageUploader";
import { addProduct, updateProduct } from "../../lib/supabase/products";
import { getCategories } from "../../lib/supabase/categories";
import { getSubcategories } from "../../lib/supabase/subcategories";
import { resolvePoDurationDays } from "../../lib/utils/productMeta";
import { useImageCleanup } from "../../lib/hooks/useImageCleanup";

// Kelas bersama: input 16px di ponsel (mencegah zoom otomatis iOS), 44px tinggi
const FIELD_CLASS =
  "w-full min-h-11 px-3.5 rounded-xl bg-white border border-[#E0D4D8] text-base md:text-sm text-[#2E2427] placeholder:text-[#75676B] focus:outline-none focus:border-[#B84A5E] focus:ring-2 focus:ring-[#B84A5E]/15";
const LABEL_CLASS = "block font-semibold text-[#2E2427] mb-1.5";
const CHECKBOX_ROW_CLASS = "flex items-start gap-3 min-h-11 py-2 cursor-pointer";

/**
 * Modal Tambah & Edit Produk (ProductModal)
 * - Durasi PO otomatis dari subkategori -> kategori (productMeta.resolvePoDurationDays), tanpa angka tetap di kode.
 * - Tombol Simpan terkunci selama foto masih diunggah, agar produk tidak tersimpan tanpa foto.
 * - Isian tidak hilang bila admin mengetuk di luar dialog (AdminDialog + isDirty).
 */
export default function ProductModal({
  isOpen,
  onClose,
  onSuccess,
  productToEdit = null,
  availableCategories = null,
  availableSubcategories = null,
}) {
  // Kunci `key` memastikan state formulir dibuat ulang setiap kali produk yang diedit berganti
  return isOpen ? (
    <ProductModalContent
      key={productToEdit?.id || "new-product"}
      onClose={onClose}
      onSuccess={onSuccess}
      productToEdit={productToEdit}
      availableCategories={availableCategories}
      availableSubcategories={availableSubcategories}
    />
  ) : null;
}

function ProductModalContent({ onClose, onSuccess, productToEdit, availableCategories, availableSubcategories }) {
  const isEditing = Boolean(productToEdit);
  const { trackUpload, commitImages } = useImageCleanup();

  // Langkah 1: Daftar kategori & subkategori (dari halaman induk, lalu disegarkan dari Supabase)
  const [categoriesList, setCategoriesList] = useState(
    Array.isArray(availableCategories) ? availableCategories.filter((item) => item.id !== "all") : []
  );
  const [subcategoriesList, setSubcategoriesList] = useState(
    Array.isArray(availableSubcategories) ? availableSubcategories : []
  );

  // Langkah 1.1: Nilai awal formulir (juga dipakai untuk mendeteksi perubahan yang belum disimpan)
  const initialValues = useMemo(
    () => ({
      name: productToEdit?.name || "",
      category: productToEdit?.category || "",
      subcategory: productToEdit?.subcategory || "",
      price: productToEdit?.price != null && Number(productToEdit.price) > 0 ? String(productToEdit.price) : "",
      isStartingPrice: Boolean(productToEdit?.is_starting_price),
      hidePrice: Boolean(productToEdit?.hide_price),
      status: productToEdit?.status || "ready",
      imageUrl: productToEdit?.image_url || "",
      storagePath: productToEdit?.storage_path || "",
      description: productToEdit?.description || "",
      isFeatured: Boolean(productToEdit?.is_featured),
    }),
    [productToEdit]
  );
  const [form, setForm] = useState(initialValues);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const isDirty = JSON.stringify(form) !== JSON.stringify(initialValues);

  // Langkah 1.2: Segarkan taksonomi dari Supabase; produk baru otomatis memakai kategori pertama
  useEffect(() => {
    let ignore = false;
    Promise.all([getCategories({ activeOnly: false }), getSubcategories({ activeOnly: false })])
      .then(([cats, subs]) => {
        if (ignore) return;
        if (Array.isArray(cats) && cats.length > 0) {
          setCategoriesList(cats);
          setForm((prev) => (prev.category && cats.some((c) => c.id === prev.category) ? prev : { ...prev, category: cats[0].id }));
        }
        if (Array.isArray(subs)) setSubcategoriesList(subs);
      })
      .catch((error) => {
        console.error("[ProductModal] Kendala saat memuat kategori:", { errorMessage: error?.message });
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Langkah 2: Durasi PO yang akan dipakai (subkategori -> kategori), tampil hanya untuk produk PO
  const resolvedPoDays = resolvePoDurationDays(
    { category: form.category, subcategory: form.subcategory || null, po_duration_days: null },
    { categories: categoriesList, subcategories: subcategoriesList }
  );
  const selectedSubcategory = subcategoriesList.find((item) => item.id === form.subcategory);

  // Langkah 3: Simpan ke Supabase
  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      setErrorMessage("Mohon isi nama produk.");
      return;
    }
    if (!form.category) {
      setErrorMessage("Mohon pilih kategori. Buat kategori dulu di menu Kategori bila belum ada.");
      return;
    }

    // Langkah 3.1: Harga wajib (> 0) hanya bila tidak disembunyikan
    const numericPrice = Number(form.price);
    if (!form.hidePrice && (form.price.trim() === "" || Number.isNaN(numericPrice) || numericPrice <= 0)) {
      setErrorMessage('Mohon isi harga (lebih dari 0), atau centang "Sembunyikan harga" untuk produk konsultasi.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const payload = {
        name: form.name.trim(),
        category: form.category,
        subcategory: form.subcategory || null,
        price: Number.isNaN(numericPrice) || numericPrice < 0 ? 0 : numericPrice,
        is_starting_price: form.isStartingPrice,
        hide_price: form.hidePrice,
        status: form.status,
        po_duration_days: resolvedPoDays || 0,
        image_url: form.imageUrl.trim() || null,
        storage_path: form.storagePath.trim() || null,
        description: form.description.trim() || null,
        is_featured: form.isFeatured,
      };

      if (isEditing) await updateProduct(productToEdit.id, payload);
      else await addProduct(payload);

      // Hapus foto lama/unggahan yang tidak dipakai lagi dari Storage (setelah simpan berhasil)
      await commitImages({ previousUrls: [initialValues.imageUrl], finalUrls: [payload.image_url] });
      onSuccess?.(isEditing ? "Perubahan produk tersimpan." : "Produk baru ditambahkan ke katalog.");
      onClose();
    } catch (error) {
      console.error("[ProductModal.handleSubmit] Kendala saat menyimpan produk:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
        errorStack: error?.stack,
      });
      // Lapisan products.js sudah mengembalikan pesan ramah
      setErrorMessage(error?.message || "Produk belum berhasil disimpan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  // Subkategori yang cocok dengan kategori terpilih tampil lebih dulu
  const matchingSubcategories = subcategoriesList.filter(
    (sub) => !Array.isArray(sub.categoryIds) || sub.categoryIds.length === 0 || sub.categoryIds.includes(form.category)
  );
  const otherSubcategories = subcategoriesList.filter(
    (sub) => Array.isArray(sub.categoryIds) && sub.categoryIds.length > 0 && !sub.categoryIds.includes(form.category)
  );
  const extraCategoryNames = (selectedSubcategory?.categoryIds || [])
    .filter((id) => id !== form.category)
    .map((id) => categoriesList.find((cat) => cat.id === id)?.name || id);

  const isSaveLocked = isSubmitting || isUploadingPhoto;

  return (
    <AdminDialog
      isOpen
      onClose={onClose}
      title={isEditing ? "Edit Produk" : "Tambah Produk"}
      isDirty={isDirty}
      isBusy={isSubmitting}
      footer={
        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2">
          {isUploadingPhoto && <p className="text-sm text-[#5E5256] sm:mr-auto">Tunggu foto selesai diunggah...</p>}
          <button
            type="submit"
            form="product-form"
            disabled={isSaveLocked}
            className="inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl bg-[#B84A5E] hover:bg-[#9A3849] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" /> : <Save className="w-4 h-4" />}
            <span>{isSubmitting ? "Menyimpan..." : isEditing ? "Simpan Perubahan" : "Simpan Produk"}</span>
          </button>
        </div>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && (
          <p role="alert" className="p-3 rounded-xl bg-[#FDF4F5] text-[#8F2939] text-sm leading-relaxed">
            {errorMessage}
          </p>
        )}

        <div>
          <span className={LABEL_CLASS}>Foto produk</span>
          <ImageUploader
            currentImageUrl={form.imageUrl}
            bucketName="products"
            folder="items"
            onUploadingChange={setIsUploadingPhoto}
            onUploadSuccess={({ publicUrl, storagePath }) => {
              trackUpload(publicUrl);
              setForm((prev) => ({ ...prev, imageUrl: publicUrl, storagePath }));
            }}
            onRemove={() => setForm((prev) => ({ ...prev, imageUrl: "", storagePath: "" }))}
          />
        </div>

        <div>
          <label htmlFor="product-name" className={LABEL_CLASS}>
            Nama produk
          </label>
          <input
            id="product-name"
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Contoh: Tas Rajut Daisy Pastel"
            className={FIELD_CLASS}
          />
        </div>

        {/* Status sebagai pilihan berlabel jelas */}
        <fieldset>
          <legend className={LABEL_CLASS}>Status stok</legend>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#FAF6F7]">
            {[
              { id: "ready", label: "Ready Stock", hint: "Siap kirim, lunas" },
              { id: "po", label: "Pre-Order", hint: "Dibuat dulu, DP 20%" },
            ].map((option) => (
              <label
                key={option.id}
                className={`min-h-12 px-3 py-2 rounded-lg cursor-pointer border ${
                  form.status === option.id ? "bg-white border-[#F3D9DE]" : "border-transparent"
                }`}
              >
                <input
                  type="radio"
                  name="product-status"
                  value={option.id}
                  checked={form.status === option.id}
                  onChange={() => updateField("status", option.id)}
                  className="sr-only"
                />
                <span className={`block font-semibold ${form.status === option.id ? "text-[#9A3849]" : "text-[#2E2427]"}`}>
                  {option.label}
                </span>
                <span className="block text-xs text-[#5E5256]">{option.hint}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="product-category" className={LABEL_CLASS}>
              Kategori
            </label>
            <select
              id="product-category"
              value={form.category}
              onChange={(event) => updateField("category", event.target.value)}
              className={FIELD_CLASS}
            >
              {categoriesList.length === 0 && <option value="">Belum ada kategori</option>}
              {categoriesList.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name || cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="product-subcategory" className={LABEL_CLASS}>
              Jenis <span className="font-normal text-[#5E5256]">(opsional)</span>
            </label>
            <select
              id="product-subcategory"
              value={form.subcategory}
              onChange={(event) => updateField("subcategory", event.target.value)}
              className={FIELD_CLASS}
            >
              <option value="">Tanpa jenis khusus</option>
              {matchingSubcategories.length > 0 && (
                <optgroup label="Sesuai kategori ini">
                  {matchingSubcategories.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {otherSubcategories.length > 0 && (
                <optgroup label="Lainnya">
                  {otherSubcategories.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>

        {extraCategoryNames.length > 0 && (
          <p className="p-3 rounded-xl bg-[#FBF0F2] text-sm text-[#6B2A37] flex items-start gap-2 leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Produk ini juga akan muncul saat pembeli memilih kategori <strong>{extraCategoryNames.join(", ")}</strong>.
            </span>
          </p>
        )}

        {form.status === "po" && (
          <p className="p-3 rounded-xl bg-[#F3E8F5] text-sm text-[#4F3F4F]">
            {resolvedPoDays ? (
              <>
                Estimasi pengerjaan yang tampil ke pembeli: <strong>~{resolvedPoDays} hari</strong>
                {selectedSubcategory ? ` (dari jenis ${selectedSubcategory.name})` : " (dari kategori)"}.
              </>
            ) : (
              "Estimasi hari belum diatur. Atur di menu Kategori agar pembeli melihat lama pengerjaan."
            )}
          </p>
        )}

        <div className="space-y-1">
          <label htmlFor="product-price" className={LABEL_CLASS}>
            Harga (Rp){form.hidePrice && <span className="font-normal text-[#5E5256]"> (opsional)</span>}
          </label>
          <input
            id="product-price"
            type="text"
            inputMode="numeric"
            value={form.price}
            onChange={(event) => updateField("price", event.target.value.replace(/\D/g, ""))}
            placeholder={form.hidePrice ? "Boleh dikosongkan" : "Contoh: 25000"}
            aria-required={!form.hidePrice}
            className={`${FIELD_CLASS} tabular-nums`}
          />
          <label className={CHECKBOX_ROW_CLASS}>
            <input
              type="checkbox"
              checked={form.isStartingPrice}
              onChange={(event) => updateField("isStartingPrice", event.target.checked)}
              className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
            />
            <span>Tampilkan sebagai "Mulai dari"</span>
          </label>
          <label className={CHECKBOX_ROW_CLASS}>
            <input
              type="checkbox"
              checked={form.hidePrice}
              onChange={(event) => updateField("hidePrice", event.target.checked)}
              className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
            />
            <span>Sembunyikan harga (pembeli menanyakan harga lewat WhatsApp)</span>
          </label>
        </div>

        <div>
          <label htmlFor="product-desc" className={LABEL_CLASS}>
            Deskripsi <span className="font-normal text-[#5E5256]">(opsional)</span>
          </label>
          <textarea
            id="product-desc"
            rows={3}
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="Bahan, ukuran, pilihan warna"
            className={`${FIELD_CLASS} py-3 leading-relaxed`}
          />
        </div>

        <div className="pt-1 border-t border-[#EFE6E9]">
          <label className={CHECKBOX_ROW_CLASS}>
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(event) => updateField("isFeatured", event.target.checked)}
              className="w-5 h-5 mt-0.5 accent-[#B84A5E] shrink-0"
            />
            <span>Tandai Terfavorit (tampil lebih dulu di Beranda)</span>
          </label>
        </div>
      </form>
    </AdminDialog>
  );
}
