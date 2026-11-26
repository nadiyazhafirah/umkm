import { ChevronUp, ChevronDown } from "lucide-react";

/**
 * Tombol Naik/Turun 44px untuk mengatur urutan tampil (FAQ, kategori, subkategori)
 * tanpa perlu mengetik nomor urut. Pemanggil cukup menukar posisi dengan item tetangga.
 *
 * @param {Object} props
 * @param {string} props.itemLabel - Nama item untuk label pembaca layar
 * @param {boolean} props.isFirst
 * @param {boolean} props.isLast
 * @param {boolean} [props.disabled]
 * @param {() => void} props.onMoveUp
 * @param {() => void} props.onMoveDown
 */
export default function ReorderButtons({ itemLabel, isFirst, isLast, disabled = false, onMoveUp, onMoveDown }) {
  const buttonClass =
    "w-11 h-11 rounded-xl border border-[#E3D5DA] bg-white text-[#2E2427] hover:bg-[#FBF0F2] flex items-center justify-center disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer";

  return (
    <div className="flex items-center gap-1" role="group" aria-label={`Urutan ${itemLabel}`}>
      <button
        type="button"
        onClick={onMoveUp}
        disabled={disabled || isFirst}
        aria-label={`Naikkan ${itemLabel}`}
        className={buttonClass}
      >
        <ChevronUp className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onMoveDown}
        disabled={disabled || isLast}
        aria-label={`Turunkan ${itemLabel}`}
        className={buttonClass}
      >
        <ChevronDown className="w-4 h-4" />
      </button>
    </div>
  );
}
