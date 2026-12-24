"use client";

import { useState } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";
import { tick } from "@/lib/sound";

const PAINS = [
  { label: "My website looks outdated", fixes: ["web"] },
  { label: "People visit, but few get in touch", fixes: ["web", "ana"] },
  { label: "Leads go cold before I can reply", fixes: ["mail"] },
  { label: "Customers can’t find me on Google", fixes: ["seo"] },
  { label: "I spend on ads with little to show", fixes: ["lead", "ana"] },
  { label: "I don’t know what’s actually working", fixes: ["ana"] },
];
const FIXES = [
  { key: "web", label: "Web design & development" },
  { key: "lead", label: "Lead generation" },
  { key: "seo", label: "SEO & content" },
  { key: "mail", label: "Email & retention" },
  { key: "ana", label: "Analytics & optimisation" },
];

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/**
 * "Sound familiar?" as a board (spec: checklist-options-preview.html, option B; logged in docs/DESIGN-CHANGES.md):
 * header row, six ticks in a 3-column grid, then a full-width Ink board with the headline and the five services as
 * tiles. A tile lights when any ticked pain maps to it, and says how many ticks it fixes.
 */
export function PainChecklist() {
  const [on, setOn] = useState<boolean[]>(() => PAINS.map(() => false));
  const n = on.filter(Boolean).length;
  const hits = (key: string) => PAINS.filter((p, i) => on[i] && p.fixes.includes(key)).length;
  const head =
    n === 0 ? "Tick a few to see where we’d start." : n < 3 ? "Here’s where we’d start." : "You need the whole engine, not a patch.";

  return (
    <>
      <div className="pn-head">
        <div>
          <span className="mono text-indigo" data-reveal="">
            Sound familiar?
          </span>
          <h2 className="disp pn-title" data-reveal="" style={d(100)}>
            Tick what sounds like your business.
          </h2>
        </div>
        <p className="pn-lede" data-reveal="" style={d(200)}>
          We’ll show you where we’d start. No email needed.
        </p>
      </div>

      <div className="pn-ticks">
        {PAINS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            className="pn"
            aria-pressed={on[i]}
            data-reveal=""
            style={d(i * 60)}
            onClick={() => {
              setOn((s) => s.map((v, j) => (j === i ? !v : v)));
              tick();
            }}
          >
            <span className="pn-box">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {p.label}
          </button>
        ))}
      </div>

      <div className="pn-board" data-reveal="" style={d(150)} aria-live="polite">
        <div className="pn-say">
          <span className="mono text-teal">{n ? `${n} ticked` : "Nothing ticked yet"}</span>
          <p className="disp">{head}</p>
          <Btn href={routes.contact} arrow className="pn-cta">
            Talk it through with us
          </Btn>
        </div>
        <div className="pn-tiles">
          {FIXES.map((f, k) => {
            const h = hits(f.key);
            return (
              <div key={f.key} className={`pn-tile${h ? " on" : ""}`} data-fix={f.key}>
                <span className="mono pn-n">{String(k + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="disp">{f.label}</h3>
                  <div className="pn-why">{h ? (h === 1 ? "Fixes 1 tick" : `Fixes ${h} ticks`) : ""}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
