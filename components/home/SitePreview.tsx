"use client";

import { gsap } from "gsap";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { Arrow } from "@/components/site/Arrow";
import { Roll } from "@/components/site/Roll";
import { routes } from "@/lib/links";

const SOURCE = "Free site preview";
const MAX_NAME = 32;
const CHIP_DELAY = 800;

const STEPS = [
  { t: "Tell us about your business", b: "A short call or the form. What you sell and who you sell to." },
  { t: "We design a preview of your homepage", b: "Your name, your offer, built to bring in leads." },
  { t: "You decide if we build it", b: "Like it? We build the rest. If not, you owe nothing." },
];

/** The hero headline, sized down (--fit) until the name takes at most two lines, without breaking words if it can. */
function FittedName({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fits = () => el.scrollWidth <= el.clientWidth + 1 && el.offsetHeight <= parseFloat(getComputedStyle(el).lineHeight) * 2 + 2;
    const fit = () => {
      for (const wrap of ["normal", "anywhere"]) {
        el.style.overflowWrap = wrap;
        for (let s = 100; s >= 40; s -= 4) {
          el.style.setProperty("--fit", String(s / 100));
          if (fits()) return;
        }
      }
    };
    fit();
    let width = box.clientWidth;
    const ro = new ResizeObserver(() => {
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      fit();
    });
    ro.observe(box);
    let live = true;
    document.fonts?.ready.then(() => live && fit());
    return () => {
      live = false;
      ro.disconnect();
    };
  }, [name]);

  return (
    <div ref={ref} className="pv-name">
      {name}
      <i className="pv-caret" />
    </div>
  );
}

/** Free site preview: the visitor types their business name and the sample homepage on the display updates live. */
export function SitePreview() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [raw, setRaw] = useState("");
  const [focused, setFocused] = useState(false);
  const [chipOn, setChipOn] = useState(false);
  /** The last non-empty name, so the chip keeps its text while it slides away. */
  const [chipName, setChipName] = useState("");

  const name = raw.trim().slice(0, MAX_NAME);
  const shown = name || "Your Business";
  const slug = name.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "") || "yourbusiness";

  const onType = (value: string) => {
    setRaw(value);
    const next = value.trim().slice(0, MAX_NAME);
    if (next) setChipName(next);
    else setChipOn(false);
  };

  useEffect(() => {
    if (!name) return;
    const t = setTimeout(() => setChipOn(true), CHIP_DELAY);
    return () => clearTimeout(t);
  }, [name]);

  // Entrance, once: the heading fades up, the display rises, then the command bar follows.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const tl = gsap
        .timeline({ paused: true, defaults: { duration: 0.9, ease: "power3.out" } })
        .from(q(".pv-head > *"), { opacity: 0, y: 24, stagger: 0.1, clearProps: "opacity,transform" })
        .from(q(".pv-display"), { opacity: 0, y: 24, duration: 1.1, clearProps: "opacity,transform" }, "-=.5")
        .from(q(".pv-cmd, .pv-trust, .pv-steps"), { opacity: 0, y: 16, stagger: 0.12, clearProps: "opacity,transform" }, "-=.5");
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          tl.play();
        },
        { rootMargin: "0px 0px -20% 0px" },
      );
      io.observe(el);
      return () => io.disconnect();
    });
    return () => mm.revert();
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(`${routes.contact}?source=${encodeURIComponent(SOURCE)}${name ? `&business=${encodeURIComponent(name)}` : ""}`);
  };

  return (
    <div ref={root} className="pv">
      <div className="pv-head">
        <span className="mono text-indigo-300">Free site preview</span>
        <h2 className="disp text-[clamp(44px,6vw,84px)] leading-[.98] font-semibold tracking-[-.04em] text-balance text-white">See your new website before you decide.</h2>
        <p className="m-0 max-w-[620px] text-[18px] leading-7 text-balance text-indigo-300">
          Type your business name and watch your preview take shape. We&apos;ll build the real one in 5 days.
        </p>
      </div>

      <div className="pv-display" aria-hidden="true" data-focus={focused || undefined}>
        <div className="pv-frame">
          <div className="pv-screen">
            <div className="pv-bar">
              <i />
              <i />
              <i />
              <span className="pv-url">{slug}.com</span>
            </div>
            <div className="pv-site">
              <div className="pv-nav">
                <span className="pv-logo">{shown}</span>
                <span className="pv-links">
                  <b />
                  <b />
                  <b />
                </span>
                <span className="pv-pill pv-pill-ink">Book now</span>
              </div>
              <div className="pv-hero">
                <div className="pv-copy">
                  <FittedName name={shown} />
                  <p>Built to bring you more calls, bookings and enquiries.</p>
                  <div className="pv-ctas">
                    <span className="pv-pill pv-pill-indigo">Book now</span>
                    <span className="pv-pill pv-pill-line">Learn more</span>
                  </div>
                </div>
                <div className="pv-art">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pv-chip" data-on={(chipOn && !!name) || undefined}>
          <i />
          <span>
            New enquiry for <b>{chipName}</b>
          </span>
        </div>
        <div className="pv-stand" />
      </div>

      <form className="pv-cmd" action={routes.contact} method="get" onSubmit={submit}>
        <input type="hidden" name="source" value={SOURCE} />
        <input
          type="text"
          name="business"
          autoComplete="organization"
          enterKeyHint="go"
          placeholder="Type your business name"
          aria-label="Your business name"
          maxLength={MAX_NAME}
          value={raw}
          onChange={(e) => onType(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <button type="submit" className="btn btn-teal">
          <Roll>Get my free preview</Roll>
          <Arrow />
        </button>
      </form>

      <p className="pv-trust mono">No obligation · Preview ready in 5 days · 5 founding spots in 2027</p>

      <ol className="pv-steps">
        {STEPS.map((s, k) => (
          <li key={s.t}>
            <span className="mono text-indigo-300">0{k + 1}</span>
            <h3>{s.t}</h3>
            <p>{s.b}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
