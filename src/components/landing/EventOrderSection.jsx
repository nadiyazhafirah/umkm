import { useState, useId } from "react";
import { CalendarHeart, Palette, Wallet, AlertCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  generateBulkOrderWhatsappUrl,
  openWhatsappUrl,
  WHATSAPP_UNAVAILABLE_MESSAGE,
} from "../../lib/utils/whatsapp";

const EVENT_TYPE_OPTIONS = ["Pernikahan", "Aqiqah / Khitanan", "Wisuda", "Acara kantor / komunitas", "Lainnya"];

// Langkah 1: Menghitung sisa hari menuju tanggal acara (null bila tanggal belum diisi/tidak valid)
function getDaysUntilEvent(eventDate) {
  if (!eventDate) return null;
  const target = new Date(`${eventDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

// Langkah 2: Format tanggal ke bahasa Indonesia untuk pesan WhatsApp
function formatEventDate(eventDate) {
  if (!eventDate) return "";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${eventDate}T00:00:00`)
  );
}

/**
 * Seksi Souvenir Acara & Pesanan Jumlah Banyak (EventOrderSection)
 * Formulir singkat untuk panitia acara: jumlah, tanggal acara, dan anggaran,
 * lalu diteruskan ke WhatsApp admin sebagai pertanyaan Pre-Order (DP minimal 20%).
 */
