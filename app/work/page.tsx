import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { Roll } from "@/components/site/Roll";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImDepth } from "@/components/immersive/ImDepth";
import { HowItWorks } from "@/components/work/HowItWorks";
import { WorkCatalog } from "@/components/work/WorkGrid";
import { routes } from "@/lib/links";
import { NICHE_PRE_PAINT_SCRIPT } from "@/lib/work";
import "@/components/work/work.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Every site here is a real, working website we designed and built. Pick one, and we make it yours with your brand, content and domain.",
};

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default function Work() {
  return (
    <>
      <main id="main">
        {/* Applies a ?niche= deep link before first paint (see NICHE_PRE_PAINT_SCRIPT in lib/work.ts). */}
        <script dangerouslySetInnerHTML={{ __html: NICHE_PRE_PAINT_SCRIPT }} />
        <WorkCatalog
          hero={
            <>
              <SiteNav current="work" />
              <div className="flex flex-wrap items-end justify-between gap-12">
                <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
                  <span
                    className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 py-2 pr-4 pl-3 text-indigo-300"
                    data-load=""
                    style={d(150)}
                  >
                    <span className="live-dot" />
                    Work · Ready-made websites
                  </span>
                  <MaskedHeadline
                    className="text-[clamp(52px,7.4vw,112px)] leading-[.95]"
                    style={{ ["--w0" as string]: "400ms" }}
                    words={["Websites", "built", "and", "ready", "to", "be", "yours."]}
                  />
                </div>
                <p className="m-0 min-w-0 flex-[0_1_400px] text-[20px] leading-8 text-indigo-300" data-load="" style={d(800)}>
                  Every site here is a real, working website we designed and built. Pick one, and we make it yours with your
                  brand, content and domain.
                </p>
              </div>
            </>
          }
        />

        {/* EVERY SCREEN COVERED (depth scene) */}
        <section className="flex flex-col gap-14 px-gutter py-section">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-6">
              <span className="mono text-teal" data-reveal="">
                Every screen covered
              </span>
              <h2
                className="disp max-w-[820px] text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]"
                data-reveal=""
                style={d(100)}
              >
                Your website, on every screen.
              </h2>
            </div>
            <p className="m-0 flex-[0_1_380px] text-[18px] leading-7 text-indigo-300" data-reveal="" style={d(200)}>
              Every demo is built mobile-first and fast, with lead capture ready to switch on.
            </p>
          </div>
          <ImDepth>
            <div className="im-layer" data-d="0.25" style={{ inset: "-8%", background: "radial-gradient(80% 90% at 70% 20%,rgba(88,93,225,.3) 0%,rgba(37,39,110,.5) 45%,#12131D 85%)" }}>
              <Image src="/images/photos/work-desk-background.jpg" alt="" fill quality={90} sizes="100vw" className="object-cover" />
            </div>
            <div
              className="im-layer"
              data-d="0.55"
              style={{ left: "12%", top: "14%", width: "56%", aspectRatio: "16/10", borderRadius: 18, overflow: "hidden", background: "rgba(18,19,29,.88)", boxShadow: "0 40px 100px rgba(0,0,0,.5)" }}
            >
              <Image src="/images/work/palmgate-desktop.jpg" alt="" fill quality={85} sizes="(max-width: 600px) 72vw, 56vw" className="object-cover object-top" />
            </div>
            <div
              className="im-layer"
              data-d="1"
              style={{
                right: "12%",
                bottom: "10%",
                width: "18%",
                aspectRatio: "9/19",
                borderRadius: 26,
                overflow: "hidden",
                background: "rgba(18,19,29,.92)",
                border: "1px solid rgba(176,190,255,.25)",
                boxShadow: "0 40px 100px rgba(0,0,0,.55)",
              }}
            >
              <Image src="/images/work/palmgate-mobile.jpg" alt="" fill quality={85} sizes="(max-width: 600px) 30vw, 18vw" className="object-cover object-top" />
            </div>
            <div className="im-layer" data-d="1.2" style={{ left: "7%", top: "58%" }}>
              <span className="im-chip im-bob">
                <i style={{ background: "#2ED8C3" }} />
                Mobile-first
              </span>
            </div>
            <div className="im-layer" data-d="1.5" style={{ right: "6%", top: "16%" }}>
              <span className="im-chip im-bob" style={{ animationDelay: "-1.6s" }}>
                <i style={{ background: "#585DE1" }} />
                Fast loading
              </span>
            </div>
            <div className="im-layer" data-d="0.9" style={{ left: "44%", bottom: "8%" }}>
              <span className="im-chip im-bob" style={{ animationDelay: "-3.2s" }}>
                <i style={{ background: "#B0BEFF" }} />
                Lead capture ready
              </span>
            </div>
          </ImDepth>
        </section>

        {/* HOW IT WORKS */}
        <section className="flex flex-col gap-18 bg-canvas px-gutter py-section text-deep">
          <div className="flex max-w-[880px] flex-col gap-6">
            <span className="mono text-indigo-600" data-reveal="">
              How it works
            </span>
            <h2 className="disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
              From demo to your live website.
            </h2>
          </div>
          <HowItWorks />
          <Link className="cust" href={routes.serviceDetail} data-reveal="">
            <p className="disp m-0 text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-medium tracking-[-.02em]">Need something fully custom instead?</p>
            <span className="btn bg-indigo text-white">
              <Roll>See custom web design</Roll>
              <Arrow />
            </span>
          </Link>
        </section>
      </main>

      <SiteFooter
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              See one you like? Let’s make it yours.
            </h2>
            <div className="flex flex-wrap gap-4" data-reveal="" style={d(120)}>
              <Btn href={routes.contact} arrow>
                Book a call
              </Btn>
              <Btn href={routes.services} variant="ghost">
                Our services
              </Btn>
            </div>
          </>
        }
      />
    </>
  );
}
