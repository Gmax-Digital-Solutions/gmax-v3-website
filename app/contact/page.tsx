import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Arrow } from "@/components/site/Arrow";
import { MaskedHeadline } from "@/components/site/MaskedHeadline";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { ImZoom } from "@/components/immersive/ImZoom";
import { BriefForm, BriefFromLink } from "@/components/contact/BriefForm";
import { ContactHeader, CopyEmail } from "@/components/contact/ContactParts";
import { routes } from "@/lib/links";
import "@/components/contact/contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your business in one sentence. We’ll turn your answers into a project brief and reply within 24 hours.",
};

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
const EMAIL = "hello@gmaxdigitals.com";

export default function Contact() {
  return (
    <>
      <main id="main">
        <ContactHeader
          media={
            <>
              {/* Decorative mood image (AI-generated man): empty alt, never describe him as a client or team member. */}
              <Image src="/images/contact-hero.jpg" alt="" fill priority quality={90} sizes="100vw" className="object-cover object-[70%_center]" />
              {/* the headline covers the full width on phones */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 md:hidden" style={{ background: "rgba(9,10,19,.55)" }} />
            </>
          }
        >
          <SiteNav current="contact" delay={200} />
          <div className="flex max-w-[960px] flex-col gap-5 pt-[120px]">
            <span className="mono text-teal" data-load="" style={d(350)}>
              Contact · Start your engine
            </span>
            <MaskedHeadline
              className="text-[clamp(52px,7.4vw,112px)] leading-[.95]"
              style={{ ["--w0" as string]: "450ms" }}
              words={["Tell", "us", "about", "it", "in", "one", "sentence."]}
            />
            <p className="m-0 max-w-[560px] text-[18px] leading-7 text-indigo-300" data-load="" style={d(1000)}>
              Fill in the blanks below. We’ll turn your answers into a project brief, and you’ll see it build as you type.
            </p>
          </div>
        </ContactHeader>

        <section
          className="flex flex-col gap-[clamp(48px,6vw,88px)] px-gutter pt-[clamp(64px,8vw,120px)] pb-[clamp(80px,9vw,128px)]"
          aria-label="Your project brief form"
        >
          <Suspense fallback={<BriefForm />}>
            <BriefFromLink />
          </Suspense>
        </section>

        {/* REPLY-TIME PROMISE */}
        <div className="px-gutter">
          <div
            className="flex flex-wrap items-center justify-center gap-3.5 rounded-full border border-dashed border-indigo px-6 py-5 text-indigo-300"
            data-reveal=""
          >
            <span className="live-dot" />
            <span className="mono">We typically reply within 24 hours</span>
          </div>
        </div>

        {/* RATHER TALK? */}
        <section className="px-gutter pt-4 pb-section" aria-label="Other ways to reach us">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
            <div className="talk flex flex-col gap-5 rounded-3xl border border-indigo-800 bg-panel p-8" data-reveal="">
              <span className="mono text-link">Rather email?</span>
              <span className="disp text-[26px] leading-[30px] font-medium tracking-[-.02em] break-words">{EMAIL}</span>
              <CopyEmail email={EMAIL} />
            </div>
            <Link
              className="talk flex flex-col justify-between gap-5 rounded-3xl bg-indigo p-8 text-white hover:text-white"
              href={routes.booking}
              data-reveal=""
              style={d(80)}
            >
              <span className="mono text-[#E9EDFF]">Rather talk?</span>
              <span className="disp text-[26px] leading-[30px] font-medium tracking-[-.02em]">Book a 20-minute call</span>
              <span className="inline-flex items-center gap-2.5 text-[15px]">
                Pick a time that suits you <Arrow />
              </span>
            </Link>
            <div className="talk flex flex-col gap-5 rounded-3xl border border-indigo-800 bg-panel p-8" data-reveal="" style={d(160)}>
              <span className="mono text-link">How fast we reply</span>
              <span className="disp text-[26px] leading-[30px] font-medium tracking-[-.02em]">Within one working day</span>
              <span className="text-[15px] leading-[22px] text-indigo-300">Every brief is read by a person, not a bot.</span>
            </div>
          </div>
        </section>

        <ImZoom
          label="Let’s talk"
          words={["Let’s", "talk."]}
          caption="Every project starts with a conversation."
          background="radial-gradient(80% 90% at 50% 40%,rgba(46,216,195,.3) 0%,rgba(37,39,110,.55) 45%,#12131D 85%)"
        >
          <Image src="/images/photos/scene-coffee-call.jpg" alt="Latte beside an open laptop on a wooden table" fill quality={90} sizes="100vw" className="object-cover" />
        </ImZoom>
      </main>

      <SiteFooter compact />
    </>
  );
}
