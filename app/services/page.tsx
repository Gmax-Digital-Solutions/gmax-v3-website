import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImIris } from "@/components/immersive/ImIris";
import { HeroEngine } from "@/components/services/HeroEngine";
import { PricingFaq } from "@/components/services/PricingFaq";
import { ServiceList } from "@/components/services/ServiceList";
import { routes } from "@/lib/links";
import "@/components/services/services.css";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites built to win customers, plus the marketing and follow-up that fill them with leads.",
};

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

const FACTS = ["Free site preview in 5 days", "Replies within 24 hours", "5 founding-client spots in 2027"];

/** Prices are hidden for now: each card leads with how the plan works, and the quote follows the diagnosis call. */
const PLANS = [
  {
    name: "Build",
    big: "One-time project",
    line: "A custom website designed and built to convert.",
    items: ["Research and strategy", "Custom design and build", "Lead capture and tracking set up"],
  },
  {
    name: "Growth Engine",
    tag: "Most complete",
    big: "Setup + monthly",
    line: "Your website plus the marketing that fills it with leads.",
    items: ["Everything in Build", "Ads, SEO and email marketing", "Monthly reporting and iteration"],
    hot: true,
  },
  {
    name: "Optimise",
    big: "For sites you already have",
    line: "Turn the site you already have into a better lead source.",
    items: ["Conversion audit", "Page and funnel improvements", "Testing and reporting"],
  },
];

const quoteHref = (plan: string) => `${routes.contact}?source=${encodeURIComponent(`Services · ${plan}`)}`;

export default function Services() {
  return (
    <>
      <main id="main">
        {/* HERO: one solid Teal element, the preview button, so the nav's button is ghost and the small dots are Indigo 300 */}
        <section className="flex flex-col gap-[clamp(32px,3.6vw,64px)] px-gutter pt-6 pb-24">
          <SiteNav current="services" cta="ghost" />
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="flex min-w-0 flex-col gap-[clamp(20px,1.8vw,28px)]">
              <span
                className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 py-2 pr-4 pl-3 text-indigo-300"
                data-load=""
                style={d(150)}
              >
                <span className="h-2 w-2 rounded-full bg-indigo-300" />
                Services
              </span>
              <MaskedHeadline
                className="text-[clamp(48px,6.4vw,100px)] leading-[.95]"
                style={{ ["--w0" as string]: "350ms" }}
                words={["Everything", "your", "website", "needs", "to", "make", "money."]}
              />
              <p className="m-0 max-w-[560px] text-[20px] leading-[30px] text-indigo-300" data-load="" style={d(900)}>
                The website, the marketing that fills it, and the <span className="whitespace-nowrap">follow-up</span> that turns enquiries into booked jobs.
              </p>
              <div className="flex flex-wrap gap-4 pt-1" data-load="" style={d(1050)}>
                <Btn href={routes.preview} arrow>
                  Get your free site preview
                </Btn>
                <Btn href={routes.contact} variant="ghost">
                  Book a call
                </Btn>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 pt-1 xl:flex-row xl:gap-0" data-load="" style={d(1200)}>
                {FACTS.map((f) => (
                  <li
                    key={f}
                    className="mono flex items-center gap-2 border-indigo-800 text-indigo-300 max-xl:not-first:border-t max-xl:not-first:pt-3 xl:px-3 xl:whitespace-nowrap xl:max-[1400px]:text-[11px]! xl:max-[1400px]:tracking-[.02em]! xl:first:pl-0 xl:not-first:border-l"
                  >
                    <span className="h-1.5 w-1.5 flex-none rounded-full bg-indigo-300" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 lg:flex lg:justify-end" data-load="" style={d(900)}>
              <HeroEngine />
            </div>
          </div>
        </section>

        <ServiceList />

        {/* The picture carries its own headline and labels, so no text, vignette or overscan crop: only a fade to Ink at the bottom. */}
        <div className="[&_.im-img]:inset-0! [&_.im-shade]:hidden">
          <ImIris
            label="GMAX services"
            background="#F0F1FA"
            media={
              <>
                <Image
                  src="/images/services-engineer.jpg"
                  alt="Smiling woman working on a laptop in front of a large GMAX wordmark, with GMAX's services written in the background"
                  fill
                  quality={90}
                  // 100vw, except where the section is taller than 16:9: there the picture is drawn wider than the screen
                  sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
                  className="object-cover object-center max-md:object-[70%_center]"
                />
                {/* fades to Ink at the bottom; inside the clipped, scaled wrapper, so it opens with the picture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, rgba(9,10,19,0) 45%, rgba(9,10,19,.35) 70%, rgba(9,10,19,.85) 100%)" }}
                />
              </>
            }
          >
            {null}
          </ImIris>
        </div>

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
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_1fr_auto]">
            {PLANS.map((p, i) => (
              <article
                key={p.name}
                className={`plan flex flex-col gap-5 rounded-3xl lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-5 border px-8 py-10 ${p.hot ? "plan-hot border-teal bg-ink text-canvas" : "border-line bg-fill"}`}
                data-reveal=""
                style={d(i * 110)}
              >
                <span className={`mono ${p.hot ? "text-teal" : "text-indigo-600"}`}>{p.tag ? `${p.name} · ${p.tag}` : p.name}</span>
                <h3 className="disp text-[clamp(28px,2.6vw,36px)] leading-[1.1] font-semibold tracking-[-.02em] text-balance">{p.big}</h3>
                <p className="m-0 leading-6">{p.line}</p>
                <ul
                  className={`m-0 flex flex-1 list-none flex-col gap-3 border-t px-0 pt-5 pb-0 text-[14px] leading-[22px] ${p.hot ? "border-indigo-800" : "border-line"}`}
                >
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {p.hot ? (
                  <Btn href={quoteHref(p.name)}>Get a quote</Btn>
                ) : (
                  <Btn href={quoteHref(p.name)} variant="ghost" style={{ borderColor: "#E3E4ED", color: "#12131D" }}>
                    Get a quote
                  </Btn>
                )}
              </article>
            ))}
          </div>
          <div className="flex flex-col gap-4 text-[16px] leading-6 text-body" data-reveal="">
            <p className="m-0">Every project starts with a free diagnosis call. Your quote follows the call.</p>
            <p className="m-0 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="rounded-[20px] border border-dashed border-line px-4 py-2">[GUARANTEE: one-line summary to come]</span>
              <Link href="/#guarantee" className="inline-flex min-h-11 items-center gap-1.5 text-indigo-600 hover:text-indigo-800">
                See the guarantee <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>

        {/* PRICING QUESTIONS */}
        <section className="flex flex-col -mt-px gap-10 bg-canvas px-gutter pb-section text-deep">
          <h2 className="mono m-0 text-indigo-600" data-reveal="">
            Pricing questions
          </h2>
          <PricingFaq />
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
