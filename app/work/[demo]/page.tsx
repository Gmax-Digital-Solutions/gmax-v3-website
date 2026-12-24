import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn } from "@/components/site/Btn";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImPan } from "@/components/immersive/ImPan";
import { ImPh } from "@/components/immersive/ImPh";
import { DevicePreview } from "@/components/work/DevicePreview";
import { PageStrip } from "@/components/work/PageStrip";
import { routes } from "@/lib/links";
import { DEMOS, demoHref, demoName } from "@/lib/work";
import "@/components/work/work.css";

type Params = { params: Promise<{ demo: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return DEMOS.map((d) => ({ demo: d.slug }));
}

const find = (slug: string) => DEMOS.findIndex((d) => d.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const i = find((await params).demo);
  if (i < 0) return {};
  const d = DEMOS[i];
  return d.name ? { title: `${d.name} · Premium website`, description: d.oneLine } : { title: `Premium website ${d.n}` };
}

const MARKETING = [
  { tag: "SEO", title: "Found on search", body: "[Page structure, local SEO and content set up so customers find you.]" },
  { tag: "Paid ads", title: "Ready for campaigns", body: "[Landing pages and tracking ready for Google and Meta ads.]" },
  { tag: "Lead capture", title: "Every visitor counts", body: "[Forms, booking and calls to action placed where people decide.]" },
  { tag: "Email & follow-up", title: "No lead goes cold", body: "[Automatic replies and nurture emails connected to every form.]" },
];

const TECH = [
  ["Framework", "[e.g. Next.js]"],
  ["Content editing", "[e.g. CMS name]"],
  ["Analytics", "[e.g. Google Analytics 4]"],
  ["Forms & CRM", "[e.g. CRM integration]"],
  ["Performance", "[Page speed score]"],
  ["Accessibility", "[Standard met, e.g. WCAG 2.2 AA]"],
];

const HOSTING = [
  ["Host", "[Hosting provider]"],
  ["Global delivery", "[CDN]"],
  ["Uptime target", "[X%]"],
  ["Domain & email", "[What’s included]"],
  ["Maintenance", "[Monthly plan or included]"],
];

const SECURITY = [
  "SSL certificate (HTTPS) on every page",
  "Automatic backups · [how often]",
  "Spam and bot protection on forms",
  "Software and security updates · [who handles them]",
  "Privacy policy and cookie consent · [regions covered]",
];

const SUB = [
  ["#preview", "Live preview"],
  ["#marketing", "Marketing"],
  ["#technology", "Technology"],
  ["#hosting", "Hosting"],
  ["#security", "Security"],
];

export default async function WorkDetail({ params }: Params) {
  const i = find((await params).demo);
  if (i < 0) notFound();
  const demo = DEMOS[i];
  const next = DEMOS[(i + 1) % DEMOS.length];
  // A real demo doesn't link on to a demo that is still a placeholder.
  const showNext = Boolean(next.name) || !demo.name;
  const marketing = MARKETING.map((m, j) => ({ ...m, body: demo.marketing?.[j] ?? m.body }));
  const hosting = demo.hosting ?? HOSTING;
  const security = demo.security ?? SECURITY;

  return (
    <>
      <main id="main">
        {/* HERO */}
        <section id="overview" className="flex flex-col gap-[clamp(48px,6vw,88px)] px-gutter pt-6 pb-16">
          <SiteNav current="work" />
          <div className="flex flex-col gap-8">
            <Link href={routes.work} className="mono self-start text-indigo-300">
              ← All websites
            </Link>
            <div className="flex flex-wrap items-end justify-between gap-12">
              <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-6">
                <span className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-teal" />
                  Available · {demo.type}
                </span>
                {demo.concept && <span className="mono self-start rounded-full border border-indigo-300/50 px-3 py-1.5 text-indigo-300">Sample brand</span>}
                <h1 className="disp text-[clamp(52px,7vw,104px)] leading-[.95]">{demoName(demo)}</h1>
                <p className="m-0 max-w-[620px] text-[20px] leading-8 text-indigo-300">
                  {demo.oneLine ??
                    "[One line on who this website is for and what it’s built to do, e.g. turn local visitors into booked appointments.]"}
                </p>
                {demo.concept && <p className="m-0 max-w-[620px] text-[14px] leading-[22px] text-indigo-300">Shown with a sample brand and content. Your version uses your name, content and domain.</p>}
              </div>
              <div className="flex min-w-0 flex-[0_1_360px] flex-col gap-5 rounded-3xl border border-indigo-800 bg-panel p-7">
                {!demo.offer && <span className="mono text-indigo-300">Make it yours from</span>}
                <span className="disp text-[44px] leading-[46px] font-semibold tracking-[-.03em]">
                  {demo.offer?.title ?? "[YOUR PRICE]"}
                </span>
                <span className="text-[14px] leading-[22px] text-indigo-300">
                  {demo.offer?.note ?? "Your brand, content and domain · Live in [timeframe]"}
                </span>
                <Btn href={routes.contact} className="justify-center">
                  Make it yours
                </Btn>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION SUB-NAV */}
        <nav className="wd-sub" aria-label="On this page">
          <div className="flex min-h-14 items-center gap-8">
            {SUB.map(([href, label]) => (
              <a key={href} className="sub" href={href}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        {/* LIVE PREVIEW */}
        <section id="preview" className="wd-anchor flex flex-col items-center gap-8 px-gutter py-[clamp(64px,8vw,112px)]">
          <DevicePreview
            host={demo.host ?? "[website-name].gmaxdigital.com"}
            openHref={demo.liveUrl ?? demoHref(demo)}
            liveUrl={demo.liveUrl}
            poster={demo.desktopShot}
            title={demo.name ? `${demo.name} live website` : undefined}
          />
        </section>

        <ImPan
          label="Every page, side by side."
          fit={Boolean(demo.pages?.length)}
          strip={
            demo.pages?.length ? (
              <PageStrip host={demo.host ?? ""} pages={demo.pages} name={demoName(demo)} />
            ) : (
              <ImPh
                label="Site strip · every page of this website laid out side by side"
                note="Extra wide, about 4800 × 1200. Pans slowly sideways as you scroll past."
              />
            )
          }
        >
          <span className="mono text-teal">The full site</span>
          <span className="disp">Every page, side by side.</span>
        </ImPan>

        {/* MARKETING */}
        <section id="marketing" className="wd-anchor flex flex-col gap-16 bg-canvas px-gutter py-section text-deep">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-[1_1_560px] flex-col gap-6">
              <span className="mono text-indigo-600">01 · Marketing</span>
              <h2 className="disp max-w-[760px] text-[clamp(34px,3.9vw,56px)] leading-[1.02] font-semibold tracking-[-.03em]">
                Built to bring in leads, not just look good.
              </h2>
            </div>
            <p className="m-0 flex-[0_1_400px] text-[18px] leading-7 text-body">
              The marketing strategies this website is ready for from day one.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-6">
            {marketing.map((m) => (
              <article key={m.tag} className="flex flex-col gap-3 rounded-3xl border border-line bg-fill p-8">
                <span className="mono text-indigo-600">{m.tag}</span>
                <h3 className="disp text-[24px] leading-7 font-medium tracking-[-.02em]">{m.title}</h3>
                <p className="m-0 leading-6 text-body">{m.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section id="technology" className="wd-anchor flex flex-wrap gap-[clamp(48px,6vw,96px)] px-gutter py-section">
          <div className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <span className="mono text-teal">02 · Technology</span>
            <h2 className="disp text-[clamp(34px,3.9vw,56px)] leading-[1.02] font-semibold tracking-[-.03em]">What it’s built with.</h2>
            <p className="m-0 leading-6 text-indigo-300">Modern, fast and easy for you to update.</p>
          </div>
          <dl className="m-0 grid min-w-0 flex-[999_1_560px] grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-12">
            {(demo.tech ?? TECH).map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1.5 border-t border-indigo-800 py-6">
                <dt className="mono text-indigo-300">{k}</dt>
                <dd className="m-0 text-[20px] leading-7">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* HOSTING + SECURITY */}
        <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] gap-6 bg-canvas px-gutter py-section text-deep">
          <article id="hosting" className="wd-anchor flex flex-col gap-7 rounded-3xl border border-line bg-fill p-[clamp(28px,3.4vw,48px)]">
            <div className="flex flex-col gap-4">
              <span className="mono text-indigo-600">03 · Hosting</span>
              <h2 className="disp text-[clamp(30px,3vw,44px)] leading-[1.05] font-semibold tracking-[-.03em]">
                Fast, reliable and looked after.
              </h2>
            </div>
            <ul className="m-0 flex list-none flex-col p-0">
              {hosting.map(([k, v], j) => (
                <li
                  key={k}
                  className={`flex justify-between gap-4 border-t border-line py-4 ${j === hosting.length - 1 ? "border-b" : ""}`}
                >
                  <span className="shrink-0 text-body">{k}</span>
                  <span className="text-right">{v}</span>
                </li>
              ))}
            </ul>
          </article>
          <article id="security" className="wd-anchor flex flex-col gap-7 rounded-3xl bg-ink p-[clamp(28px,3.4vw,48px)] text-canvas">
            <div className="flex flex-col gap-4">
              <span className="mono text-teal">04 · Security</span>
              <h2 className="disp text-[clamp(30px,3vw,44px)] leading-[1.05] font-semibold tracking-[-.03em]">Protected from day one.</h2>
            </div>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {security.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="mt-[3px] flex-none">
                    <path d="M4 9.5l3 3 7-7" stroke="#2ED8C3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* CTA + NEXT */}
        <section className="flex flex-col gap-16 px-gutter pt-section pb-16">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 className="disp max-w-[820px] flex-[1_1_560px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]">
              Like this one? Let’s make it yours.
            </h2>
            <div className="flex flex-wrap gap-4">
              <Btn href={routes.contact}>Make it yours</Btn>
              <Btn href={routes.contact} variant="ghost">
                Book a call
              </Btn>
            </div>
          </div>
          {showNext && (
            <Link
              href={demoHref(next)}
              className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-indigo-800 bg-panel p-10 text-canvas"
            >
              <div className="flex flex-col gap-3">
                <span className="mono text-teal">Next website</span>
                <span className="disp text-[clamp(32px,3.6vw,52px)] leading-none font-semibold tracking-[-.03em]">
                  {next.name ?? `[Next website name · ${next.n}]`}
                </span>
              </div>
              <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-ink">
                <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          )}
        </section>
      </main>

      <SiteFooter compact />
    </>
  );
}
