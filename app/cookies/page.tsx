import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/legal/CookieSettingsButton";
import { Fill, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { routes } from "@/lib/links";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "The cookies and browser storage gmaxdigitals.com uses, why, and how to change your choice at any time.",
};

const EMAIL = "hello@gmaxdigitals.com";

/*
 * Keep this table in step with the code. When an analytics tool goes live, check its cookie names and lifetimes in
 * its own docs, remove "when switched on" for it, and load it only after hasAnalyticsConsent() (lib/consent.ts).
 */
const ESSENTIAL = [
  { name: "gx-consent", by: "GMAX", purpose: "Remembers your cookie choice so we don’t ask on every page.", kept: "Until you clear it" },
  { name: "gx-sound", by: "GMAX", purpose: "Remembers whether you turned link sounds on or off.", kept: "Until you clear it" },
  {
    name: "Cloudflare Turnstile",
    by: "Cloudflare",
    purpose: "Checks that our contact form is sent by a person, not a bot. Runs on the Contact page only.",
    kept: "Short-lived, for the check itself",
  },
];

const ANALYTICS = [
  { name: "_ga, _ga_*", by: "Google Analytics", purpose: "Counts visits and tells apart new and returning visitors.", kept: "Up to 2 years" },
  { name: "_clck, _clsk", by: "Microsoft Clarity", purpose: "Heatmaps and session recordings, with what you type in forms masked.", kept: "1 year / 1 day" },
  { name: "ph_*_posthog", by: "PostHog", purpose: "Shows how visitors move through the site.", kept: "Up to 1 year" },
];

function CookieTable({ rows, label }: { rows: typeof ESSENTIAL; label: string }) {
  return (
    <div className="legal-table" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Set by</th>
            <th scope="col">What it does</th>
            <th scope="col">How long</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>
                <code>{r.name}</code>
              </td>
              <td>{r.by}</td>
              <td>{r.purpose}</td>
              <td>{r.kept}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Cookies() {
  return (
    <LegalPage
      eyebrow="Legal · Cookies"
      title="Cookie Policy"
      updated={<Fill>launch date</Fill>}
      intro={
        <>
          <p>
            This policy explains the cookies and similar browser storage used on gmaxdigitals.com, run by Nyuykisamo Lamfih, trading as
            Gmax Digital Solutions (“GMAX”).
          </p>
          <p>
            Short version: we only use what the site needs to work, plus analytics if you say yes. We never use advertising cookies.
          </p>
        </>
      }
    >
      <LegalSection n="01" id="what-are-cookies" title="What cookies are">
        <p>
          Cookies are small files a website saves in your browser. Some sites use similar tools, such as local storage, that work the same
          way. In this policy, “cookies” covers both.
        </p>
      </LegalSection>

      <LegalSection n="02" id="your-choice" title="Your three choices">
        <p>The first time you visit, a small banner asks what you’re happy with:</p>
        <ul>
          <li>
            <strong>Accept all</strong>: essential cookies plus analytics.
          </li>
          <li>
            <strong>Essential only</strong>: just what the site needs to work. No analytics.
          </li>
          <li>
            <strong>Manage</strong>: switch analytics on or off yourself, then save.
          </li>
        </ul>
        <p>
          Until you choose, only essential cookies are used. You can change your mind at any time:{" "}
          <CookieSettingsButton className="legal-btnlink">open cookie settings</CookieSettingsButton>, or use the “Cookie settings” link
          at the bottom of every page.
        </p>
      </LegalSection>

      <LegalSection n="03" id="essential" title="Essential cookies (always on)">
        <p>These keep the site working and safe, so they can’t be switched off. They don’t track you across other websites.</p>
        <CookieTable rows={ESSENTIAL} label="Essential cookies" />
      </LegalSection>

      <LegalSection n="04" id="analytics" title="Analytics cookies (only with your OK)">
        <p>
          These help us understand which pages are useful and where people get stuck, so we can improve the site. They are only set if you
          choose “Accept all” or switch analytics on. We will only use the tools below once they are switched on, and we will update this
          table if that list changes.
        </p>
        <CookieTable rows={ANALYTICS} label="Analytics cookies" />
      </LegalSection>

      <LegalSection n="05" id="browser" title="Controlling cookies in your browser">
        <p>
          You can also block or delete cookies in your browser settings. Blocking essential storage may mean the site asks for your cookie
          choice again on each visit. You can opt out of Google Analytics on every site with Google’s{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            opt-out browser add-on
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection n="06" id="changes" title="Changes and contact">
        <p>
          If we add or change cookies, we will update this page and the date at the top. If a change needs your consent again, the banner
          will ask you again.
        </p>
        <p>
          Questions? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. For how we handle personal information more broadly, see our{" "}
          <Link href={routes.privacy}>Privacy Policy</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
