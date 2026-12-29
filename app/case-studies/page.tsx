import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/site/Arrow";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { Parallax } from "@/components/site/Parallax";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImIris } from "@/components/immersive/ImIris";
import { ImPh } from "@/components/immersive/ImPh";
import { FeaturedCard, StoryLine } from "@/components/case-studies/CaseParts";
import { CASE_STUDIES, caseHref } from "@/lib/case-studies";
import { routes, SHOW_CASE_STUDIES } from "@/lib/links";
import "@/components/case-studies/case-studies.css";

export const metadata: Metadata = SHOW_CASE_STUDIES
  ? {
      title: "Case studies",
      description: "The full story of the websites and campaigns we build for our clients: where they started, what we did, and what changed.",
    }
  : { title: "Page not found" };

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
const h2 = "disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]";

const STEPS = [
  ["Where they started", "The business, the goal, and the numbers before we touched anything: traffic, leads, sales."],
  ["What we did", "The research, the website, the campaigns and the follow-up, and why we chose each one."],
  ["What changed", "The results side by side with the starting point, over a clear period of time."],
];

export default function CaseStudies() {
  if (!SHOW_CASE_STUDIES) notFound();
  const featured = CASE_STUDIES.find((c) => c.featured) ?? CASE_STUDIES[0];
  const more = CASE_STUDIES.filter((c) => c !== featured);

  return (
    <>
      <main id="main">
        {/* HERO */}
        <section className="flex flex-col gap-[clamp(56px,7vw,104px)] px-gutter pt-6 pb-16">
          <SiteNav current="caseStudies" />
          <div className="flex flex-wrap items-end justify-between gap-12">
            <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
              <span
                className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 py-2 pr-4 pl-3 text-indigo-300"
                data-load=""
                style={d(150)}
              >
                <span className="h-2 w-2 rounded-full bg-teal" />
                Case studies · Client work
              </span>
              <MaskedHeadline
                className="text-[clamp(52px,7.4vw,112px)] leading-[.95]"
                style={{ ["--w0" as string]: "400ms" }}
                words={["Real", "businesses.", "Real", "results."]}
              />
            </div>
            <p className="m-0 min-w-0 flex-[0_1_400px] text-[20px] leading-8 text-indigo-300" data-load="" style={d(800)}>
              The full story of the websites and campaigns we build for our clients: where they started, what we did, and what changed.
            </p>
          </div>
          <ol className="anat" data-load="" style={d(950)}>
            <li>
              <b>01</b>Where they started
            </li>
            <li>
              <b>02</b>What we did
            </li>
            <li>
              <b>03</b>What changed
            </li>
          </ol>
        </section>

        {/* FEATURED */}
        {featured && (
          <section className="px-gutter pb-[clamp(96px,11vw,144px)]" aria-label="Featured case study">
            <FeaturedCard
              href={caseHref(featured)}
              label={`Read the case study: ${featured.client}`}
              visual={
                <div className="ft-frame">
                  <span className="mono max-w-[300px] text-right text-[rgba(176,190,255,.8)]">
                    Featured client visual · full-bleed, about 1600 × 900 · made in your external tool
                  </span>
                </div>
              }
            >
              <div className="flex max-w-[620px] min-w-0 flex-[1_1_420px] flex-col gap-4">
                <span className="mono text-teal">
                  Featured · {featured.industry} · {featured.city}
                </span>
                <h2 className="disp text-[clamp(44px,5.4vw,80px)] leading-[.95] font-semibold tracking-[-.04em]">{featured.client}</h2>
                <p className="m-0 text-[18px] leading-7 text-line">{featured.summary}</p>
              </div>
              <dl className="ft-stats">
                {featured.stats.map((s, i) => (
                  <div key={i} className="ft-stat">
                    <dt className="mono text-indigo-300">{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </FeaturedCard>
          </section>
        )}

        {/* MORE CLIENT WORK (or, while there are none yet, just the open slot) */}
        <section className="flex flex-col gap-16 bg-canvas px-gutter py-section text-deep">
          {more.length > 0 && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-8">
                <div className="flex flex-col gap-6">
                  <span className="mono text-indigo-600" data-reveal="">
                    More client work
                  </span>
                  <h2 className={`${h2} max-w-[760px]`} data-reveal="" style={d(100)}>
                    Every project, start to finish.
                  </h2>
                </div>
                <p className="m-0 flex-[0_1_380px] text-[18px] leading-7 text-body" data-reveal="" style={d(200)}>
                  Each story follows the same three parts, so you can compare them easily.
                </p>
              </div>
              <div className="cs-grid">
                {more.map((c, i) => (
                  <Parallax key={c.slug} speed={i % 2 ? -0.08 : 0}>
                    <Link className="cs" href={caseHref(c)} data-reveal="" data-cursor="view" data-cursor-label="Read" style={d((i % 2) * 120)}>
                      <div className="cs-media">
                        <div className="cs-img">
                          <span className="mono">Client project visual · 16:10</span>
                        </div>
                        <span className="mono cs-pill">{c.keyResult}</span>
                      </div>
                      <div className="cs-meta">
                        <span className="mono text-indigo-600">{String(i + 1).padStart(2, "0")}</span>
                        <span className="mono text-body">
                          {c.industry} · {c.services}
                        </span>
                      </div>
                      <h3 className="disp cs-name">{c.client}</h3>
                      <p className="m-0 max-w-[520px] text-[17px] leading-[27px] text-body">{c.summary}</p>
                      <span className="cs-read">
                        Read the case study <Arrow />
                      </span>
                    </Link>
                  </Parallax>
                ))}
              </div>
            </>
          )}

          <div className="cs-slot" data-reveal="">
            <svg className="cs-slot-dash" aria-hidden="true">
              <rect x="0.6" y="0.6" width="99.2%" height="98.8%" rx="22" ry="22" />
            </svg>
            <div className="cs-slot-glow" aria-hidden="true" />
            <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
              <span className="mono inline-flex items-center gap-2.5 text-teal">
                <span className="live-dot" />
                Now taking new clients
              </span>
              <h2 className="disp max-w-[720px] text-[clamp(34px,3.9vw,56px)] leading-[1.02] font-semibold tracking-[-.03em]">
                Your business could be our next case study.
              </h2>
              <p className="m-0 max-w-[560px] leading-6 text-indigo-300">In the meantime, see the websites we’ve already built and how we work.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Btn href={routes.contact} arrow>
                Book a call
              </Btn>
              <Btn href={routes.work} variant="ghost">
                See our work
              </Btn>
            </div>
          </div>
        </section>

        <ImIris
          label="Behind every story"
          background="radial-gradient(90% 80% at 60% 30%,rgba(88,93,225,.55) 0%,rgba(37,39,110,.5) 40%,#12131D 85%)"
          media={
            <ImPh
              label="Photo · a client and the Gmax team reviewing results together"
              note="Full-bleed, about 2400 × 1350. Opens from a small circle to the full screen as you scroll."
            />
          }
        >
          <span className="mono text-teal" data-reveal="">
            Behind every story
          </span>
          <p
            className="disp m-0 max-w-[640px] text-[clamp(28px,3vw,44px)] leading-[1.08] font-semibold tracking-[-.03em] text-canvas [text-shadow:0_8px_40px_rgba(9,10,19,.6)]"
            data-reveal=""
            style={d(100)}
          >
            A real business, with real people behind it.
          </p>
        </ImIris>

        {/* WHAT EVERY CASE STUDY SHOWS */}
        <section className="flex flex-col gap-16 px-gutter py-section">
          <div className="flex flex-col gap-6">
            <span className="mono text-teal" data-reveal="">
              How we tell the story
            </span>
            <h2 className={`${h2} max-w-[820px]`} data-reveal="" style={d(100)}>
              Before, during and after. No vanity numbers.
            </h2>
          </div>
          <StoryLine>
            {STEPS.map(([title, body], i) => (
              <article key={title} className="st" data-reveal="" style={d(i * 120)}>
                <span className="st-n disp" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="disp text-[28px] leading-8 font-medium tracking-[-.02em]">{title}</h3>
                <p className="m-0 leading-6 text-indigo-300">{body}</p>
              </article>
            ))}
          </StoryLine>
          <p className="m-0 max-w-[640px] border-l-2 border-teal pl-5 leading-6 text-indigo-300" data-reveal="">
            Every result we publish comes from our clients’ own data, shared with their permission.
          </p>
        </section>
      </main>

      <SiteFooter
        rule
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              Ready to turn your website into a revenue engine?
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
