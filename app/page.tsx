import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { HeroMedia } from "@/components/home/HeroMedia";
import { routes } from "@/lib/links";

const indigo = (text: string) => ({ text, color: "#585DE1" });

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

        {/* Remaining Home sections: build order step 2 */}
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
