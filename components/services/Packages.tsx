"use client";

import { useState } from "react";
import { Btn } from "@/components/site/Btn";
import { Staircase } from "@/components/services/DetailParts";
import { DEFAULT_PACKAGE, PACKAGES, type PackageId } from "@/lib/packages";
import { routes } from "@/lib/links";
import { tick } from "@/lib/sound";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

type Step = { title: string; body: string };

/**
 * "How it runs" with a package choice: three package cards (Essential, Professional, Signature) and the staircase
 * below them, whose step times follow the chosen package. The call to action carries the choice into the brief.
 * The chosen card is styled from aria-pressed, never through className, so React never wipes the reveal's "is-in" class.
 */
export function Packages({ steps }: { steps: Step[] }) {
  const [id, setId] = useState<PackageId>(DEFAULT_PACKAGE);
  const pkg = PACKAGES.find((p) => p.id === id) ?? PACKAGES[0];
  const timed = steps.map((s, i) => ({ ...s, time: pkg.times[i] ?? "" }));
  const source = `Web design · ${pkg.name}`;

  return (
    <>
      <div className="pk-grid" role="group" aria-label="Choose a package">
        {PACKAGES.map((p, i) => {
          const on = p.id === id;
          return (
            <button
              key={p.id}
              type="button"
              className="pk"
              aria-pressed={on}
              onClick={() => setId(p.id)}
              onMouseEnter={tick}
              data-reveal=""
              style={d(i * 110)}
            >
              <span className="flex items-center justify-between gap-3">
                <span className={`mono ${on ? "text-teal" : "text-indigo-300"}`}>{p.name}</span>
                {p.recommended && <span className="pk-tag mono">Recommended</span>}
              </span>
              <span className="disp text-[clamp(32px,3vw,40px)] leading-[1.05] font-semibold tracking-[-.02em]">{p.price}</span>
              <span className="mono text-indigo-300">{p.total} · first call to launch</span>
              <span className="leading-6">{p.line}</span>
              <span className="pk-list">
                {p.items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </span>
              <span className="pk-pick mono" aria-hidden="true">
                <i />
                {on ? "Selected" : "Select"}
              </span>
            </button>
          );
        })}
      </div>

      <p className="m-0 text-[18px] leading-7 text-indigo-300" aria-live="polite" data-reveal="">
        Your timeline with <span className="text-canvas">{pkg.name}</span>: <span className="text-teal">{pkg.total.toLowerCase()}</span>, from
        first call to launch.
      </p>

      <Staircase steps={timed} />

      <div className="flex flex-wrap items-center gap-6" data-reveal="">
        <Btn href={`${routes.contact}?source=${encodeURIComponent(source)}`} arrow>
          {`Start with ${pkg.name}`}
        </Btn>
        <span className="text-[14px] leading-[22px] text-indigo-300">Prices are a starting point. Your exact quote follows the discovery call.</span>
      </div>
    </>
  );
}
