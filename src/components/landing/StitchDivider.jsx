import { useId } from "react";

/**
 * Pembatas Seksi Bermotif Baris Rajutan (StitchDivider)
 * Menggambar deretan tusukan "V" seperti permukaan rajutan stockinette.
 * Elemen dekoratif murni: disembunyikan dari pembaca layar (aria-hidden).
 */
export default function StitchDivider({ className = "" }) {
  // Langkah 1: ID unik per instance agar pola SVG tidak bentrok bila dipakai lebih dari sekali
  const patternId = `stitch-row-${useId().replace(/:/g, "")}`;

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden text-[#E89BA7] ${className}`}>
      <svg className="block w-full h-4" preserveAspectRatio="none">
        <defs>
          {/* Langkah 2: Satu tusukan rajut = dua kaki "V" berdampingan */}
          <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M1 3 L5 13 L8 6 M8 6 L11 13 L15 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.55"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
