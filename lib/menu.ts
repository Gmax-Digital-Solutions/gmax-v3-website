"use client";

/** Mobile menu open state, shared by the menu buttons (header + quick nav) and the panel. */
let open = false;
let opener: HTMLElement | null = null;
const listeners = new Set<() => void>();

export const isMenuOpen = () => open;
export const menuOpener = () => opener;

export function setMenuOpen(next: boolean, from?: HTMLElement | null) {
  if (next === open) return;
  open = next;
  if (next) opener = from ?? null;
  listeners.forEach((l) => l());
}

export function subscribeMenu(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
