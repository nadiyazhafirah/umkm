// Langkah 1: Fungsi kompresi dan konversi otomatis file gambar ke format WebP di sisi peramban (browser)
export async function compressImageToWebp(file, options = {}) {
  const { maxWidth = 1200, maxHeight = 1200, quality = 0.85 } = options;

  return new Promise((resolve, reject) => {
    try {
      // Langkah 1.1: Validasi bahwa file yang dipilih benar-benar file gambar
      if (!file || !file.type || !file.type.startsWith("image/")) {
        throw new Error("File yang dipilih bukan merupakan format gambar yang valid.");
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        const image = new Image();
        image.src = event.target?.result;

        image.onload = () => {
          // Langkah 1.2: Hitung rasio dimensi gambar agar tidak melebihi batas resolusi maksimal
          let width = image.width;
          let height = image.height;

          if (width > maxWidth || height > maxHeight) {
            if (width > height) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          // Langkah 1.3: Render gambar ke elemen HTML5 Canvas untuk pemrosesan WebP
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext("2d");
          if (!context) {
            throw new Error("Gagal menginisialisasi canvas context pada peramban.");
          }

          context.drawImage(image, 0, 0, width, height);

          // Langkah 1.4: Ekspor canvas ke blob WebP dengan tingkat kualitas kompresi yang ditentukan
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error("Gagal mengompresi gambar ke format WebP."));
                return;
              }

              // Langkah 1.5: Buat File baru dengan format ekstensi .webp
              const originalBaseName =
                file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
              const convertedFile = new File([blob], `${originalBaseName}.webp`, {
                type: "image/webp",
                lastModified: Date.now(),
              });

              resolve({
                file: convertedFile,
                previewUrl: URL.createObjectURL(blob),
                originalSizeKb: Math.round(file.size / 1024),
                compressedSizeKb: Math.round(convertedFile.size / 1024),
              });
            },
            "image/webp",
            quality
          );
        };

        image.onerror = (imageError) => {
          console.error("[compressImageToWebp] Gagal memuat elemen gambar:", imageError);
          reject(new Error("Gagal memuat elemen gambar untuk proses kompresi."));
        };
      };

      reader.onerror = (readError) => {
        console.error("[compressImageToWebp] Gagal membaca data file:", readError);
        reject(new Error("Gagal membaca file gambar dari perangkat Anda."));
      };
    } catch (error) {
      console.error("[compressImageToWebp] Terjadi kendala saat kompresi:", {
        errorMessage: error?.message,
        fileName: file?.name,
      });
      reject(error);
    }
  });
}
