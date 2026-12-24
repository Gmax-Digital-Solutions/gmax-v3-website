import Link from "next/link";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { AlwaysOpenVideo } from "@/components/home/AlwaysOpenVideo";
import { HeroWindow } from "@/components/home/HeroWindow";
import { EngineLinesBg, HeroRibbonBg } from "@/components/home/BackgroundFx";
import { EngineOverlay } from "@/components/home/EngineOverlay";
import { Faq } from "@/components/home/Faq";
import { Guarantee } from "@/components/home/Guarantee";
import { LeadCalculator } from "@/components/home/LeadCalculator";
import { Manifesto } from "@/components/home/Manifesto";
import { Marquee } from "@/components/site/Marquee";
import { PainChecklist } from "@/components/home/PainChecklist";
import { Process } from "@/components/home/Process";
import { SitePreview } from "@/components/home/SitePreview";
import { WhyGmax } from "@/components/home/WhyGmax";
import { ImDrift } from "@/components/immersive/ImDrift";
import { ImZoom } from "@/components/immersive/ImZoom";
import { EDITION_PRE_PAINT_SCRIPT } from "@/content/hero/editions";
import { routes } from "@/lib/links";
import "@/components/home/home.css";

const indigo = (text: string) => ({ text, color: "#585DE1" });
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/** Section intro used by several Home sections: eyebrow + heading on the left, a short line on the right. */
function Intro({ eyebrow, title, line, tone, calm = false }: { eyebrow: string; title: string; line: React.ReactNode; tone: "light" | "dark"; /** Dark sections that keep Teal for their CTA: Indigo 300 eyebrow. */ calm?: boolean }) {
  const light = tone === "light";
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <div className="flex flex-col gap-6">
        <span className={`mono ${light ? "text-indigo-600" : calm ? "text-indigo-300" : "text-teal"}`} data-reveal="">
          {eyebrow}
        </span>
        <h2 className="disp max-w-[820px] text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
          {title}
        </h2>
      </div>
      <p className={`m-0 flex-[0_1_380px] text-[18px] leading-7 ${light ? "text-body" : "text-indigo-300"}`} data-reveal="" style={d(200)}>
        {line}
      </p>
    </div>
  );
}

/** Photos for the drift tiles, by tile label. Every label in DRIFT needs an entry here, or its tile shows a placeholder. */
const DRIFT_PHOTOS: Record<string, { src: string; alt: string }> = {
  "Morning coffee": { src: "/images/photos/gmax-moment-01.jpg", alt: "Woman holding a mug of coffee and smiling as she looks out of a bright window" },
  "House tour": { src: "/images/photos/gmax-moment-02.jpg", alt: "Couple smiling as an agent with a clipboard shows them around a bright living room" },
  "Feeling good after a visit": { src: "/images/photos/gmax-moment-04.jpg", alt: "Smiling woman resting her chin on her hand in soft window light" },
  "Handshake on site": { src: "/images/photos/gmax-moment-05.jpg", alt: "Two contractors in hard hats and hi-vis vests shaking hands on site" },
  "Cooking together": { src: "/images/photos/gmax-moment-06.jpg", alt: "Couple laughing while cooking together in their kitchen" },
  "Kids in the pool": { src: "/images/photos/gmax-moment-07.jpg", alt: "Two young children holding hands and playing in a sunny pool" },
};

// One row. The last two tiles repeat the first two so the strip stays full while it drifts.
const DRIFT = [
  {
    k: -220,
    tiles: [
      ["Morning coffee", 340], ["House tour", 480], ["Feeling good after a visit", 320],
      ["Handshake on site", 460], ["Cooking together", 440], ["Kids in the pool", 420],
      ["Morning coffee", 340], ["House tour", 480],
    ],
  },
].map((r) => ({ k: r.k, tiles: r.tiles.map(([label, width]) => ({ label: `Photo · ${label}`, width: width as number, image: DRIFT_PHOTOS[label as string] })) }));

