/** Logo direction C, "Inspection frame": viewfinder corners around a lens. Chosen in Stage 3. */
export function BrandMark({ size = 40, dark }: { size?: number; dark?: boolean }) {
  const frame = dark ? "#F4F6F9" : "#0B1B33";
  const lens = dark ? "#5FD4F0" : "#2152D9";
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <path d="M8 18V8h10M38 8h10v10M48 38v10H38M18 48H8V38" fill="none" stroke={frame} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="28" r="9" fill="none" stroke={lens} strokeWidth="4" />
      <circle cx="28" cy="28" r="3" fill="#5FD4F0" />
    </svg>
  );
}
