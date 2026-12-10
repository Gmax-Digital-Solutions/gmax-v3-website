import { ICON, WORDMARK } from "@/lib/logo-paths";

const TEAL = "#2ED8C3";
const LEAK = "#B0BEFF";
/** The production icon is square with padding; the quick nav crops to the G + dot (same paths, tighter viewBox, as in design/). */
const ICON_CROP = "29.41 49.79 326.82 286.07";

type Props = {
  /** wordmark = GMAX + dot; icon = sliced G + dot (for spaces under 80px). */
  variant?: "wordmark" | "icon";
  /** Indigo 300 "light leak" on the cut edges. Dark backgrounds and large sizes only (curtain). */
  leak?: boolean;
  className?: string;
  /** Icon only: crop to the G + dot (default, as in the quick nav). false = the production file's full square viewBox. */
  crop?: boolean;
  /** Accessible name. Leave out when the surrounding link already names it (e.g. aria-label="GMAX home"). */
  label?: string;
};

/**
 * The GMAX logo, inlined from public/brand/ (see CLAUDE.md → Logo system).
 * Letters use currentColor so they follow the link colour; the dot is always Teal.
 */
export function Logo({ variant = "wordmark", leak = false, crop = true, className, label }: Props) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const, focusable: "false" as const };
  const [cx, cy, r] = variant === "icon" ? ICON.dot : WORDMARK.dot;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={variant === "icon" ? (crop ? ICON_CROP : ICON.viewBox) : WORDMARK.viewBox}
      className={className}
      {...a11y}
    >
      <path fill="currentColor" d={variant === "icon" ? ICON.g : WORDMARK.letters} />
      {leak && variant === "wordmark" && <path fill={LEAK} d={WORDMARK.leak} />}
      <circle fill={TEAL} cx={cx} cy={cy} r={r} />
    </svg>
  );
}
