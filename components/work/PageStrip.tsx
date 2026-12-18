import Image from "next/image";
import type { DemoPage } from "@/lib/work";

/**
 * "Every page, side by side": one row of page screenshots for ImPan's strip (use with <ImPan fit>).
 * Desktop pages sit in a browser frame showing the real address; phone shots in a rounded phone frame.
 * Every second frame drops 24px so the row doesn't read as a grid.
 */
export function PageStrip({ host, pages, name }: { host: string; pages: DemoPage[]; name: string }) {
  return (
    <div className="pg-strip">
      {pages.map((p, i) => {
        const offset = i % 2 === 1 ? " pg-low" : "";
        const alt = `${name}: ${p.label} page`;
        return p.device === "mobile" ? (
          <figure key={p.shot} className={`pg-phone${offset}`}>
            <Image src={p.shot} alt={alt} fill quality={90} sizes="220px" className="object-cover object-top" />
          </figure>
        ) : (
          <figure key={p.shot} className={`pg-frame${offset}`}>
            <span className="pg-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="pg-url">
                {host}
                {p.path === "/" ? "" : p.path}
              </span>
            </span>
            <span className="pg-img">
              <Image src={p.shot} alt={alt} fill quality={90} sizes="660px" className="object-cover object-top" />
            </span>
          </figure>
        );
      })}
    </div>
  );
}