export default function Home() {
  return (
    <>
      <main id="main">
        {/* HERO */}
        {/* data-hero: the script below sets data-edition (and data-ornament) here before first paint, so the attributes differ from the server HTML. */}
        <section data-hero="" suppressHydrationWarning className="relative isolate flex flex-col gap-[clamp(48px,6vw,88px)] px-gutter pt-6 pb-24">
          {/* Picks the hero window's seasonal edition from today's date in New York (see content/hero/editions.ts). */}
          <script dangerouslySetInnerHTML={{ __html: EDITION_PRE_PAINT_SCRIPT }} />
          <HeroRibbonBg />
          <SiteNav ornament />

          <div className="flex flex-wrap items-end justify-between gap-12">
            <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
              <span
                className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 py-2 pr-4 pl-3"
                data-load=""
                style={{ ["--d" as string]: "150ms" }}
              >
                <span className="h-2 w-2 rounded-full bg-teal" />
                Web development · Lead generation
              </span>
              <MaskedHeadline
                className="text-[clamp(52px,7.4vw,112px)] leading-[.95]"
                words={["We", "don’t", "just", "build", "websites.", indigo("We"), indigo("build"), indigo("revenue"), indigo("engines.")]}
              />
            </div>
            <div className="flex min-w-0 flex-[0_1_400px] flex-col gap-8">
              <p className="m-0 text-[20px] leading-8 text-indigo-300" data-load="" style={{ ["--d" as string]: "900ms" }}>
                Gmax Digital is a web development and lead generation agency. We create predictable revenue engines that take
                your business to the next level.
              </p>
              <div className="flex flex-wrap gap-4" data-load="" style={{ ["--d" as string]: "1050ms" }}>
                <Btn href={routes.contact} arrow>
                  Book a call
                </Btn>
                <Btn href={routes.work} variant="ghost">
                  See our work
                </Btn>
              </div>
            </div>
          </div>

          <HeroWindow />
        </section>

        <Marquee words={["Diagnose", "Build", "Market", "Analyse & iterate"]} />
        <Manifesto />

        {/* SOUND FAMILIAR? */}
        <section className="flex flex-col gap-14 bg-canvas px-gutter py-section text-deep">
          <Intro tone="light" eyebrow="Sound familiar?" title="Tick what sounds like your business." line="We’ll show you where we’d start. No email needed." />
          <PainChecklist />
        </section>

        <ImZoom
          label="Your website, open around the clock"
          words={["Always", "open."]}
          caption="Your website, bringing in customers around the clock."
          background="radial-gradient(90% 80% at 60% 30%,rgba(88,93,225,.55) 0%,rgba(37,39,110,.5) 40%,#12131D 85%)"
        >
          <AlwaysOpenVideo />
        </ImZoom>

        <Process />
        <WhyGmax />

        {/* THE ENGINE AT WORK (lead engine lines into the image) */}
        <section className="eng-sec relative isolate flex flex-col gap-14 px-gutter py-section">
          <EngineLinesBg target=".eng-overlay" />
          <div data-eng-intro="" className="relative z-[3]">
            <Intro
              tone="dark"
              eyebrow="The engine at work"
              title="While you run your business, your website runs the engine."
              line="New enquiries come in, follow-up goes out, and calls land in your calendar."
            />
          </div>
          {/* Image with the chips on its dark right half (below it under 768px) */}
          <div className="eng-stage">
            <EngineOverlay />
            <div className="eng-chips" aria-hidden="true">
              <span className="im-chip im-bob eng-chip eng-a">
                <i />
                New enquiry<em>Just now</em>
              </span>
              <span className="im-chip im-bob eng-chip eng-b" style={{ animationDelay: "-1.6s" }}>
                <i style={{ background: "#585DE1" }} />
                Follow-up sent<em>Automatic</em>
              </span>
              <span className="im-chip im-bob eng-chip eng-c" style={{ animationDelay: "-3.2s" }}>
                <i style={{ background: "#B0BEFF" }} />
                Call booked<em>Your calendar</em>
              </span>
            </div>
          </div>
        </section>

        <Guarantee />

        {/* LEAD VALUE CALCULATOR */}
        <section className="flex flex-col gap-14 px-gutter py-section">
          <Intro
            tone="dark"
            calm
            eyebrow="What’s a lead worth to you?"
            title="Put your numbers in. See what more leads could mean."
            line="Move the sliders to match your business. Nothing is saved or sent."
          />
          <LeadCalculator />
        </section>

        {/* DRIFT */}
        <section className="flex flex-col gap-12 bg-ink py-[clamp(72px,8vw,112px)]" aria-label="The moments a working website creates">
          <p className="mono m-0 text-center text-indigo-300" data-reveal="">
            The moments a working website creates
          </p>
          <ImDrift rows={DRIFT} style={d(100)} />
        </section>

        {/* FAQ */}
        <section className="flex flex-col gap-14 bg-canvas px-gutter py-section text-deep">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-6">
              <span className="mono text-indigo-600" data-reveal="">
                FAQ
              </span>
              <h2 className="disp text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="" style={d(100)}>
                Questions, answered.
              </h2>
            </div>
            <p className="m-0 max-w-[400px] text-[18px] leading-7 text-body" data-reveal="" style={d(150)}>
              Still unsure?{" "}
              <Link href={routes.contact} className="text-indigo-600">
                Book a call
              </Link>{" "}
              and ask us directly.
            </p>
          </div>
          <Faq />
        </section>

        {/* FREE SITE PREVIEW */}
        <section id="preview" className="relative overflow-hidden bg-ink px-gutter py-section">
          <SitePreview />
        </section>
      </main>

      <SiteFooter
        id="contact"
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              Ready to turn your website into a revenue engine?
            </h2>
            <div className="flex flex-wrap gap-4" data-reveal="" style={{ ["--d" as string]: "150ms" }}>
              <Btn href={routes.contact}>Book a call</Btn>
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
