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

/** "Sound familiar?": tick what applies, the matching services light up. */
export function PainChecklist() {
  const [on, setOn] = useState<boolean[]>(() => PAINS.map(() => false));
  const n = on.filter(Boolean).length;
  const need = new Set(PAINS.flatMap((p, i) => (on[i] ? p.fixes : [])));
  const head =
    n === 0 ? "Tick a few to see where we’d start." : n < 3 ? "Here’s where we’d start." : "You need the whole engine, not a patch.";

  return (
    <div className="pn-grid">
      <div className="pn-list">
        {PAINS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            className="pn"
            aria-pressed={on[i]}
            data-reveal=""
            style={{ ["--d" as string]: `${i * 60}ms` }}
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
      <aside className="pn-out" data-reveal="" style={{ ["--d" as string]: "150ms" }} aria-live="polite">
        <span className="mono text-teal">{n ? `${n} ticked` : "Nothing ticked yet"}</span>
        <p className="disp m-0 text-[clamp(26px,2.4vw,34px)] leading-[1.1] font-semibold tracking-[-.025em]">{head}</p>
        <div>
          {FIXES.map((f) => (
            <div key={f.key} className={`pn-fix${need.has(f.key) ? " on" : ""}`}>
              <span>{f.label}</span>
              <em>Fixes this</em>
            </div>
          ))}
        </div>
        <Btn href={routes.contact} arrow className="self-start">
          Talk it through with us
        </Btn>
      </aside>
    </div>
  );
}
