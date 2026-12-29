import Link from "next/link";
import type { CSSProperties } from "react";
import { isLinkShown, routes, type NavKey } from "@/lib/links";
import { Logo } from "@/components/site/Logo";
import { Btn } from "./Btn";
import { MenuButton } from "./MenuButton";

const LINKS: { key: NavKey | "process"; href: string; label: string }[] = [
  { key: "work", href: routes.work, label: "Work" },
  { key: "caseStudies", href: routes.caseStudies, label: "Case studies" },
  { key: "services", href: routes.services, label: "Services" },
  { key: "process", href: routes.process, label: "Process" },
  { key: "about", href: routes.about, label: "About" },
];

type Props = {
  current?: NavKey;
  /** Load stagger delay (design: 0ms on most pages, 200ms on Contact). */
  delay?: number;
  /** Extra inline style (Contact adds a backdrop blur over its immersive header). */
  style?: CSSProperties;
  /** "Book a call" style. Ghost where the hero has its own Teal button (Services). */
  cta?: "teal" | "ghost";
  /**
   * Home only: render the Christmas bauble on the wordmark. It shows (and the teal dot hides) only while the hero's
   * edition sets data-ornament (see content/hero/editions.ts and components/home/hero-window.css).
   */
  ornament?: boolean;
};

/** Main nav pill at the top of every page's hero. */
export function SiteNav({ current, delay = 0, style, cta = "teal", ornament = false }: Props) {
  return (
    <nav
      data-load=""
      aria-label="Main"
      className="gx-nav flex flex-wrap items-center justify-between gap-4 rounded-full border border-indigo-800 bg-[rgba(32,33,43,.6)] py-2.5 pr-2.5 pl-7"
      style={{ ["--d" as string]: `${delay}ms`, ...style }}
    >
      <Link href={routes.home} className="relative flex items-center text-canvas hover:text-canvas" aria-label="GMAX home">
        <Logo className="gx-logo" />
        {ornament && (
          <span className="gx-bauble" aria-hidden="true">
            <i />
            <b />
          </span>
        )}
      </Link>
      <div className="gx-nav-links flex flex-wrap gap-8">
        {LINKS.filter(isLinkShown).map((l) => (
          <Link key={l.key} className="navlink" href={l.href} aria-current={l.key === current ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </div>
      <Btn href={routes.contact} variant={cta} arrow className="gx-nav-cta">
        Book a call
      </Btn>
      <MenuButton variant="header" />
    </nav>
  );
}
