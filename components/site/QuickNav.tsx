"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isLinkShown, routes } from "@/lib/links";
import { Logo } from "@/components/site/Logo";
import { Arrow } from "./Arrow";
import { MenuButton } from "./MenuButton";

const LINKS = [
  { href: routes.work, label: "Work" },
  { href: routes.caseStudies, label: "Case studies" },
  { href: routes.services, label: "Services" },
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact" },
].filter(isLinkShown);

/**
 * Mini nav: shows after the first screen when scrolling up (or at the very end), with a reading-progress line.
 * Never shows while the page's main nav is in view. While hidden it is inert, so a link clicked here can't keep
 * focus (and the bar) on screen over the next page's main nav.
 */
export function QuickNav() {
  const nav = useRef<HTMLElement>(null);
  const prog = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let last: number | null = null;
    let queued = false;
    const show = (on: boolean) => {
      const mn = nav.current;
      if (!mn) return;
      mn.classList.toggle("on", on);
      mn.inert = !on;
      mn.setAttribute("aria-hidden", String(!on));
    };
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      if (prog.current) prog.current.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
      const mn = nav.current;
      if (mn) {
        const dy = last == null ? 0 : y - last;
        const main = document.querySelector(".gx-nav");
        const mainInView = !!main && main.getBoundingClientRect().bottom > 0;
        if (mainInView || y < vh * 0.85) show(false);
        else if (dy < -4 || y > max - 40) show(true);
        else if (dy > 4 && !mn.querySelector(":focus-visible")) show(false); // keep it for keyboard users inside it
      }
      last = y;
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <nav ref={nav} className="gx-mn" aria-label="Quick navigation" aria-hidden="true" inert>
      <Link href={routes.home} className="flex items-center" aria-label="GMAX home">
        <Logo variant="icon" className="gx-logo" />
      </Link>
      <div className="gx-mn-links">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </div>
      <Link className="gx-mn-cta" href={routes.preview}>
        Free site preview <Arrow />
      </Link>
      <MenuButton variant="quick" />
      <span ref={prog} className="gx-mn-prog" aria-hidden="true" />
    </nav>
  );
}
