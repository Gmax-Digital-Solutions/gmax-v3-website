import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import "./legal.css";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

type PageProps = {
  /** Mono eyebrow above the title, e.g. "Legal · Privacy". */
  eyebrow: string;
  title: string;
  /** Shown as "Last updated …". Change it whenever the text changes. */
  updated: ReactNode;
  intro: ReactNode;
  children: ReactNode;
};

/** Shared layout for the Privacy Policy and Terms of Use: nav, plain header, one readable column, compact footer. */
export function LegalPage({ eyebrow, title, updated, intro, children }: PageProps) {
  return (
    <>
      <main id="main">
        <header className="flex flex-col gap-[clamp(56px,7vw,104px)] px-gutter pt-6 pb-[clamp(48px,6vw,80px)]">
          <SiteNav />
          <div className="flex max-w-[880px] flex-col gap-6">
            <span className="mono text-teal" data-load="" style={d(150)}>
              {eyebrow}
            </span>
            <h1 className="disp text-[clamp(44px,6vw,88px)] leading-[.98]" data-load="" style={d(250)}>
              {title}
            </h1>
            <p className="mono m-0 text-indigo-300" data-load="" style={d(350)}>
              Last updated {updated}
            </p>
          </div>
        </header>
        <article className="legal px-gutter pb-section">
          <div className="legal-intro">{intro}</div>
          {children}
        </article>
      </main>
      <SiteFooter compact />
    </>
  );
}

/** One numbered section. `id` gives each section a linkable anchor (e.g. /privacy#rights). */
export function LegalSection({ n, id, title, children }: { n: string; id: string; title: string; children: ReactNode }) {
  return (
    <section className="legal-sec" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        <span className="mono">{n}</span>
        <span className="disp">{title}</span>
      </h2>
      {children}
    </section>
  );
}

/** A value Billy still has to fill in before launch. Highlighted so it can't be missed on review. */
export function Fill({ children }: { children: ReactNode }) {
  return <mark className="legal-fill">[{children}]</mark>;
}
