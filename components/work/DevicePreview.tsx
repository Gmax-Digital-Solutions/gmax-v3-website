"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const DEVICES = {
  Desktop: { w: "100%", h: "720px" },
  Tablet: { w: "800px", h: "820px" },
  Mobile: { w: "400px", h: "760px" },
} as const;
type Device = keyof typeof DEVICES;

/** How long the live site gets to load before we give up and keep the poster. */
const LOAD_TIMEOUT = 8000;

/**
 * Live preview: a browser frame that resizes to Desktop / Tablet / Mobile.
 * With a liveUrl the real demo site runs inside it (poster shown until it loads); without one, a placeholder.
 */
export function DevicePreview({
  host,
  openHref,
  liveUrl,
  poster,
  title,
}: {
  host: string;
  openHref: string;
  liveUrl?: string;
  poster?: string;
  title?: string;
}) {
  const [device, setDevice] = useState<Device>("Desktop");
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const size = DEVICES[device];
  const ease = "600ms cubic-bezier(.22,1,.36,1)";
  const external = Boolean(liveUrl);
  const view = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  // The iframe is lazy: start counting only once it is near the screen (when the browser starts loading it).
  useEffect(() => {
    const el = view.current;
    if (!liveUrl || !el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [liveUrl]);

  // If the site hasn't loaded 8s after that (database asleep, blocked frame, slow network), keep the poster.
  useEffect(() => {
    if (!near || state !== "loading") return;
    const t = setTimeout(() => setState("failed"), LOAD_TIMEOUT);
    return () => clearTimeout(t);
  }, [near, state]);

  return (
    <>
      <div className="flex w-full flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="mono text-teal">Live preview</span>
          <span className="text-indigo-300">Scroll and click around the real website.</span>
        </div>
        <div role="group" aria-label="Preview size" className="flex gap-1 rounded-full border border-indigo-800 p-1">
          {(Object.keys(DEVICES) as Device[]).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={d === device}
              onClick={() => setDevice(d)}
              className={`mono min-h-11 cursor-pointer rounded-full border-0 px-[18px] ${d === device ? "bg-canvas text-ink" : "bg-transparent text-indigo-300"}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
      <div
        className="w-full overflow-hidden rounded-[20px] border border-indigo-800 bg-deep"
        style={{ maxWidth: size.w, transition: `max-width ${ease}` }}
      >
        <div className="flex items-center gap-3 border-b border-indigo-800 bg-panel px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-body" />
            <span className="h-2.5 w-2.5 rounded-full bg-body" />
            <span className="h-2.5 w-2.5 rounded-full bg-body" />
          </span>
          <span className="mono min-w-0 flex-1 truncate text-center text-indigo-300">{host}</span>
          <a href={openHref} className="mono whitespace-nowrap text-teal" {...(external ? { target: "_blank", rel: "noopener" } : {})}>
            Open ↗
          </a>
        </div>
        {liveUrl ? (
          <div ref={view} className="relative bg-deep" style={{ height: size.h, transition: `height ${ease}` }}>
            {state !== "failed" && (
              <iframe
                src={liveUrl}
                title={title ?? "Live demo website"}
                loading="lazy"
                onLoad={() => setState("loaded")}
                className="absolute inset-0 block h-full w-full border-0 bg-white"
              />
            )}
            {poster && state !== "loaded" && (
              <div className="absolute inset-0" aria-hidden="true">
                <Image src={poster} alt="" fill sizes="(max-width: 1440px) 100vw, 1280px" className="object-cover object-top" />
              </div>
            )}
            {state === "failed" && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener"
                className="mono absolute bottom-5 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center rounded-full bg-teal px-5 text-ink"
              >
                Open the live site ↗
              </a>
            )}
          </div>
        ) : (
          <div className="ph rounded-none border-0 bg-deep text-indigo-300" style={{ height: size.h, transition: `height ${ease}` }}>
            <span className="mono">Live website embed · {device}</span>
            <span className="max-w-[420px] text-[14px] leading-[22px] opacity-80">
              The real demo site loads here so visitors can browse it before they buy.
            </span>
          </div>
        )}
      </div>
    </>
  );
}
