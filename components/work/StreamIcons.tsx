import { ICON } from "@/lib/logo-paths";

/** ▶ for "Visit the live site". */
export function PlayIcon() {
  return (
    <svg className="ws-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M7 4.5v15l13-7.5z" />
    </svg>
  );
}

/** ⓘ for "More info". */
export function InfoIcon() {
  return (
    <svg className="ws-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.5" />
    </svg>
  );
}

/**
 * Teal G mark for the billboard label: the production icon's sliced G (lib/logo-paths, never live text) in Ink on a
 * Teal disc. The disc is centred on the G (x 29.9–272.7, y 49.8–335.9 in the icon's 385.64 box).
 */
export function GMark() {
  return (
    <svg className="ws-g" viewBox="-139 -97 580 580" aria-hidden="true" focusable="false">
      <circle cx="151" cy="193" r="290" fill="#2ED8C3" />
      <path d={ICON.g} fill="#090A13" />
    </svg>
  );
}
