import type { Metadata } from "next";
import { Btn } from "@/components/site/Btn";
import { Marquee } from "@/components/site/Marquee";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImIris } from "@/components/immersive/ImIris";
import { ImPh } from "@/components/immersive/ImPh";
import { ServiceList } from "@/components/services/ServiceList";
import { routes } from "@/lib/links";
import "@/components/services/services.css";

export const metadata: Metadata = {
  title: "Services",
  description: "One team for the site, the marketing that fills it, and the data that keeps improving it.",
};

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

const MARQUEE = ["Web design & development", "Lead generation", "SEO & content", "Email & retention", "Analytics & optimisation"];

const PLANS = [
  {
    name: "Build",
    price: "From $3,000",
    note: "One-time project",
    line: "A custom website designed and built to convert.",
    items: ["Research and strategy", "Custom design and build", "Lead capture and tracking set up"],
  },
  {
    name: "Growth engine · Most complete",
    price: "$1500/mo",
    note: "Setup fee + monthly",
    line: "Your website plus the marketing that fills it with leads.",
    items: ["Everything in Build", "Ads, SEO and email marketing", "Monthly reporting and iteration"],
    hot: true,
  },
  {
    name: "Optimise",
    price: "Custom",
    note: "For existing websites",
    line: "Turn the site you already have into a better lead source.",
    items: ["Conversion audit", "Page and funnel improvements", "Testing and reporting"],
  },
];

export default function Services() {
  return (
    <>
      <main id="main">
        {/* HERO */}
        <section className="flex flex-col gap-[clamp(56px,7vw,112px)] px-gutter pt-6 pb-24">
          <SiteNav current="services" />
          <div className="flex flex-wrap items-end justify-between gap-12">
            <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
              <span
                className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 py-2 pr-4 pl-3 text-indigo-300"
                data-load=""
                style={d(150)}
              >
                <span className="h-2 w-2 rounded-full bg-teal" />
                Services
              </span>
              <MaskedHeadline
                className="text-[clamp(52px,7.4vw,112px)] leading-[.95]"
                style={{ ["--w0" as string]: "350ms" }}
                words={["Everything", "your", "website", "needs", "to", "make", "money."]}
              />
            </div>
            <p className="m-0 min-w-0 flex-[0_1_400px] text-[20px] leading-8 text-indigo-300" data-load="" style={d(900)}>
              One team for the site, the marketing that fills it, and the data that keeps improving it.
            </p>
          </div>
        </section>

        <ServiceList />

        <Marquee words={MARQUEE} size="sm" />

        <ImIris
          label="One team"
          background="radial-gradient(80% 90% at 50% 40%,rgba(46,216,195,.3) 0%,rgba(37,39,110,.55) 45%,#12131D 85%)"
          media={
            <ImPh
              label="Photo · the team at a whiteboard, mapping a customer’s journey"
              note="Full-bleed, about 2400 × 1350. Opens from a small circle to the full screen as you scroll."
            />
          }
        >
          <span className="mono text-teal" data-reveal="">
            One team
          </span>
          <p
            className="disp m-0 max-w-[640px] text-[clamp(28px,3vw,44px)] leading-[1.08] font-semibold tracking-[-.03em] text-canvas [text-shadow:0_8px_40px_rgba(9,10,19,.6)]"
            data-reveal=""
            style={d(100)}
          >
            Strategy, design and marketing under one roof.
          </p>
        </ImIris>

        {/* PRICING */}
        <section className="flex flex-col gap-16 bg-canvas px-gutter py-section text-deep">
          <div className="flex max-w-[880px] flex-col gap-6">
            <span className="mono text-indigo-600" data-reveal="">
              Ways to work with us
            </span>
            <h2 className="disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
              Start with a site, or get the whole engine.
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-stretch gap-6">
            {PLANS.map((p, i) => (
              <article
                key={p.name}
                className={`plan flex flex-col gap-5 rounded-3xl border px-8 py-10 ${p.hot ? "plan-hot border-teal bg-ink text-canvas" : "border-line bg-fill"}`}
                data-reveal=""
                style={d(i * 110)}
              >
                <span className={`mono ${p.hot ? "text-teal" : "text-indigo-600"}`}>{p.name}</span>
                <h3 className="disp text-[40px] leading-[42px] font-semibold tracking-[-.02em]">{p.price}</h3>
                <span className={`text-[14px] ${p.hot ? "text-indigo-300" : "text-body"}`}>{p.note}</span>
                <p className="m-0 leading-6">{p.line}</p>
                <ul
                  className={`m-0 flex flex-1 list-none flex-col gap-3 border-t px-0 pt-5 pb-0 text-[14px] leading-[22px] ${p.hot ? "border-indigo-800" : "border-line"}`}
                >
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {p.hot ? (
                  <Btn href={routes.contact}>Book a call</Btn>
                ) : (
                  <Btn href={routes.contact} variant="ghost" style={{ borderColor: "#E3E4ED", color: "#12131D" }}>
                    Book a call
                  </Btn>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              Not sure where to start? Let’s diagnose it together.
            </h2>
            <div className="flex flex-wrap gap-4" data-reveal="" style={d(120)}>
              <Btn href={routes.contact} arrow>
                Book a call
              </Btn>
              <Btn href={routes.work} variant="ghost">
                See our work
              </Btn>
            </div>
          </>
        }
      />
    </>
  );
}