export default function EventOrderSection({ whatsappNumber = "", isSettingsLoading = false, poDurationRange = null }) {
  const formId = useId();
  const [customerName, setCustomerName] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPE_OPTIONS[0]);
  const [eventDate, setEventDate] = useState("");
  const [orderQuantity, setOrderQuantity] = useState("");
  const [budgetPerPiece, setBudgetPerPiece] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const daysUntilEvent = getDaysUntilEvent(eventDate);
  const isDateInPast = daysUntilEvent !== null && daysUntilEvent < 0;
  // Batas "mepet" mengikuti durasi PO terlama dari subkategori aktif (cadangan 21 hari bila data belum ada)
  const tightScheduleDays = Number(poDurationRange?.maxDays) > 0 ? Number(poDurationRange.maxDays) : 21;
  const isTightSchedule = daysUntilEvent !== null && daysUntilEvent >= 0 && daysUntilEvent < tightScheduleDays;

  // Langkah 3: Validasi lalu kirim ringkasan ke WhatsApp
  function handleSubmit(event) {
    event.preventDefault();
    const quantity = Number(orderQuantity);

    if (!customerName.trim()) {
      setErrorMessage("Mohon isi nama pemesan.");
      return;
    }
    if (!Number.isFinite(quantity) || quantity < 1) {
      setErrorMessage("Mohon isi perkiraan jumlah souvenir (minimal 1 pcs).");
      return;
    }
    if (isDateInPast) {
      setErrorMessage("Tanggal acara sudah lewat. Mohon periksa kembali tanggalnya.");
      return;
    }

    const url = generateBulkOrderWhatsappUrl(whatsappNumber, {
      customerName: customerName.trim(),
      eventType,
      eventDate: formatEventDate(eventDate),
      orderQuantity: quantity,
      budgetPerPiece: budgetPerPiece.trim(),
      notes: notes.trim(),
    });

    if (!openWhatsappUrl(url, "EventOrderSection.handleSubmit")) {
      setErrorMessage(WHATSAPP_UNAVAILABLE_MESSAGE);
      return;
    }
    setErrorMessage("");
  }

  const inputClass =
    "w-full min-h-12 px-3.5 rounded-xl border border-[#E3D5DA] bg-white text-sm md:text-[15px] text-[#2E2427] placeholder:text-[#6E6266] focus:border-[#B84A5E] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A5E]";
  const labelClass = "block text-sm font-semibold text-[#2E2427] mb-1.5";

  return (
    <section id="souvenir-acara" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 bg-[#F3E8F5]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-start">
        {/* Kolom kiri: penjelasan jujur untuk panitia */}
        <div className="lg:col-span-5">
          <h2 className="font-serif-heading text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#2E2427] leading-snug text-balance">
            Souvenir Acara &amp; Pesanan Banyak
          </h2>
          <p className="mt-2 text-sm md:text-[15px] lg:text-base text-[#4F3F4F] leading-relaxed">
            Untuk pernikahan, aqiqah, wisuda, atau acara komunitas. Isi jumlah dan tanggal acara, admin akan
            memastikan apakah pesanan bisa selesai tepat waktu beserta perkiraan harganya.
          </p>

          <ul className="mt-6 space-y-4">
            <li className="flex gap-3">
              <CalendarHeart className="w-5 h-5 mt-0.5 shrink-0 text-[#6A3F6A]" aria-hidden="true" />
              <p className="text-sm md:text-[15px] text-[#4F3F4F] leading-relaxed">
                <strong className="font-semibold text-[#2E2427]">Tanggal acara menentukan antrean.</strong> Semakin
                awal Anda bertanya, semakin longgar waktu pengerjaannya.
              </p>
            </li>
            <li className="flex gap-3">
              <Wallet className="w-5 h-5 mt-0.5 shrink-0 text-[#6A3F6A]" aria-hidden="true" />
              <p className="text-sm md:text-[15px] text-[#4F3F4F] leading-relaxed">
                <strong className="font-semibold text-[#2E2427]">Dihitung sebagai Pre-Order.</strong> DP minimal 20%,
                sisa 80% dibayar setelah semua souvenir selesai.
              </p>
            </li>
            <li className="flex gap-3">
              <Palette className="w-5 h-5 mt-0.5 shrink-0 text-[#6A3F6A]" aria-hidden="true" />
              <p className="text-sm md:text-[15px] text-[#4F3F4F] leading-relaxed">
                <strong className="font-semibold text-[#2E2427]">Warna dan inisial bisa mengikuti tema acara.</strong>{" "}
                Gratis ongkir di Kota Padang, luar Padang via ekspedisi.
              </p>
            </li>
          </ul>
        </div>

        {/* Kolom kanan: formulir pertanyaan pesanan acara */}
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={errorMessage ? `${formId}-error` : undefined}
          className="lg:col-span-7 bg-white rounded-3xl p-5 md:p-7 shadow-[0_18px_40px_-28px_rgba(46,36,39,0.4)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label htmlFor={`${formId}-name`} className={labelClass}>
                Nama pemesan
              </label>
              <input
                id={`${formId}-name`}
                type="text"
                autoComplete="name"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                className={inputClass}
                placeholder="Contoh: Rina (panitia)"
              />
            </div>

            <div>
              <label htmlFor={`${formId}-type`} className={labelClass}>
                Jenis acara
              </label>
              <select
                id={`${formId}-type`}
                value={eventType}
                onChange={(event) => setEventType(event.target.value)}
                className={inputClass}
              >
                {EVENT_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${formId}-date`} className={labelClass}>
                Tanggal acara
              </label>
              <input
                id={`${formId}-date`}
                type="date"
                value={eventDate}
                onChange={(event) => setEventDate(event.target.value)}
                className={inputClass}
                aria-describedby={`${formId}-date-hint`}
              />
              <p id={`${formId}-date-hint`} className="mt-1.5 text-xs md:text-sm text-[#5E5256]" aria-live="polite">
                {daysUntilEvent === null
                  ? "Opsional, tapi membantu admin mengecek antrean."
                  : isDateInPast
                    ? "Tanggal ini sudah lewat."
                    : isTightSchedule
                      ? `${daysUntilEvent} hari lagi. Waktunya cukup mepet, admin akan cek antrean dulu.`
                      : `${daysUntilEvent} hari lagi.`}
              </p>
            </div>

            <div>
              <label htmlFor={`${formId}-qty`} className={labelClass}>
                Perkiraan jumlah (pcs)
              </label>
              <input
                id={`${formId}-qty`}
                type="number"
                inputMode="numeric"
                min="1"
                value={orderQuantity}
                onChange={(event) => setOrderQuantity(event.target.value)}
                className={`${inputClass} tabular-nums`}
                placeholder="Contoh: 100"
              />
            </div>

            <div>
              <label htmlFor={`${formId}-budget`} className={labelClass}>
                Anggaran per pcs <span className="font-normal text-[#5E5256]">(opsional)</span>
              </label>
              <input
                id={`${formId}-budget`}
                type="text"
                inputMode="numeric"
                value={budgetPerPiece}
                onChange={(event) => setBudgetPerPiece(event.target.value)}
                className={inputClass}
                placeholder="Contoh: Rp10.000"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor={`${formId}-notes`} className={labelClass}>
                Model atau warna yang diinginkan <span className="font-normal text-[#5E5256]">(opsional)</span>
              </label>
              <textarea
                id={`${formId}-notes`}
                rows={3}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className={`${inputClass} py-3 min-h-24 resize-y`}
                placeholder="Contoh: gantungan kunci rajut warna sage, inisial pengantin"
              />
            </div>
          </div>

          {errorMessage && (
            <p
              id={`${formId}-error`}
              role="alert"
              className="mt-4 flex items-start gap-2 text-sm text-[#9A3849] bg-[#FBF0F2] rounded-xl px-3.5 py-3"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={isSettingsLoading}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-xl text-sm lg:text-base font-semibold text-white bg-[#B84A5E] hover:bg-[#9A3849] disabled:bg-[#EFE6E9] disabled:text-[#5E5256] disabled:cursor-wait active:scale-[0.98] transition-[background-color,transform] duration-200 cursor-pointer"
          >
            <FaWhatsapp className="w-5 h-5" />
            <span>{isSettingsLoading ? "Menyiapkan kontak..." : "Tanyakan ke Admin via WhatsApp"}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
