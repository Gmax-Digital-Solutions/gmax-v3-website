"use client";

import { openCookieSettings } from "@/lib/consent";

/** Text button that reopens the cookie banner's settings panel. */
export function CookieSettingsButton({ className = "", children = "Cookie settings" }: { className?: string; children?: string }) {
  return (
    <button type="button" className={className} onClick={openCookieSettings}>
      {children}
    </button>
  );
}
