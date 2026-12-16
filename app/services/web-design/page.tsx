import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImPh } from "@/components/immersive/ImPh";
import { ImZoom } from "@/components/immersive/ImZoom";
import { DetailFaq, HeroVisual, RelatedServices, SpotlightGrid } from "@/components/services/DetailParts";
import { Packages } from "@/components/services/Packages";
import { routes } from "@/lib/links";
import "@/components/services/detail.css";

export const metadata: Metadata = {
  title: "Web design & development",
  description:
    "Custom, high-converting websites that work as your online store and your revenue engine, built to bring in leads from day one.",
};

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

const INCLUDED = [
  { title: "Research & strategy", body: "Your market, your customers and your competitors, before a single pixel." },
  { title: "Custom design", body: "Designed in Figma around your brand. No templates." },
  { title: "Development", body: "Fast, accessible, mobile-first build you can edit yourself." },
  { title: "Lead capture", body: "Forms, calls to action and booking flows placed where they convert." },
  { title: "Tracking & analytics", body: "Every lead and sale measured, so you know what works." },
  { title: "Launch & support", body: "We launch it, test it and stay on hand as you grow." },
];

/** Step times come from the chosen package (lib/packages.ts). */
const STEPS = [
  { title: "Diagnose", body: "Discovery call, research and a clear plan for your site." },
  { title: "Design", body: "Page designs you review and approve before we build." },
  { title: "Build", body: "Development, content, tracking and testing." },
  { title: "Launch", body: "Go live, then hand over or move into marketing." },
];

const FAQ = [
  { q: "How long does a website take?", a: "It depends on the package: about 5 weeks for Essential, 8 for Professional and 12 for Signature, from our first call to launch. We take that time on purpose: research, design rounds you approve, and testing on every device before anything goes live." },
  { q: "Can I edit the site myself?", a: "Yes. We build on a platform you can update without a developer, and show you how." },
  { q: "Do you write the content?", a: "Signature includes full copywriting. With Essential and Professional, you send us your content and we edit and shape it so it converts." },
  { q: "What happens after launch?", a: "You can take it from there, or move into our marketing services so the site keeps bringing in leads." },
  { q: "Why is there a monthly fee?", a: "[Your answer: what the monthly fee covers, and how it keeps your site bringing in leads after launch.]" },
];

const RELATED = [
  { n: "02", title: "Lead generation", body: "Paid ads and landing funnels built to bring in high-quality leads, not just clicks." },
  { n: "03", title: "SEO & content", body: "Search and AI-search visibility so customers find you when they’re ready to buy." },
  { n: "04", title: "Email & retention", body: "Automated follow-up and nurture flows so no lead goes cold and customers come back." },
  { n: "05", title: "Analytics & optimisation", body: "Tracking, reporting and testing that turn every campaign into a better next one." },
];

export default function WebDesign() {
  return (
    <>
      <main id="main">
        {/* HERO */}
        <section className="flex flex-col gap-[clamp(56px,7vw,96px)] px-gutter pt-6 pb-[clamp(96px,11vw,144px)]">
          <SiteNav current="services" />
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4" data-load="" style={d(150)}>
              <Link href={routes.services} className="mono back">
                <Arrow /> All services
              </Link>
              <span className="mono text-body">
                Service <span className="text-teal">01</span> / 05
              </span>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-12">
              <MaskedHeadline
                className="min-w-0 flex-[1_1_640px] text-[clamp(52px,7vw,104px)] leading-[.95]"
                style={{ ["--w0" as string]: "400ms", ["--ws" as string]: "70ms" }}
                words={["Web", "design", "&", "development"]}
              />
              <div className="flex min-w-0 flex-[0_1_400px] flex-col gap-8" data-load="" style={d(800)}>
                <p className="m-0 text-[20px] leading-8 text-indigo-300">
                  Custom, high-converting websites that work as your online store and your revenue engine, built to bring in leads
                  from day one.
                </p>
                <Btn href={routes.contact} arrow className="self-start">
                  Book a call
                </Btn>
              </div>
            </div>
          </div>
          <HeroVisual>
            <div className="ph">
              <span className="mono text-indigo-300">Service visual · made in your external tool</span>
              <span className="max-w-[380px] text-[14px] leading-[22px] text-indigo-300 opacity-75">
                Wide, about 1600 × 680. Opens out to full width and drifts slowly as you scroll.
              </span>
            </div>
          </HeroVisual>
        </section>

        {/* WHAT'S INCLUDED */}
        <section className="flex flex-wrap items-start gap-[clamp(48px,6vw,96px)] bg-canvas px-gutter py-section text-deep">
          <div className="pin-side flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <span className="mono text-indigo-600" data-reveal="">
              What’s included
            </span>
            <h2 className="disp text-[clamp(40px,4.4vw,64px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
              Built to convert, not just to look good.
            </h2>
          </div>
          <SpotlightGrid items={INCLUDED} />
        </section>

        <ImZoom
          label="Built to convert"
          words={["Built", "to convert."]}
          caption="Designed around your brand, built to bring in leads."
          background="radial-gradient(90% 80% at 60% 30%,rgba(88,93,225,.55) 0%,rgba(37,39,110,.5) 40%,#12131D 85%)"
        >
          <ImPh
            label="Immersive scene · a website being designed, screen glow in a dim studio"
            note="Full-bleed, about 2400 × 1350. A slow screen-recording loop works well. Opens from a small window as you scroll."
          />
        </ImZoom>

        {/* HOW IT RUNS: package choice + timeline */}
        <section className="flex flex-col gap-12 px-gutter py-section">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-[880px] flex-col gap-6">
              <span className="mono text-teal" data-reveal="">
                Packages & timeline
              </span>
              <h2 className="disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
                Three ways to build. Pick yours.
              </h2>
            </div>
            <p className="m-0 flex-[0_1_360px] text-[18px] leading-7 text-indigo-300" data-reveal="" style={d(200)}>
              Choose a package to see its starting price and how long each step takes.
            </p>
          </div>
          <Packages steps={STEPS} />
        </section>

        {/* FAQ */}
        <section className="flex flex-wrap items-start gap-[clamp(48px,6vw,96px)] bg-canvas px-gutter py-section text-deep">
          <div className="pin-side flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <span className="mono text-indigo-600" data-reveal="">
              FAQ
            </span>
            <h2 className="disp text-[clamp(40px,4.4vw,64px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
              Questions we hear often.
            </h2>
            <Link href={routes.contact} className="mono inline-flex items-center gap-2.5 self-start text-indigo-600" data-reveal="" style={d(200)}>
              Ask us something else <Arrow />
            </Link>
          </div>
          <DetailFaq items={FAQ} />
        </section>

        {/* PAIRS WELL WITH */}
        <section className="flex flex-col gap-14 px-gutter pt-section">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-6">
              <span className="mono text-teal" data-reveal="">
                Pairs well with
              </span>
              <h2
                className="disp max-w-[760px] text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]"
                data-reveal=""
                style={d(100)}
              >
                A great site is the start. These fill it with customers.
              </h2>
            </div>
            <div data-reveal="" style={d(200)}>
              <Btn href={routes.services} variant="ghost">
                All services
              </Btn>
            </div>
          </div>
          <RelatedServices items={RELATED} href={routes.serviceDetail} />
        </section>
      </main>

      <SiteFooter
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              Ready for a website that brings in revenue?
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
