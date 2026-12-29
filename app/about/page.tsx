import type { Metadata } from "next";
import Image from "next/image";
import { Btn } from "@/components/site/Btn";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImIris } from "@/components/immersive/ImIris";
import { ImPan } from "@/components/immersive/ImPan";
import { ImPh } from "@/components/immersive/ImPh";
import { AboutHeroMedia, Mission, Niches } from "@/components/about/AboutParts";
import { routes } from "@/lib/links";
import "@/components/about/about.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Gmax Digital is a web development and lead generation agency for small and medium-sized businesses in Florida. We build websites that bring in revenue, then keep improving them with data and AI.",
};

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
const h2 = "disp text-[clamp(40px,4.6vw,68px)] leading-[.98] font-semibold tracking-[-.035em]";

const FACTS = [
  ["Who we serve", "Small and medium-sized businesses in Florida"],
  ["What we build", "Websites and the lead engine behind them"],
  ["Our promise", "Results we agree on, or we keep working for free"],
];

const DIFFERENT = [
  {
    title: "We diagnose the business, not just the marketing",
    body: "Before we touch your website, we research your market, your customers and how your business actually makes money. Often the real problem isn’t the ads. It’s the offer, the follow-up or the price.",
  },
  {
    title: "We only take on work we can stand behind",
    body: "If our research shows we can’t move your numbers, we tell you, and we don’t take the job. That’s why we can put a guarantee on the results.",
  },
  {
    title: "Your website is our starting point",
    body: "The site is just the engine. Our goal is for it to bring in at least half of your annual revenue, through lead generation, fast follow-up and constant improvement.",
  },
  {
    title: "AI gets you there faster",
    body: "We use AI tools to research, build and test faster than a traditional agency, so you see results sooner. People still make every decision that matters.",
  },
];

const FIT_YES = [
  "You sell something worth real money to each customer.",
  "You want your website to bring in revenue, not just look nice.",
  "You’ll answer quickly when new leads come in.",
  "You want a partner who tells you the truth, even when it’s not what you hoped.",
];
const FIT_NO = [
  "You want the cheapest website you can find.",
  "You want a site, but no plan to win customers with it.",
  "You’re not ready to follow up with the leads we send.",
  "You expect results overnight with no input from you.",
];

const TEAM = [
  ["Nyuykisamo (Billy) Lamfih", "Founder · Strategy & growth"],
  ["[Team member]", "[Role]"],
  ["[Team member]", "[Role]"],
];

