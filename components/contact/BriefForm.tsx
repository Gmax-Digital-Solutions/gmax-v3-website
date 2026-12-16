"use client";

import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendBrief } from "@/app/contact/actions";
import { Roll } from "@/components/site/Roll";
import { Arrow } from "@/components/site/Arrow";
import { BUDGETS, NEEDS, LIMITS, emailOk, listJoin, missingFields, type BriefState } from "@/lib/brief";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

/** Width of a blank in `ch`, from its text or placeholder (5–28). */
const w = (v: string, ph: string) => `${Math.min(Math.max((v || ph).length + 1, 5), 28)}ch`;

type TurnstileApi = { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void };

/** Cloudflare Turnstile widget (only when a site key is configured). Adds "cf-turnstile-response" to the form. */
function Turnstile() {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
    if (!box.current || !api) return;
    const id = api.render(box.current, { sitekey: SITE_KEY, theme: "dark", size: "flexible" });
    return () => api.remove(id);
  }, [ready]);
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      />
      <div ref={box} className="min-h-[65px]" />
    </>
  );
}

/** Reads ?business= (or ?company=) and ?source= (e.g. from Home's free site preview) and prefills the brief. */
export function BriefFromLink() {
  const q = useSearchParams();
  const company = (q.get("business") ?? q.get("company") ?? "").slice(0, LIMITS.company);
  const source = (q.get("source") ?? "").slice(0, LIMITS.source);
  return <BriefForm key={`${company}|${source}`} company={company} source={source} />;
}

