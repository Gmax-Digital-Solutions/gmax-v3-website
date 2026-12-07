"use client";

import { useState } from "react";

const DEVICES = {
  Desktop: { w: "100%", h: "720px" },
  Tablet: { w: "800px", h: "820px" },
  Mobile: { w: "400px", h: "760px" },
} as const;
type Device = keyof typeof DEVICES;

/** Live preview: a browser frame that resizes to Desktop / Tablet / Mobile. The real demo site will be embedded inside. */
export function DevicePreview({ host, openHref }: { host: string; openHref: string }) {
  const [device, setDevice] = useState<Device>("Desktop");
  const size = DEVICES[device];
  const ease = "600ms cubic-bezier(.22,1,.36,1)";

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
      <div className="w-full overflow-hidden rounded-[20px] border border-indigo-800 bg-deep" style={{ maxWidth: size.w, transition: `max-width ${ease}` }}>
        <div className="flex items-center gap-3 border-b border-indigo-800 bg-panel px-4 py-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-body" />
            <span className="h-2.5 w-2.5 rounded-full bg-body" />
            <span className="h-2.5 w-2.5 rounded-full bg-body" />
          </span>
          <span className="mono min-w-0 flex-1 truncate text-center text-indigo-300">{host}</span>
          <a href={openHref} className="mono whitespace-nowrap text-teal">
            Open ↗
          </a>
        </div>
        <div className="ph rounded-none border-0 bg-deep text-indigo-300" style={{ height: size.h, transition: `height ${ease}` }}>
          <span className="mono">Live website embed · {device}</span>
          <span className="max-w-[420px] text-[14px] leading-[22px] opacity-80">The real demo site loads here so visitors can browse it before they buy.</span>
        </div>
      </div>
    </>
  );
}
