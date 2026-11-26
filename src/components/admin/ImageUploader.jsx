import { useState, useRef, useId } from "react";
import { UploadCloud, Trash2, Loader2, RefreshCw } from "lucide-react";
import { uploadImageToStorage } from "../../lib/supabase/storage";

/**
 * Komponen ImageUploader Studio
 * Foto dikompresi otomatis (WebP) di browser sebelum dikirim ke Supabase Storage.
 *
 * Catatan keamanan data: tombol "Hapus" hanya mengosongkan foto di formulir. File di storage
 * dihapus oleh formulir induk lewat hook `useImageCleanup` SETELAH simpan berhasil, sehingga bila
 * admin membatalkan formulir, item lama masih memakai fotonya dan tidak rusak.
 *
 * @param {Object} props
 * @param {string} props.currentImageUrl - URL foto saat ini (mode edit)
 * @param {string} props.bucketName - Nama bucket ('products' | 'testimonials' | 'custom-references')
 * @param {string} props.folder - Subdirektori di bucket (default: 'items')
 * @param {(result: {publicUrl: string, storagePath: string}) => void} props.onUploadSuccess
 * @param {() => void} props.onRemove
 * @param {(isUploading: boolean) => void} [props.onUploadingChange] - Dipakai formulir induk untuk mengunci tombol Simpan
 * @param {string} [props.label] - Teks label pemilih foto
 * @param {import("react").ReactNode} [props.extraActions] - Tombol tambahan (misal "Pilih dari Katalog")
 *   yang dirender sejajar tombol Ganti/Hapus, atau di bawah area unggah saat belum ada foto.
 *   Bila URL foto diubah dari luar, induk memberi `key` baru agar pratinjau ikut berganti.
 */
export default function ImageUploader({
  currentImageUrl = "",
  bucketName = "products",
  folder = "items",
  onUploadSuccess,
  onRemove,
  onUploadingChange,
  label = "Pilih foto dari galeri atau kamera",
  extraActions = null,
}) {
  const inputId = useId();
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [previewUrl, setPreviewUrl] = useState(currentImageUrl);
  const fileInputRef = useRef(null);

  function updateUploading(nextValue) {
    setIsUploading(nextValue);
    onUploadingChange?.(nextValue);
  }

  // Langkah 1: Pilih, pratinjau, lalu unggah foto
  async function handleFileSelected(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Langkah 1.1: Validasi tipe file gambar
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Pilih berkas foto (JPG, PNG, atau WEBP).");
      return;
    }

    try {
      setErrorMessage("");
      updateUploading(true);

      // Langkah 1.2: Pratinjau lokal instan
      setPreviewUrl(URL.createObjectURL(file));

      // Langkah 1.3: Kompres & unggah
      const uploadResult = await uploadImageToStorage(file, bucketName, folder);

      // Langkah 1.4: Ganti pratinjau dengan URL permanen, beri tahu formulir induk
      setPreviewUrl(uploadResult.publicUrl);
      onUploadSuccess?.(uploadResult);
    } catch (error) {
      console.error("[ImageUploader.handleFileSelected] Gagal memproses foto:", {
        errorMessage: error?.message,
        errorCause: error?.cause?.message,
        errorStack: error?.stack,
        bucketName,
        fileSize: file?.size,
      });
      setErrorMessage("Foto belum berhasil diunggah. Pastikan koneksi stabil, lalu coba lagi.");
      setPreviewUrl(currentImageUrl);
    } finally {
      updateUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  // Langkah 2: Kosongkan foto di formulir (file di storage dihapus induk setelah simpan, lihat catatan di atas)
  function handleRemovePhoto() {
    setPreviewUrl("");
    setErrorMessage("");
    onRemove?.();
  }

  const secondaryButtonClass =
    "inline-flex items-center gap-1.5 min-h-11 px-3 rounded-xl border text-sm font-medium transition-colors duration-150 disabled:opacity-50 cursor-pointer";

  return (
    <div className="space-y-2">
      <input
        id={inputId}
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileSelected}
        className="sr-only"
        disabled={isUploading}
      />

      {previewUrl ? (
        <div className="rounded-2xl border border-[#EFE6E9] bg-[#FAF6F7] p-2 flex items-center gap-3">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0">
            <img src={previewUrl} alt="Pratinjau foto" className="w-full h-full object-cover" />
            {isUploading && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-[#B84A5E] animate-spin motion-reduce:animate-none" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#2E2427]" aria-live="polite">
              {isUploading ? "Mengunggah foto..." : "Foto siap dipakai"}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <label
                htmlFor={inputId}
                className={`${secondaryButtonClass} bg-white border-[#E0D4D8] text-[#2E2427] hover:bg-[#FAF6F7] ${
                  isUploading ? "pointer-events-none opacity-50" : ""
                }`}
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Ganti</span>
              </label>
              <button
                type="button"
                onClick={handleRemovePhoto}
                disabled={isUploading}
                className={`${secondaryButtonClass} bg-white border-[#F3D9DE] text-[#9A3849] hover:bg-[#FDF4F5]`}
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Hapus</span>
              </button>
              {extraActions}
            </div>
          </div>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className={`w-full p-6 rounded-2xl border-2 border-dashed border-[#E0D4D8] hover:border-[#B84A5E] focus-within:border-[#B84A5E] bg-[#FAF6F7] text-center cursor-pointer transition-colors duration-150 flex flex-col items-center justify-center gap-2 ${
            isUploading ? "pointer-events-none opacity-60" : ""
          }`}
        >
          {isUploading ? (
            <Loader2 className="w-6 h-6 text-[#B84A5E] animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            <UploadCloud className="w-6 h-6 text-[#B84A5E]" aria-hidden="true" />
          )}
          <span className="text-sm font-semibold text-[#2E2427]">{isUploading ? "Mengunggah foto..." : label}</span>
          <span className="text-xs md:text-sm text-[#5E5256]">JPG, PNG, atau WEBP. Ukuran diperkecil otomatis.</span>
        </label>
      )}

      {!previewUrl && extraActions && <div className="flex flex-wrap gap-2">{extraActions}</div>}

      {errorMessage && (
        <p role="alert" className="text-sm text-[#8F2939] bg-[#FDF4F5] p-2.5 rounded-xl">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
