"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { isLinkShown, routes } from "@/lib/links";
import { Logo } from "@/components/site/Logo";
import { socialLinks } from "@/lib/socials";
import { isMuted, setMuted, subscribeSound, tick } from "@/lib/sound";
import { openCookieSettings } from "@/lib/consent";

const SITE = [
  { href: routes.work, label: "Work" },
  { href: routes.caseStudies, label: "Case studies" },
  { href: routes.services, label: "Services" },
  { href: routes.process, label: "Process" },
  { href: routes.about, label: "About" },
].filter(isLinkShown);
const CONNECT = [{ href: routes.contact, label: "Contact" }, ...socialLinks()];

function FootLink({ href, label, placeholder = false }: { href: string; label: string; placeholder?: boolean }) {
  const external = href.startsWith("http");
  const Tag = external ? "a" : Link;
  return (
    <Tag
      className="navlink roll"
      href={href}
      onMouseEnter={tick}
      onFocus={tick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(placeholder ? { title: "URL not set yet (lib/socials.ts). Hidden in production." } : {})}
    >
      <span className="ra">{label}</span>
      <span className="rb" aria-hidden="true">
        {label}
      </span>
    </Tag>
  );
}

function SoundSwitch() {
  const muted = useSyncExternalStore(subscribeSound, isMuted, () => false);
  const on = !muted;
  return (
    <button
      type="button"
      className="gx-snd mono"
      aria-pressed={on}
      title="Turn link sounds on or off"
      onClick={() => {
        setMuted(on);
        if (!on) tick();
      }}
    >
      <b aria-hidden="true">
        <i />
        <i />
        <i />
      </b>
      <span>{on ? "Sound on" : "Sound off"}</span>
    </button>
  );
}

type Props = {
  /** Closing block above the link columns (headline + buttons). Differs per page. */
  closing?: ReactNode;
  id?: string;
  /** Compact footer (Work detail): hairline on top, the GMAX logo instead of a closing block, tighter spacing. */
  compact?: boolean;
  /** Hairline above the footer (Case studies). */
  rule?: boolean;
};

/** Footer on every page: closing CTA, link columns with roll + tick, GMAX wordmark lit by a glint at the very bottom. */
export function SiteFooter({ closing, id, compact = false, rule = false }: Props) {
  const end = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = end.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer
      id={id}
      className={`flex flex-col px-gutter pb-10 ${compact ? "gap-16 border-t border-indigo-800 pt-16" : "gap-24 pt-section"} ${rule ? "border-t border-indigo-800" : ""}`}
    >
      <div className={`flex flex-wrap justify-between gap-12 ${compact ? "" : "items-end"}`}>
        {compact ? (
          <Link href={routes.home} className="flex items-center self-start text-canvas" aria-label="GMAX home">
            <Logo className="gx-logo" />
          </Link>
        ) : (
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-8">{closing}</div>
        )}
        <div className="flex gap-20">
          <div className="flex flex-col gap-3">
            <span className="mono text-indigo-300">Site</span>
            {SITE.map((l) => (
              <FootLink key={l.label} {...l} />
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="mono text-indigo-300">Connect</span>
            {CONNECT.map((l) => (
              <FootLink key={l.label} {...l} />
            ))}
          </div>
        </div>
      </div>
      {/* Lit lockup: 3 layers clipped to the logo by the footer mask, tagline on top (public/brand/gmax-footer-*.svg). */}
      <div className={`gx-wm ${lit ? "gx-beam-on" : ""}`} aria-hidden="true">
        <div className="gx-wm-shape">
          <div style={{ background: "#20212B" }} />
          <div className="gx-lit" style={{ background: "linear-gradient(180deg,#F8F9FF 0%,rgba(248,249,255,.06) 100%)" }} />
          <div
            className="gx-glint"
            style={{
              background:
                "radial-gradient(ellipse 50% 40% at 50% 35%,#FFFFFF 0%,rgba(176,190,255,.85) 30%,rgba(46,216,195,.35) 55%,transparent 75%)",
              backgroundSize: "220px 40%",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "-20% 6%",
            }}
          />
        </div>
        <div className="gx-wm-tag" />
      </div>
      <div ref={end} className="flex flex-wrap justify-between gap-4 text-indigo-300">
        <span className="mono">© 2026 Gmax Digital Solutions</span>
        <span className="inline-flex flex-wrap items-center gap-5">
          <span className="mono inline-flex flex-wrap items-center gap-2">
            <Link href={routes.privacy} className="hover:text-canvas">
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={routes.terms} className="hover:text-canvas">
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={routes.cookies} className="hover:text-canvas">
              Cookies
            </Link>
            <span aria-hidden="true">·</span>
            <button type="button" className="mono cursor-pointer hover:text-canvas" onClick={openCookieSettings}>
              Cookie settings
            </button>
            <span aria-hidden="true">·</span>
            {/* Plain text until an Accessibility page exists; then make it a Link like the two above. */}
            <span>Accessibility</span>
          </span>
          <SoundSwitch />
        </span>
      </div>
    </footer>
  );
}