/** Fill-in-the-blanks brief on the left, the live project brief on the right; the brief sends through a server action. */
export function BriefForm({ company: company0 = "", source = "" }: { company?: string; source?: string }) {
  const [state, formAction, pending] = useActionState<BriefState, FormData>(sendBrief, null);
  const [dismissed, setDismissed] = useState<BriefState>(null);
  const [name, setName] = useState("");
  const [company, setCompany] = useState(company0);
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [need, setNeed] = useState("");
  const [budget, setBudget] = useState("");
  const [touched, setTouched] = useState(false);
  const [tried, setTried] = useState(false);
  const thanks = useRef<HTMLParagraphElement>(null);

  // Sent = the latest server answer is a success the visitor hasn't cleared with "Write another brief".
  const sent = !!state?.ok && state !== dismissed;
  const serverError = state && !state.ok && state !== dismissed ? state.error : "";

  useEffect(() => {
    if (sent) thanks.current?.focus();
  }, [sent]);

  const ok = emailOk(email);
  const missing = missingFields({ name, email, need });
  const filled = [name.trim(), company.trim(), need, budget, ok ? email : "", goal.trim()].filter(Boolean).length;
  const errorText =
    tried && missing.length
      ? `Almost there. Please add ${listJoin(missing)}.`
      : touched && email && !ok
        ? "That email doesn’t look right yet."
        : serverError;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    if (pending || missing.length) {
      e.preventDefault();
      setTried(true);
    }
  };

  const reset = () => {
    setDismissed(state);
    setName("");
    setCompany("");
    setEmail("");
    setGoal("");
    setNeed("");
    setBudget("");
    setTouched(false);
    setTried(false);
  };

  const rows: [string, string][] = [
    ["Client", name.trim()],
    ["Company", company.trim()],
    ["Needs", need],
    ["Budget", budget],
    ["Reply to", ok ? email : ""],
    ["90-day goal", goal.trim()],
  ];

  const chips = (opts: readonly string[], value: string, set: (v: string) => void, label: string) => (
    <span className="chips" role="group" aria-label={label}>
      {opts.map((o) => (
        <button key={o} type="button" className="chip" aria-pressed={value === o} onClick={() => set(value === o ? "" : o)}>
          {o}
        </button>
      ))}
    </span>
  );

  return (
    <div className="flex flex-wrap items-start gap-[clamp(40px,5vw,80px)]">
      {/* LEFT: the sentence form, or the thank-you */}
      <div className="min-w-0 flex-[999_1_560px]" data-reveal="">
        {!sent ? (
          <form id="brief-form" action={formAction} onSubmit={submit} noValidate className="flex flex-col gap-3">
            <p className="mad">
              Hi Gmax, I’m
              <label className="sr-only" htmlFor="f-name">
                Your name
              </label>
              <input
                id="f-name"
                name="name"
                className="blank"
                type="text"
                autoComplete="name"
                placeholder="your name"
                maxLength={LIMITS.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: w(name, "your name") }}
              />{" "}
              from
              <label className="sr-only" htmlFor="f-co">
                Your company
              </label>
              <input
                id="f-co"
                name="company"
                className="blank"
                type="text"
                autoComplete="organization"
                placeholder="your company"
                maxLength={LIMITS.company}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                style={{ width: w(company, "your company") }}
              />
              .
            </p>
            <p className="mad">We need {chips(NEEDS, need, setNeed, "What you need")}</p>
            <p className="mad">and our budget is about {chips(BUDGETS, budget, setBudget, "Budget")}.</p>
            <p className="mad">
              You can reach me at
              <label className="sr-only" htmlFor="f-email">
                Your email
              </label>
              <input
                id="f-email"
                name="email"
                className="blank"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                maxLength={LIMITS.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched(true)}
                aria-invalid={(touched || tried) && !ok}
                aria-describedby="f-errors"
                style={{ width: w(email, "you@company.com") }}
              />
              .
            </p>
            <p className="mad">
              <span className="dim">In 90 days, success looks like</span>
              <label className="sr-only" htmlFor="f-goal">
                What success looks like in 90 days
              </label>
              <input
                id="f-goal"
                name="goal"
                className="blank"
                type="text"
                placeholder="twice the leads we get today"
                maxLength={LIMITS.goal}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                style={{ width: w(goal, "twice the leads we get today") }}
              />
              .
            </p>
            <input type="hidden" name="need" value={need} />
            <input type="hidden" name="budget" value={budget} />
            <input type="hidden" name="source" value={source} />
            {/* Honeypot for bots: hidden from people and screen readers. */}
            <div className="hp" aria-hidden="true">
              <label>
                Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {SITE_KEY && <Turnstile />}
            <div id="f-errors" role="alert" className="min-h-6 text-[15px] leading-[22px] text-error">
              {errorText}
            </div>
            <span className="mono text-link">The last two are optional · Press Tab to move between blanks</span>
          </form>
        ) : (
          <div className="rise flex flex-col gap-8" role="status">
            <p ref={thanks} tabIndex={-1} className="mad text-[clamp(36px,4.4vw,64px)] leading-[1.1] outline-none">
              Thanks, {name.trim().split(" ")[0] || "there"}. Your brief is on its way to us.
            </p>
            <div className="flex flex-col">
              {[
                ["Today", "We read your brief and look at your current website."],
                ["Next", "We reply within one working day to book a short call."],
                ["Then", "You get a clear plan and proposal for your revenue engine."],
              ].map(([k, v], i) => (
                <div key={k} className={`flex gap-5 border-t border-indigo-800 py-5 ${i === 2 ? "border-b" : ""}`}>
                  <span className="mono w-[72px] flex-none text-teal">{k}</span>
                  <span className="text-[18px] leading-7">{v}</span>
                </div>
              ))}
            </div>
            <button type="button" className="chip self-start" onClick={reset}>
              Write another brief
            </button>
          </div>
        )}
      </div>

      {/* RIGHT: live project brief */}
      <aside className="brief" aria-label="Your project brief" data-reveal="" style={{ ["--d" as string]: "150ms" }}>
        <div aria-hidden="true" className="blob -top-10 -right-10 h-[280px] w-[280px] bg-indigo opacity-35" />
        <div aria-hidden="true" className="blob bottom-10 -left-[50px] h-[220px] w-[220px] bg-teal opacity-[.22] [animation-delay:-7s]" />
        <div className="brief-card">
          <div className="flex items-center justify-between gap-3 pb-5">
            <span className="mono text-canvas">Project brief</span>
            <span className="mono text-link">{sent ? "Sent" : filled ? "Drafting…" : "Empty"}</span>
          </div>
          <div className="h-1 overflow-hidden rounded-sm bg-panel" aria-hidden="true">
            <div className="brief-bar" style={{ transform: `scaleX(${filled / 6})` }} />
          </div>
          <span className="mono block pt-2.5 pb-2 text-link">{filled} of 6 answered</span>
          <dl className="m-0">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-t border-panel py-3.5">
                <dt className="mono flex-none text-link">{k}</dt>
                <dd className={`m-0 min-w-0 text-right leading-6 break-words ${v ? "text-canvas" : "text-body"}`}>{v || "—"}</dd>
              </div>
            ))}
          </dl>
          {!sent && (
            <div className="pt-6">
              <button
                type="submit"
                form="brief-form"
                className="send"
                data-magnetic=""
                aria-disabled={missing.length > 0 || pending}
                aria-busy={pending}
              >
                <Roll>{pending ? "Sending…" : "Send my brief"}</Roll> <Arrow />
              </button>
              <p className="mt-3 mb-0 text-[13px] leading-5 text-link">
                {missing.length ? `To send, add ${listJoin(missing)}.` : "Ready when you are."}
              </p>
            </div>
          )}
          {sent && (
            <div className="stamp" aria-hidden="true">
              RECEIVED
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
