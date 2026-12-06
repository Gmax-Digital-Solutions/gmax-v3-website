"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { getLenis } from "@/lib/lenis";
import { routes } from "@/lib/links";
import { isMenuOpen, menuOpener, setMenuOpen, subscribeMenu } from "@/lib/menu";
import { Arrow } from "./Arrow";

const LINKS = [
  { href: routes.work, label: "Work" },
  { href: routes.caseStudies, label: "Case studies" },
  { href: routes.services, label: "Services" },
  { href: routes.process, label: "Process" },
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact" },
];

const isCurrent = (pathname: string, href: string) =>
  !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

/**
 * Full-screen mobile menu (below 900px), design/*.dc.html "MOBILE MENU" + menuMount().
 * Accessible dialog: Escape closes, focus moves to the first link and is trapped, focus returns to the
 * button that opened it, page scroll is locked, choosing a link closes it.
 */
export function MobileMenu() {
  const open = useSyncExternalStore(subscribeMenu, isMenuOpen, () => false);
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Lock scroll, move focus in, return it on close.
  useEffect(() => {
    const html = document.documentElement;
    if (!open) return;
    html.classList.add("gx-lock");
    getLenis()?.stop();
    const t = window.setTimeout(() => {
      panel.current?.querySelector<HTMLElement>(".gx-menu-links a")?.focus({ preventScroll: true });
    }, 350);
    return () => {
      window.clearTimeout(t);
      html.classList.remove("gx-lock");
      getLenis()?.start();
      menuOpener()?.focus({ preventScroll: true });
    };
  }, [open]);

  // Escape + focus trap.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      const active = document.activeElement;
      if (!panel.current.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  // Close if the viewport grows past the mobile breakpoint while open.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const onChange = () => !mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <div
      ref={panel}
      id="gx-menu"
      className={`gx-menu${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
    >
      <div className="gx-menu-top">
        <Link href={routes.home} onClick={close} className="flex items-center gap-1.5 text-canvas hover:text-canvas" aria-label="GMAX home">
          <span className="font-display text-[26px] leading-none font-bold tracking-[-.03em]">GMAX</span>
          <span className="h-2 w-2 rounded-full bg-teal" />
        </Link>
        <button type="button" className="gx-menu-close" aria-label="Close menu" onClick={close} />
      </div>
      <ul className="gx-menu-links">
        {LINKS.map((l, i) => (
          <li key={l.label}>
            <Link
              href={l.href}
              onClick={close}
              style={{ ["--i" as string]: i }}
              aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
            >
              <b>{String(i + 1).padStart(2, "0")}</b>
              <span>{l.label}</span>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
      <div className="gx-menu-foot">
        <Link className="gx-mbtn bg-teal text-ink hover:text-ink" href={routes.preview} onClick={close}>
          Get my free site preview <Arrow />
        </Link>
        <Link className="gx-mbtn border border-indigo-800 text-canvas hover:text-canvas" href={routes.contact} onClick={close}>
          Book a call
        </Link>
        <span className="mono pt-2 text-center text-indigo-300">[hello@yourdomain.com]</span>
      </div>
    </div>
  );
}