const Tick = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Cross = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function About() {
  return (
    <>
      <main id="main">
        {/* HERO */}
        <section className="flex flex-col gap-[clamp(56px,7vw,112px)] px-gutter pt-6 pb-24">
          <SiteNav current="about" />
          <div className="flex flex-wrap items-end justify-between gap-12">
            <div className="flex max-w-[1040px] min-w-0 flex-[1_1_640px] flex-col gap-8">
              <span
                className="mono inline-flex items-center gap-2 self-start rounded-full border border-indigo-800 py-2 pr-4 pl-3 text-indigo-300"
                data-load=""
                style={d(150)}
              >
                <span className="h-2 w-2 rounded-full bg-teal" />
                About Gmax · Florida
              </span>
              <MaskedHeadline
                className="text-[clamp(52px,7.4vw,112px)] leading-[.95]"
                style={{ ["--w0" as string]: "450ms" }}
                words={["We", "build", "the", "engine", "behind", "your", "growth."]}
              />
            </div>
            <p className="m-0 min-w-0 flex-[0_1_400px] text-[20px] leading-8 text-indigo-300" data-load="" style={d(900)}>
              Gmax Digital is a web development and lead generation agency for small and medium-sized businesses in Florida. We build websites
              that bring in revenue, then keep improving them with data and AI.
            </p>
          </div>
          <dl className="facts m-0" data-load="" style={d(1050)}>
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt className="mono text-body">{k}</dt>
                <dd className="m-0">
                  <b>{v}</b>
                </dd>
              </div>
            ))}
          </dl>
          <AboutHeroMedia>
            <div
              className="ph hero-clip relative h-[clamp(320px,40vw,600px)] overflow-hidden border-indigo-800"
              data-cursor="view"
              data-cursor-label="Florida"
            >
              <Image
                src="/images/about/about-hero.jpg"
                alt="A Miami art deco restaurant at night, with diners outside under teal umbrellas."
                fill
                priority
                quality={90}
                sizes="100vw"
                className="object-cover object-[62%_70%]"
              />
              <div className="hero-scrim" aria-hidden="true" />
              {/* The delays let .hero-clip open first (about.css) */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-[clamp(12px,1.6vw,24px)] px-[clamp(24px,6vw,96px)] pb-[clamp(24px,6vw,96px)] text-left">
                <span
                  className="inline-flex items-center gap-3 font-mono text-[clamp(12px,1.1vw,16px)] leading-[1.5] font-medium tracking-[.14em] text-indigo-300 uppercase"
                  data-reveal=""
                  style={d(1200)}
                >
                  <span className="h-2.5 w-2.5 flex-none rounded-full bg-teal" aria-hidden="true" />
                  Made in Florida · For Florida
                </span>
                <p
                  className="m-0 max-w-[20ch] font-display text-[clamp(28px,4.2vw,68px)] leading-[1.05] font-semibold tracking-[-.03em] text-balance text-canvas"
                  data-reveal=""
                  style={d(1300)}
                >
                  Built for the businesses that keep Florida running.
                </p>
                <p className="m-0 max-w-[36ch] text-[clamp(15px,1.4vw,22px)] leading-[1.45] text-indigo-300" data-reveal="" style={d(1400)}>
                  Websites that bring in customers, and the follow-up that turns them into revenue.
                </p>
              </div>
            </div>
          </AboutHeroMedia>
        </section>

        {/* OUR STORY */}
        <section className="relative bg-canvas px-gutter py-section text-deep">
          {/* On Canvas rather than Ink, where Body text is too dark to read */}
          <p className="absolute top-6 right-gutter m-0 text-[12px] leading-[18px] text-body">Hero photo: Sunira Moses on Unsplash</p>
          <div className="flex flex-wrap items-start gap-[clamp(48px,6vw,120px)]">
            <div className="pin-side flex max-w-[420px] flex-[1_1_320px] flex-col gap-6">
              <span className="mono text-indigo-600" data-reveal="">
                Our story
              </span>
              <h2 className={h2} data-reveal="" style={d(100)}>
                Why we started Gmax.
              </h2>
            </div>
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-8">
              <p className="story-p" data-reveal="">
                A business’s website should be its best salesperson. It’s open around the clock and reaches people your shop, office or sales team
                never could. It should bring in more revenue than your physical location.
              </p>
              <p className="story-p" data-reveal="">
                For most small and medium-sized businesses, it doesn’t. The website itself is rarely the problem. The marketing behind it is: no
                clear strategy, no steady flow of the right visitors, and no system for turning them into customers.
              </p>
              <p
                className="disp mt-4 mb-0 border-t border-line pt-8 text-[clamp(32px,3.4vw,48px)] leading-[1.05] font-semibold tracking-[-.03em]"
                data-reveal=""
              >
                We started Gmax Digital <span className="text-indigo">to fix that.</span>
              </p>
            </div>
          </div>
        </section>

        <ImIris
          label="Behind the work"
          background="radial-gradient(80% 90% at 50% 40%,rgba(46,216,195,.3) 0%,rgba(37,39,110,.55) 45%,#12131D 85%)"
          media={
            <ImPh
              label="Candid photo · the founder or team at work, natural light"
              note="Full-bleed, about 2400 × 1350. Opens from a small circle to the full screen as you scroll."
            />
          }
        >
          <span className="mono text-teal" data-reveal="">
            Behind the work
          </span>
          <p
            className="disp m-0 max-w-[640px] text-[clamp(28px,3vw,44px)] leading-[1.08] font-semibold tracking-[-.03em] text-canvas [text-shadow:0_8px_40px_rgba(9,10,19,.6)]"
            data-reveal=""
            style={d(100)}
          >
            Every project starts with a conversation, not a template.
          </p>
        </ImIris>

        {/* FOUNDER NOTE */}
        <section className="bg-canvas px-gutter py-section text-deep">
          <div className="fn">
            <div className="fn-vid" data-reveal="" data-cursor="view" data-cursor-label="Play">
              <div className="ph">
                <span className="mono">60-second intro video · the founder, to camera</span>
                <span className="max-w-[260px] text-[13px] leading-5 opacity-80">Vertical 4:5. Or a portrait photo if you’d rather not film.</span>
              </div>
              <span className="fn-play" aria-hidden="true">
                <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                  <path d="M3 2.5v19L20 12 3 2.5z" fill="currentColor" />
                </svg>
              </span>
            </div>
            <div className="flex flex-col gap-7">
              <span className="mono text-indigo-600" data-reveal="">
                A note from our founder
              </span>
              <div className="fn-letter" data-reveal="" style={d(100)}>
                <p>
                  I started Gmax because I kept seeing good businesses with websites that did nothing for them. The owners had paid for a nice
                  design, and the phone still wasn’t ringing.
                </p>
                <p>
                  A website should be your best salesperson. So we don’t just build one and walk away. We find what’s really holding your business
                  back, fix it, and keep improving until the numbers move.
                </p>
                <p>If we don’t deliver what we promised, we keep working for free until we do. That’s my promise to you.</p>
              </div>
              <div className="flex flex-wrap items-center gap-6" data-reveal="" style={d(200)}>
                <span className="fn-sig">
                  <span className="mono">Signature · transparent PNG</span>
                </span>
                <span className="flex flex-col gap-1">
                  <strong className="font-medium">Nyuykisamo (Billy) Lamfih</strong>
                  <span className="mono text-body">Founder, Gmax Digital</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <Mission>
          <p className="relative m-0 max-w-[560px] border-l-2 border-teal pl-5 leading-6 text-indigo-300" data-reveal="">
            The exact target is agreed with you and written into your plan before we start, so you always know what “delivered” means.
          </p>
        </Mission>

        {/* WHAT MAKES US DIFFERENT */}
        <section className="flex flex-col gap-16 bg-canvas px-gutter py-section text-deep">
          <div className="flex min-w-0 flex-col gap-6">
            <span className="mono text-indigo-600" data-reveal="">
              What makes us different
            </span>
            <h2 className={`${h2} max-w-[900px]`} data-reveal="" style={d(100)}>
              Four things we do that most agencies don’t.
            </h2>
          </div>
          <div className="df-list">
            {DIFFERENT.map((r, i) => (
              <article key={r.title} className="df-row" data-reveal="" style={d(i * 90)}>
                <span className="mono df-n">0{i + 1}</span>
                <h3 className="disp df-t">{r.title}</h3>
                <p className="df-b">{r.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FIT / NOT A FIT */}
        <section className="flex flex-col gap-14 px-gutter py-section">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-6">
              <span className="mono text-teal" data-reveal="">
                Honest fit
              </span>
              <h2 className={`${h2} max-w-[820px]`} data-reveal="" style={d(100)}>
                We’re not for everyone. That’s the point.
              </h2>
            </div>
            <p className="m-0 flex-[0_1_380px] text-[18px] leading-7 text-indigo-300" data-reveal="" style={d(200)}>
              We only take work we can stand behind, so we’re upfront about who we help best.
            </p>
          </div>
          <div className="fit">
            <div className="fit-col fit-yes bg-canvas text-deep" data-reveal="">
              <h3 className="mono pb-2 text-indigo-600">We’re a great fit if</h3>
              <ul className="m-0 list-none p-0">
                {FIT_YES.map((t) => (
                  <li key={t} className="fit-row border-line">
                    <span className="fit-ic bg-teal text-ink">
                      <Tick />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fit-col fit-no border border-indigo-800 bg-deep text-canvas" data-reveal="" style={d(120)}>
              <h3 className="mono pb-2 text-indigo-300">We’re not the right fit if</h3>
              <ul className="m-0 list-none p-0">
                {FIT_NO.map((t) => (
                  <li key={t} className="fit-row border-indigo-800">
                    <span className="fit-ic border border-indigo-800 bg-panel text-indigo-300">
                      <Cross />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* WHO WE HELP (the only place with industry language) */}
        <section className="flex flex-col gap-12 px-gutter py-section">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-6">
              <span className="mono text-teal" data-reveal="">
                Who we help · Florida
              </span>
              <h2 className={`${h2} max-w-[940px]`} data-reveal="" style={d(100)}>
                Built for industries where every lead is worth <span className="text-teal">thousands.</span>
              </h2>
            </div>
            <p className="m-0 flex-[0_1_420px] text-[18px] leading-7 text-indigo-300" data-reveal="" style={d(200)}>
              We work with small and medium-sized businesses across Florida. We put a smile on their balance sheets and turn their charts green, by
              making their websites a steady source of high-value leads.
            </p>
          </div>
          <Niches />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-indigo-800 bg-deep px-10 py-8" data-reveal="">
            <p className="m-0 max-w-[720px] text-[18px] leading-7 text-line">
              Not in one of these industries? If you’re a Florida business that wins customers through its website, we’d still like to hear from
              you.
            </p>
            <Btn href={routes.contact} arrow>
              Book a call
            </Btn>
          </div>
        </section>

        <ImPan
          label="Across Florida"
          strip={
            <Image
              src="/images/photos/about-florida-panorama.jpg"
              alt="Aerial view of Miami Beach and the city skyline at dusk"
              fill
              quality={90}
              sizes="200vw"
              className="object-cover"
            />
          }
        >
          <span className="mono text-teal">Where we work</span>
          <span className="disp">Across Florida.</span>
        </ImPan>

        {/* TEAM */}
        <section className="flex flex-col gap-16 bg-canvas px-gutter py-section text-deep">
          <div className="flex flex-col gap-6">
            <span className="mono text-indigo-600" data-reveal="">
              The team
            </span>
            <h2 className={h2} data-reveal="" style={d(100)}>
              The people behind the engine.
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
            {TEAM.map(([name, role], i) => (
              <article key={i} className="tm flex flex-col gap-4" data-reveal="" style={d(i * 90)}>
                <div className="ph aspect-[4/5] border-line bg-fill text-indigo-600">
                  <span className="mono">Portrait</span>
                </div>
                <h3 className="disp text-[24px] leading-7 font-medium tracking-[-.02em]">{name}</h3>
                <span className="mono text-body">{role}</span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter
        closing={
          <>
            <h2 className="disp max-w-[760px] text-[clamp(40px,5vw,72px)] leading-none tracking-[-.03em]" data-reveal="">
              Ready to turn your website into a revenue engine?
            </h2>
            <div className="flex flex-wrap gap-4" data-reveal="" style={d(120)}>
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
