"use client";

import { useSyncExternalStore } from "react";
import { isMenuOpen, setMenuOpen, subscribeMenu } from "@/lib/menu";
import { tick } from "@/lib/sound";

/** Round menu button, shown below 900px. "header" = 48px (main nav), "quick" = 40px (quick nav). */
export function MenuButton({ variant }: { variant: "header" | "quick" }) {
  const open = useSyncExternalStore(subscribeMenu, isMenuOpen, () => false);
  return (
    <button
      type="button"
      className={variant === "header" ? "gx-burger" : "gx-mn-burger"}
      aria-expanded={open}
      aria-controls="gx-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      onClick={(e) => {
        setMenuOpen(true, e.currentTarget);
        tick();
      }}
    >
      <i />
      <i />
    </button>
  );
}
