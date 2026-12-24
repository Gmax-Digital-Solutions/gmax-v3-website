import Image from "next/image";
import Link from "next/link";
import { InfoIcon, PlayIcon } from "@/components/work/StreamIcons";
import { NicheScroll } from "@/components/work/NicheScroll";
import { RowRail } from "@/components/work/RowRail";
import type { CSSProperties } from "react";
import { ROW_FIT, demoHref, rowId, rowLayout, workRows, type Demo } from "@/lib/work";

/**
 * /work intro + rows (spec: work-page-preview.html). The intro overlaps the bottom of the billboard and holds the page's
 * only h1. Rows: "New on GMAX" (every site, newest first), then one per niche that has sites, with bigger cards.
 * Niche cards share the row width ((row − gaps) / n, up to 4; more scroll, with ‹ ›), sized in CSS from the row's --n
 * (rowLayout), so a new site resizes its row by itself. Rows scroll sideways with snap points. "New" badges are shown by NEW_CSS from main[data-new] (see lib/work.ts).
 */

const ROWS = workRows();

function Card({ d, sizes }: { d: Demo; sizes: string }) {
  return (
    <div className="ws-card">
      <Link href={demoHref(d)} className="ws-card-link" aria-label={d.name} data-cursor="view" data-cursor-label="Open">
        <span className="ws-img">
          <Image src={d.desktopShot!} alt="" fill sizes={sizes} />
        </span>
        <span className="ws-new ws-badge" data-for={d.slug}>
          New
        </span>
        <span className="ws-num">{d.n}</span>
        <span className="ws-nm">{d.name}</span>
      </Link>
      <div className="ws-pop">
        <div className="ws-pop-r">
          {d.liveUrl && (
            <a href={d.liveUrl} target="_blank" rel="noopener" className="ws-pic ws-pic-p" aria-label={`Visit the ${d.name} live site`} title="Visit the live site">
              <PlayIcon />
            </a>
          )}
          {/* Same page as the card itself, so it stays out of the tab order and the accessibility tree. */}
          <Link href={demoHref(d)} className="ws-pic" tabIndex={-1} aria-hidden="true" title="More info">
            <InfoIcon />
          </Link>
          {d.concept && <span className="ws-box">Sample brand</span>}
        </div>
        {d.oneLine && <p>{d.oneLine}</p>}
      </div>
    </div>
  );
}

export function WorkRows() {
  return (
    <div className="ws-rows">
      <section className="ws-intro">
        <h1>Premium websites, ready to be yours.</h1>
        <p>
          Every site here is a real, working website we designed and built, shown with a sample brand. Pick one, and we make it
          yours with your brand, content and domain.
        </p>
        <nav className="ws-jump" aria-label="Jump to a row">
          {ROWS.map((r) => (
            <a key={r.id} href={`#${rowId(r.id)}`}>
              {r.title}
            </a>
          ))}
        </nav>
      </section>
      {ROWS.map((r) => {
        const big = Boolean(r.niche);
        const count = r.demos.length;
        return (
          <section
            key={r.id}
            id={rowId(r.id)}
            className={`ws-row${big ? " is-niche" : ""}`}
            aria-labelledby={`${rowId(r.id)}-h`}
            style={big ? (rowLayout(count) as CSSProperties) : undefined}
          >
            <h2 id={`${rowId(r.id)}-h`}>
              {r.title}
              <span className="ws-cnt">
                {count} {count === 1 ? "site" : "sites"}
              </span>
            </h2>
            <RowRail pager={big && count > ROW_FIT} label={r.title}>
              {r.demos.map((d) => (
                <Card key={d.slug} d={d} sizes={big ? `(max-width: 600px) 86vw, ${Math.round(100 / Math.min(count, ROW_FIT))}vw` : "(max-width: 600px) 86vw, 19vw"} />
              ))}
            </RowRail>
          </section>
        );
      })}
      <NicheScroll />
    </div>
  );
}
