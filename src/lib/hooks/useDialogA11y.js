import { useEffect, useRef } from "react";

// Tumpukan dialog yang sedang terbuka. Hanya dialog teratas yang merespons Escape & Tab,
// sehingga dialog di atas dialog lain (misal pemilih foto di atas form) tidak ikut menutup induknya.
const openDialogStack = [];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Hook aksesibilitas untuk dialog modal & drawer (useDialogA11y)
 *
 * Langkah yang dijalankan saat dialog terbuka:
 * 1. Menyimpan elemen yang sedang fokus agar bisa dikembalikan saat dialog ditutup.
 * 2. Memindahkan fokus ke elemen pertama yang bisa difokus di dalam dialog.
 * 3. Menutup dialog saat tombol Escape ditekan.
 * 4. Menjaga fokus Tab tetap berputar di dalam dialog (focus trap).
 * 5. Mengunci scroll halaman di belakang dialog.
 *
 * @param {boolean} isOpen - Status dialog terbuka
 * @param {() => void} onClose - Fungsi penutup dialog
 * @returns {import("react").RefObject<HTMLElement>} ref yang dipasang ke kontainer dialog
 */
export function useDialogA11y(isOpen, onClose) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  // Langkah 0: Simpan fungsi penutup terbaru tanpa memicu ulang efek
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    // Langkah 1: Ingat elemen pemicu dialog & daftarkan dialog ini ke tumpukan
    const stackToken = {};
    openDialogStack.push(stackToken);
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Langkah 2: Fokuskan elemen pertama setelah dialog dirender
    const focusTimer = window.setTimeout(() => {
      const container = dialogRef.current;
      if (!container) return;
      const firstFocusable = container.querySelector(FOCUSABLE_SELECTOR);
      (firstFocusable || container).focus({ preventScroll: true });
    }, 30);

    // Langkah 3 & 4: Escape untuk menutup, Tab berputar di dalam dialog
    function handleKeyDown(event) {
      // Hanya dialog paling atas yang menangani keyboard
      if (openDialogStack[openDialogStack.length - 1] !== stackToken) return;
      if (event.key === "Escape") {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusables = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (element) => element.offsetParent !== null || element === document.activeElement
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    // Langkah 5: Bersihkan semuanya saat dialog ditutup dan kembalikan fokus ke pemicu
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      const stackIndex = openDialogStack.indexOf(stackToken);
      if (stackIndex !== -1) openDialogStack.splice(stackIndex, 1);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return dialogRef;
}
