"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { routes } from "@/lib/links";
import { isMuted, setMuted, subscribeSound, tick } from "@/lib/sound";

const SITE = [
  { href: routes.work, label: "Work" },
  { href: routes.caseStudies, label: "Case studies" },
  { href: routes.services, label: "Services" },
  { href: routes.process, label: "Process" },
  { href: routes.about, label: "About" },
];
const CONNECT = [
  { href: routes.contact, label: "Contact" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
  { href: "https://www.instagram.com", label: "Instagram" },
];

function FootLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  const Tag = external ? "a" : Link;
  return (
    <Tag
      className="navlink roll"
      href={href}
      onMouseEnter={tick}
      onFocus={tick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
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

  const wm = "disp gx-wm-txt";
  return (
    <footer
      id={id}
      className={`flex flex-col px-gutter pb-10 ${compact ? "gap-16 border-t border-indigo-800 pt-16" : "gap-24 pt-section"} ${rule ? "border-t border-indigo-800" : ""}`}
    >
      <div className={`flex flex-wrap justify-between gap-12 ${compact ? "" : "items-end"}`}>
        {compact ? (
          <Link href={routes.home} className="flex items-center gap-1.5 self-start text-canvas">
            <span className="disp text-[26px] tracking-[-.03em]">GMAX</span>
            <span className="h-2 w-2 rounded-full bg-teal" />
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
      <div className={`relative ${lit ? "gx-beam-on" : ""}`} aria-hidden="true">
        <div className={wm} style={{ color: "#20212B" }}>
          GMAX
        </div>
        <div
          className={`${wm} gx-lit absolute inset-0`}
          style={{
            background: "linear-gradient(180deg,#F8F9FF 0%,rgba(248,249,255,.06) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          GMAX
        </div>
        <div
          className={`${wm} gx-glint absolute inset-0`}
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 35%,#FFFFFF 0%,rgba(176,190,255,.85) 30%,rgba(46,216,195,.35) 55%,transparent 75%)",
            backgroundSize: "220px 32%",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "-20% 6%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          GMAX
        </div>
      </div>
      <div ref={end} className="flex flex-wrap justify-between gap-4 text-indigo-300">
        <span className="mono">© 2026 Gmax Digital Solutions</span>
        <span className="inline-flex flex-wrap items-center gap-5">
          <span className="mono">Privacy · Terms · Accessibility</span>
          <SoundSwitch />
        </span>
      </div>
    </footer>
  );
}
