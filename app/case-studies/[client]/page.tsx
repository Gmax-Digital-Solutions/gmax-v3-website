import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/site/Arrow";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { Parallax } from "@/components/site/Parallax";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImDrift } from "@/components/immersive/ImDrift";
import { HeroVisual } from "@/components/services/DetailParts";
import { BeforeAfter, Quote, Results, StoryArticle } from "@/components/case-studies/CaseParts";
import { CASE_STUDIES, caseHref } from "@/lib/case-studies";
import { routes, SHOW_CASE_STUDIES } from "@/lib/links";
import "@/components/services/detail.css";
import "@/components/case-studies/case-studies.css";

type Params = { params: Promise<{ client: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  if (!SHOW_CASE_STUDIES) return [];
  return CASE_STUDIES.map((c) => ({ client: c.slug }));
}

const find = (slug: string) => CASE_STUDIES.findIndex((c) => c.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if (!SHOW_CASE_STUDIES) return { title: "Page not found" };
  const i = find((await params).client);
  if (i < 0) return {};
  const c = CASE_STUDIES[i];
  return { title: `${c.client} · Case study`, description: c.summary, robots: c.draft ? { index: false } : undefined };
}

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
const chH2 = "disp text-[clamp(36px,3.6vw,56px)] leading-none font-semibold tracking-[-.03em]";

const DRIFT = [
  {
    k: -220,
    tiles: [
      { label: "Screen · Homepage", width: 420 },
      { label: "Screen · Mobile homepage", width: 220 },
      { label: "Screen · Service page", width: 420 },
      { label: "Screen · Booking form", width: 320 },
      { label: "Screen · Landing page", width: 420 },
      { label: "Screen · Mobile menu", width: 220 },
      { label: "Screen · Homepage", width: 420 },
      { label: "Screen · Mobile homepage", width: 220 },
    ],
  },
  {
    k: 220,
    tiles: [
      { label: "Screen · Ad creative", width: 320 },
      { label: "Screen · Email follow-up", width: 360 },
      { label: "Screen · Thank-you page", width: 420 },
      { label: "Screen · Search result", width: 380 },
      { label: "Screen · Reporting dashboard", width: 440 },
      { label: "Screen · Contact page", width: 360 },
      { label: "Screen · Ad creative", width: 320 },
      { label: "Screen · Email follow-up", width: 360 },
    ],
  },
];

export default async function CaseStudy({ params }: Params) {
  if (!SHOW_CASE_STUDIES) notFound();
  const i = find((await params).client);
  if (i < 0) notFound();
  const c = CASE_STUDIES[i];
  const next = CASE_STUDIES.length > 1 ? CASE_STUDIES[(i + 1) % CASE_STUDIES.length] : null;

  const meta = [
    ["Industry", c.industry],
    ["Services", c.services],
    ["Timeline", c.timeline],
    ["Website", c.website],
  ];
  const steps = [
    ["Diagnose", c.steps.diagnose],
    ["Build", c.steps.build],
    ["Market", c.steps.market],
  ];

  return (
    <>
      <main id="main" className="cst">
        {/* HERO */}
        <section className="flex flex-col gap-[clamp(48px,6vw,88px)] px-gutter pt-6 pb-[clamp(96px,11vw,144px)]">
          <SiteNav current="caseStudies" />
          <div className="flex flex-col gap-8">
            <Link href={routes.caseStudies} className="mono back self-start" data-load="" style={d(150)}>
              <Arrow /> All case studies
            </Link>
            <MaskedHeadline
              className="max-w-[1180px] text-[clamp(52px,7vw,104px)] leading-[.95]"
              style={{ ["--w0" as string]: "400ms", ["--ws" as string]: "55ms" }}
              words={`${c.client}: ${c.outcome}`.split(" ")}
            />
          </div>
          <dl className="meta">
            {meta.map(([k, v], j) => (
              <div key={k} data-load="" style={d(900 + j * 80)}>
                <dt className="mono text-body">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <HeroVisual>
            <div className="ph" data-cursor="view" data-cursor-label="Watch">
              <span className="mono text-indigo-300">Hero project visual · from your external tool</span>
              <span className="max-w-[380px] text-[14px] leading-[22px] text-indigo-300 opacity-75">
                Full-bleed, about 1600 × 900. Opens out to full width and drifts slowly as you scroll.
              </span>
            </div>
          </HeroVisual>
        </section>

        {/* THE STORY (chapter rail stays pinned while you read) */}
        <StoryArticle>
          <section
            data-chapter="0"
            tabIndex={-1}
            aria-label="The challenge"
            className="bg-canvas px-gutter pt-[clamp(120px,12vw,176px)] pb-[clamp(64px,8vw,112px)] text-deep outline-none"
          >
            <div className="ch">
              <div className="ch-h">
                <span className="mono text-indigo-600" data-reveal="">
                  01 · The challenge
                </span>
                <h2 className={chH2} data-reveal="" style={d(100)}>
                  Where they started.
                </h2>
              </div>
              <div className="ch-body">
                <p className="lead" data-reveal="">
                  {c.challenge}
                </p>
                <BeforeAfter />
              </div>
            </div>
          </section>

          <section
            data-chapter="1"
            tabIndex={-1}
            aria-label="The approach"
            className="ch-seam flex flex-col gap-[clamp(64px,8vw,112px)] bg-canvas px-gutter pt-[clamp(64px,8vw,112px)] pb-section text-deep outline-none"
          >
            <div className="ch">
              <div className="ch-h">
                <span className="mono text-indigo-600" data-reveal="">
                  02 · The approach
                </span>
                <h2 className={chH2} data-reveal="" style={d(100)}>
                  What we did.
                </h2>
              </div>
              <div className="ch-body">
                <p className="lead" data-reveal="">
                  {c.approach}
                </p>
                <div className="ap-row">
                  {steps.map(([k, v], j) => (
                    <div key={k} className="ap" data-reveal="" style={d(j * 110)}>
                      <span className="ap-n disp" aria-hidden="true">
                        0{j + 1}
                      </span>
                      <h3 className="mono">{k}</h3>
                      <p>{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="dv">
              <div className="ph aspect-[16/10]" data-reveal="">
                <span className="mono">Screen · desktop</span>
              </div>
              <Parallax speed={-0.1}>
                <div className="ph mb-20 aspect-[9/16] max-h-[640px]" data-reveal="" style={d(120)}>
                  <span className="mono">Screen · mobile</span>
                </div>
              </Parallax>
            </div>
          </section>

          {/* IMMERSIVE: two rows of screens drift in opposite directions */}
          <section className="flex flex-col gap-12 bg-ink py-[clamp(96px,11vw,144px)]" aria-label="Screens from the project">
            <p className="mono m-0 text-center text-indigo-300" data-reveal="">
              Screens from the project
            </p>
            <ImDrift rows={DRIFT} style={d(100)} />
          </section>

          <section
            data-chapter="2"
            tabIndex={-1}
            aria-label="The results"
            className="flex flex-col gap-16 px-gutter pt-[clamp(120px,12vw,176px)] pb-section outline-none"
          >
            <div className="flex flex-col gap-6">
              <span className="mono text-teal" data-reveal="">
                03 · The results
              </span>
              <h2 className="disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]" data-reveal="" style={d(100)}>
                What changed.
              </h2>
            </div>
            <Results items={c.results} />
            <Quote {...c.quote} />
          </section>
        </StoryArticle>

        {next && (
          <Link className="nx" href={caseHref(next)} data-cursor="view" data-cursor-label="Next">
            <div className="flex flex-col gap-4">
              <span className="mono text-teal">Next case study</span>
              <span className="disp nx-name">{next.client}</span>
            </div>
            <span className="nx-ar" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        )}
      </main>

      <SiteFooter
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              Want results like these?
            </h2>
            <div className="flex flex-wrap gap-4" data-reveal="" style={d(120)}>
              <Btn href={routes.contact} arrow>
                Book a call
              </Btn>
              <Btn href={routes.caseStudies} variant="ghost">
                All case studies
              </Btn>
            </div>
          </>
        }
      />
    </>
  );
}
