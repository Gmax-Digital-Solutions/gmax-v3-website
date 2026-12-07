import Link from "next/link";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { HeroMedia } from "@/components/home/HeroMedia";
import { Faq } from "@/components/home/Faq";
import { Guarantee } from "@/components/home/Guarantee";
import { LeadCalculator } from "@/components/home/LeadCalculator";
import { Manifesto } from "@/components/home/Manifesto";
import { Marquee } from "@/components/site/Marquee";
import { PainChecklist } from "@/components/home/PainChecklist";
import { Process } from "@/components/home/Process";
import { SitePreview } from "@/components/home/SitePreview";
import { WhyGmax } from "@/components/home/WhyGmax";
import { ImDepth } from "@/components/immersive/ImDepth";
import { ImDrift } from "@/components/immersive/ImDrift";
import { ImPh } from "@/components/immersive/ImPh";
import { ImZoom } from "@/components/immersive/ImZoom";
import { routes } from "@/lib/links";
import "@/components/home/home.css";

const indigo = (text: string) => ({ text, color: "#585DE1" });
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/** Section intro used by several Home sections: eyebrow + heading on the left, a short line on the right. */
function Intro({ eyebrow, title, line, tone }: { eyebrow: string; title: string; line: React.ReactNode; tone: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <div className="flex flex-col gap-6">
        <span className={`mono ${light ? "text-indigo-600" : "text-teal"}`} data-reveal="">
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

const DRIFT = [
  {
    k: -220,
    tiles: [
      ["Business owner with a customer", 420], ["Website on a phone, in hand", 300], ["Team planning session", 480], ["Storefront at golden hour", 360],
      ["Laptop showing new leads", 440], ["Handshake after a sale", 320], ["Business owner with a customer", 420], ["Website on a phone, in hand", 300],
    ],
  },
  {
    k: 220,
    tiles: [
      ["Phone call with a new client", 360], ["Street at dusk", 480], ["Calendar filling up", 300], ["Owner reviewing results", 420],
      ["Early morning, coffee and a laptop", 380], ["Happy customer at the door", 440], ["Phone call with a new client", 360], ["Street at dusk", 480],
    ],
  },
].map((r) => ({ k: r.k, tiles: r.tiles.map(([label, width]) => ({ label: `Photo · ${label}`, width: width as number })) }));

export default function Home() {
  return (
    <>
      <main id="main">
        {/* HERO */}
        <section className="flex flex-col gap-[clamp(48px,6vw,88px)] px-gutter pt-6 pb-24">
          <SiteNav />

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

          <HeroMedia className="h-[clamp(360px,44vw,640px)] border-indigo-800 bg-[rgba(32,33,43,.4)]">
            <span className="mono text-indigo-300">Hero visual · made in your external tool</span>
            <span className="max-w-[460px] text-[14px] leading-[22px] text-indigo-300 opacity-80">
              Immersive image tied to the core offer, with a flow animation that reacts as the cursor moves over it. Static
              poster on mobile and slow connections.
            </span>
          </HeroMedia>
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
          <ImPh
            label="Immersive scene · a business lit up at night, a customer walking in"
            note="Full-bleed, about 2400 × 1350. A slow video loop works well here. Starts as a small window and opens to fill the screen as you scroll."
          />
        </ImZoom>

        <Process />
        <WhyGmax />

        {/* THE ENGINE AT WORK (depth scene) */}
        <section className="flex flex-col gap-14 px-gutter py-section">
          <Intro
            tone="dark"
            eyebrow="The engine at work"
            title="While you run your business, your website runs the engine."
            line="New enquiries come in, follow-up goes out, and calls land in your calendar."
          />
          <ImDepth>
            <div className="im-layer" data-d="0.25" style={{ inset: "-8%", background: "radial-gradient(80% 90% at 30% 20%,rgba(46,216,195,.18) 0%,rgba(37,39,110,.55) 45%,#12131D 85%)" }}>
              <ImPh label="Background layer · soft-focus scene, 2400 × 1400" note="Moves slowest. A blurred office, street or interior." />
            </div>
            <div
              className="im-layer"
              data-d="0.6"
              style={{
                left: "50%",
                top: "50%",
                width: "min(56%,640px)",
                aspectRatio: "16/10",
                margin: "calc(min(56%,640px) * -.3125) 0 0 calc(min(56%,640px) * -.5)",
                borderRadius: 20,
                overflow: "hidden",
                background: "rgba(18,19,29,.85)",
                boxShadow: "0 40px 100px rgba(0,0,0,.5)",
              }}
            >
              <ImPh label="Hero layer · a client website on a laptop or phone" note="Transparent PNG, about 1600 × 1000. Moves at middle depth." />
            </div>
            <div className="im-layer" data-d="1.1" style={{ left: "9%", top: "16%" }}>
              <span className="im-chip im-bob">
                <i />
                New enquiry<em>Just now</em>
              </span>
            </div>
            <div className="im-layer" data-d="1.4" style={{ right: "8%", top: "38%" }}>
              <span className="im-chip im-bob" style={{ animationDelay: "-1.6s" }}>
                <i style={{ background: "#585DE1" }} />
                Follow-up sent<em>Automatic</em>
              </span>
            </div>
            <div className="im-layer" data-d="0.9" style={{ left: "16%", bottom: "14%" }}>
              <span className="im-chip im-bob" style={{ animationDelay: "-3.2s" }}>
                <i style={{ background: "#B0BEFF" }} />
                Call booked<em>Your calendar</em>
              </span>
            </div>
          </ImDepth>
        </section>

        <Guarantee />

        {/* LEAD VALUE CALCULATOR */}
        <section className="flex flex-col gap-14 px-gutter py-section">
          <Intro
            tone="dark"
            eyebrow="What’s a lead worth to you?"
            title="Put your numbers in. See what more leads could mean."
            line="Move the sliders to match your business. Nothing is saved or sent."
          />
          <LeadCalculator />
        </section>

        {/* DRIFT */}
        <section className="flex flex-col gap-12 bg-ink py-[clamp(96px,11vw,144px)]" aria-label="The moments a working website creates">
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
        <section
          id="preview"
          className="relative overflow-hidden px-gutter py-section"
          style={{ background: "radial-gradient(ellipse 60% 60% at 85% 30%,rgba(88,93,225,.22) 0%,rgba(9,10,19,0) 70%),#090A13" }}
        >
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
