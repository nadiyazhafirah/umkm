import { useState, useRef } from "react";
import { UploadCloud, Trash2, Loader2, RefreshCw } from "lucide-react";
import { uploadImageToStorage, deleteImageFromStorage } from "../../lib/supabase/storage";

/**
 * Komponen ImageUploader Studio
 * Mengompresi otomatis foto ke format .webp sebelum dikirim ke Supabase Storage.
 *
 * @param {Object} props
 * @param {string} props.currentImageUrl - URL foto saat ini (jika mode edit)
 * @param {string} props.currentStoragePath - Path internal foto di storage (jika ada)
 * @param {string} props.bucketName - Nama bucket ('products' | 'testimonials' | 'custom-references')
 * @param {string} props.folder - Nama subdirektori di bucket (default: 'items')
 * @param {function} props.onUploadSuccess - Callback yang menerima ({ publicUrl, storagePath })
 * @param {function} props.onRemove - Callback saat foto dihapus
 */
export default function ImageUploader({
  currentImageUrl = "",
  currentStoragePath = "",
  bucketName = "products",
  folder = "items",
  onUploadSuccess,
  onRemove,
}) {
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [previewUrl, setPreviewUrl] = useState(currentImageUrl);
  const fileInputRef = useRef(null);

  // Langkah 1: Handler pemilihan dan pemrosesan foto dari perangkat
  async function handleFileSelected(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Langkah 1.1: Validasi tipe file gambar
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Mohon pilih berkas gambar yang valid (JPG, PNG, atau WEBP).");
      return;
    }

    try {
      setErrorMessage("");
      setIsUploading(true);

      // Langkah 1.2: Buat preview lokal cepat untuk kenyamanan pengguna
      const localPreview = URL.createObjectURL(file);
      setPreviewUrl(localPreview);

      // Langkah 1.3: Unggah foto ke Supabase Storage (otomatis kompresi WebP di browser)
      const uploadResult = await uploadImageToStorage(file, bucketName, folder);

      // Langkah 1.4: Update preview permanen dari CDN Supabase
      setPreviewUrl(uploadResult.publicUrl);

      // Langkah 1.5: Panggil callback sukses ke komponen induk
      if (onUploadSuccess) {
        onUploadSuccess(uploadResult);
      }
    } catch (error) {
      console.error("[ImageUploader] Gagal memproses foto:", error);
      setErrorMessage(
        error?.message || "Gagal mengunggah foto. Pastikan koneksi stabil dan coba kembali."
      );
      // Kembalikan ke preview awal jika gagal
      setPreviewUrl(currentImageUrl);
    } finally {
      setIsUploading(false);
      // Reset input value agar dapat memilih file yang sama jika ingin mencoba ulang
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  // Langkah 2: Handler menghapus foto
  async function handleRemovePhoto() {
    try {
      if (currentStoragePath) {
        // Hapus dari Supabase Storage secara background
        deleteImageFromStorage(bucketName, currentStoragePath);
      }
      setPreviewUrl("");
      setErrorMessage("");
      if (onRemove) {
        onRemove();
      }
    } catch (error) {
      console.error("[ImageUploader] Gagal menghapus foto:", error);
    }
  }

  return (
    <div className="space-y-2">
      {/* Input File Tersembunyi */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleFileSelected}
        className="hidden"
        id="image-file-input"
        disabled={isUploading}
      />

      {/* Tampilan Area Upload / Preview Foto */}
      {previewUrl ? (
        <div className="relative rounded-xl border border-[#EFE6E9] bg-[#FAF6F7] p-2 flex items-center gap-3.5 overflow-hidden">
          {/* Thumbnail Foto */}
          <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white border border-[#EFE6E9] shrink-0 flex items-center justify-center">
            <img
              src={previewUrl}
              alt="Pratinjau foto produk"
              className="w-full h-full object-cover"
            />
            {isUploading && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-[#B84A5E] animate-spin" />
              </div>
            )}
          </div>

          {/* Keterangan & Aksi */}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[#2E2427] truncate">
              {isUploading ? "Mengompresi ke WebP..." : "Foto siap digunakan"}
            </p>
            <p className="text-[11px] text-[#8C8084] mt-0.5">
              Otomatis dikonversi ke format WebP hemat kuota.
            </p>

            <div className="flex items-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E0D4D8] text-[11px] font-medium text-[#2E2427] hover:bg-[#FAF6F7] hover:border-[#D6C5CB] transition-colors duration-150 disabled:opacity-50"
              >
                <RefreshCw className="w-3 h-3 text-[#8C8084]" />
                <span>Ganti</span>
              </button>

              <button
                type="button"
                onClick={handleRemovePhoto}
                disabled={isUploading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF6F7] border border-[#F3D9DE] text-[11px] font-medium text-[#B84A5E] hover:bg-[#FDF4F5] transition-colors duration-150 disabled:opacity-50"
              >
                <Trash2 className="w-3 h-3" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Dropzone Pemilihan Foto Kosong */
        <div
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          role="button"
          tabIndex={0}
          className={`w-full p-6 rounded-xl border-2 border-dashed border-[#E0D4D8] hover:border-[#B84A5E] bg-[#FAF6F7] hover:bg-[#FBF0F2]/50 text-center cursor-pointer transition-colors duration-150 flex flex-col items-center justify-center gap-2.5 ${
            isUploading ? "pointer-events-none opacity-60" : ""
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-white border border-[#EFE6E9] flex items-center justify-center text-[#B84A5E]">
            {isUploading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <UploadCloud className="w-5 h-5 text-[#B84A5E]" />
            )}
          </div>

          <div>
            <p className="text-xs font-semibold text-[#2E2427]">
              {isUploading ? "Mengunggah foto..." : "Pilih foto dari galeri atau kamera"}
            </p>
            <p className="text-[11px] text-[#8C8084] mt-0.5">
              Mendukung JPG, PNG, atau WEBP. Dioptimalkan otomatis.
            </p>
          </div>
        </div>
      )}

      {/* Pesan Error Upload */}
      {errorMessage && (
        <p className="text-[11px] text-[#8F2939] bg-[#FDF4F5] border border-[#F5D5D8] p-2 rounded-lg">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
