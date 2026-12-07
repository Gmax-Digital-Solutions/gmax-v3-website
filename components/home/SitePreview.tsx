"use client";

import { useState } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";

const STEPS = [
  { t: "Tell us about your business", b: "A short call or the form. What you sell and who you sell to." },
  { t: "We design a preview of your homepage", b: "Your name, your offer, built to bring in leads." },
  { t: "You decide if we build it", b: "Like it? We build the rest. If not, you owe nothing." },
];

/** Free site preview: the visitor types their business name and the mockup updates live. */
export function SitePreview() {
  const [raw, setRaw] = useState("");
  const name = raw.trim().slice(0, 40);
  const shown = name || "Your Business";
  const slug = (name || "yourbusiness").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "") || "yourbusiness";

  return (
    <div className="pv-sec">
      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap gap-2.5" data-reveal="">
          <span className="mono text-teal">Free site preview</span>
          <span className="slot mono">[Founding clients · X spots in 2027]</span>
        </div>
        <h2 className="disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={{ ["--d" as string]: "100ms" }}>
          See your new website before you decide.
        </h2>
        <label className="pv-field" data-reveal="" style={{ ["--d" as string]: "200ms" }}>
          <span className="mono whitespace-nowrap text-body">Try it</span>
          <input type="text" name="business" autoComplete="organization" placeholder="Type your business name" aria-label="Your business name" maxLength={60} value={raw} onChange={(e) => setRaw(e.target.value)} />
        </label>
        <div className="pv-steps" data-reveal="" style={{ ["--d" as string]: "250ms" }}>
          {STEPS.map((s, k) => (
            <div key={s.t} className="pv-step" style={k === 2 ? { borderBottom: "1px solid #25276E" } : undefined}>
              <b>0{k + 1}</b>
              <div>
                <strong className="font-medium">{s.t}</strong>
                <p className="mt-1 mb-0 leading-6 text-indigo-300">{s.b}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4" data-reveal="" style={{ ["--d" as string]: "300ms" }}>
          <Btn href={`${routes.contact}?source=Free%20site%20preview${name ? `&company=${encodeURIComponent(name)}` : ""}`} arrow>
            Get my free site preview
          </Btn>
          <span className="slot mono">[No obligation · Preview ready in X days]</span>
        </div>
      </div>
      <div className="relative" data-reveal="" style={{ ["--d" as string]: "150ms" }}>
        <div className="pv-mock" aria-hidden="true">
          <div className="pv-bar">
            <i />
            <i />
            <i />
            <span className="pv-url">
              <svg width="10" height="10" viewBox="0 0 10 10">
                <path d="M3 4.5V3a2 2 0 014 0v1.5M2.5 4.5h5v4h-5z" stroke="#56575F" fill="none" />
              </svg>
              <span>{slug}.com</span>
            </span>
          </div>
          <div className="pv-body">
            <div className="pv-nav">
              <span className="font-display text-[14px] leading-none font-bold tracking-[-.02em]">{shown}</span>
              <span className="flex gap-2.5">
                <b style={{ width: 40 }} />
                <b style={{ width: 40 }} />
                <b style={{ width: 40 }} />
              </span>
            </div>
            <span className="mono text-indigo-600">[Your offer, in one line]</span>
            <div className="pv-name">{shown}</div>
            <div className="flex gap-2.5">
              <span className="inline-flex min-h-[38px] items-center rounded-full bg-indigo px-4 text-[13px] leading-none font-medium text-white">Book now</span>
              <span className="inline-flex min-h-[38px] items-center rounded-full border border-indigo-300 px-4 text-[13px] leading-none font-medium text-deep">Learn more</span>
            </div>
            <div className="pv-img">
              <div className="ph">
                <span className="mono">Your hero photo</span>
              </div>
            </div>
          </div>
        </div>
        <div className="pv-pop im-bob" aria-hidden="true">
          <i />
          New enquiry for <strong className="font-medium">{shown}</strong>
        </div>
      </div>
    </div>
  );
}
