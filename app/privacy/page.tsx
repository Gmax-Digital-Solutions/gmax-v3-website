import type { Metadata } from "next";
import Link from "next/link";
import { Fill, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { routes } from "@/lib/links";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What GMAX collects when you visit gmaxdigitals.com or send us a project brief, why, who we share it with, and the choices you have.",
};

const EMAIL = "hello@gmaxdigitals.com";
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

/*
 * Keep this page in step with the code. If a tool is added or removed (lib/leads.ts, analytics, booking), update
 * section 3 and the "Last updated" date. Analytics are described as "when switched on": once one is live, change
 * that wording and make sure a cookie consent banner is in place for visitors who need one (EU/UK).
 */
export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      updated={<Fill>launch date</Fill>}
      intro={
        <>
          <p>
            This website, gmaxdigitals.com, is run by Nyuykisamo Lamfih, trading as Gmax Digital Solutions (“GMAX”, “we”, “us”).
          </p>
          <p>
            This policy explains what we collect when you visit the site or contact us, why we collect it, who we share it with, and
            the choices you have. If anything here is unclear, email <Mail />.
          </p>
        </>
      }
    >
      <LegalSection n="01" id="what-we-collect" title="What we collect">
        <h3>What you send us</h3>
        <p>
          When you fill in the project brief on our Contact page, or start one from the free site preview, we collect your name,
          email address, business name, what you need, your budget range, your 90-day goal, and which part of the site sent you. Only
          your name, email and what you need are required. The rest is up to you.
        </p>
        <p>If you email us or book a call, we keep what you send us and the details of the call.</p>
        <h3>What is collected automatically</h3>
        <p>
          Like most websites, ours records some technical information when you visit: your IP address, browser and device type, the
          pages you open, the site that referred you, and the date and time. This comes from our hosting, from the spam check on our
          form, and from analytics tools when they are switched on (see section 3).
        </p>
        <h3>What stays on your device</h3>
        <p>
          The site remembers whether you turned the link sounds on or off. That choice is stored in your browser only and is never sent
          to us.
        </p>
      </LegalSection>

      <LegalSection n="02" id="how-we-use-it" title="How we use it">
        <ul>
          <li>To reply to your enquiry and prepare a proposal, quote or site preview for you.</li>
          <li>To run our business and keep records of the work we discuss and do together.</li>
          <li>To protect our forms and site from spam, fraud and abuse.</li>
          <li>To understand how people use the site so we can improve it.</li>
          <li>To meet our legal obligations.</li>
        </ul>
        <p>
          <strong>We do not sell your personal information</strong>, and we do not use it to make automated decisions that affect you.
          We only email you about your enquiry and our work together, unless you ask to hear from us more often.
        </p>
      </LegalSection>

      <LegalSection n="03" id="who-we-share-it-with" title="Who we share it with">
        <p>We use a small number of trusted service providers to run the site. They handle your information only to provide their service to us:</p>
        <ul>
          <li>
            <strong>Vercel</strong> hosts the website and keeps short-lived technical logs.
          </li>
          <li>
            <strong>Supabase</strong> stores the project briefs you send us, in a database only our server can write to.
          </li>
          <li>
            <strong>Resend</strong> delivers each brief to our inbox by email.
          </li>
          <li>
            <strong>Cloudflare Turnstile</strong> checks that the form is being sent by a person and not a bot. To do this it processes
            your IP address and signals from your browser.
          </li>
          <li>
            <strong>Analytics, when switched on:</strong> Google Analytics (traffic and conversions), Microsoft Clarity (heatmaps and
            session recordings, set to mask what you type into forms) and PostHog (how people move through the site).
          </li>
        </ul>
        <p>
          We may also share information if the law requires it, to protect our rights or the safety of others, or as part of a sale or
          transfer of the business, in which case this policy would continue to apply to it.
        </p>
      </LegalSection>

      <LegalSection n="04" id="cookies" title="Cookies and similar technology">
        <p>
          Our spam check and our analytics tools may use cookies or similar browser storage to work. Analytics cookies help us count
          visits and see which pages are useful. They are never used to sell you to advertisers.
        </p>
        <p>
          Where the law requires your consent first, such as for visitors in the European Union or the United Kingdom, we ask before
          setting analytics cookies. You can also block or delete cookies in your browser settings, and opt out of Google Analytics with
          Google’s{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
            opt-out browser add-on
          </a>
          .
        </p>
        <p>
          Our <Link href={routes.cookies}>Cookie Policy</Link> lists every cookie we use and how to change your choice at any time.
        </p>
      </LegalSection>

      <LegalSection n="05" id="how-long-we-keep-it" title="How long we keep it">
        <p>
          We keep your brief and our emails with you for as long as we need them to handle your enquiry and any work we do together, then
          for up to three years after our last contact so we have a record of it. We delete it sooner if you ask us to, unless the law
          requires us to keep it.
        </p>
        <p>Technical logs and analytics data are kept for the shorter periods set in each provider’s settings.</p>
      </LegalSection>

      <LegalSection n="06" id="where-its-processed" title="Where your information is processed">
        <p>
          Our service providers are mainly based in the United States, and GMAX is run from Cameroon. Your information may therefore be
          stored and viewed in the United States, Cameroon and other countries where our providers operate. Wherever it is handled, we
          protect it as this policy describes.
        </p>
      </LegalSection>

      <LegalSection n="07" id="security" title="How we protect it">
        <p>
          The site is served over an encrypted connection (HTTPS). Briefs are stored in a database that visitors’ browsers cannot read or
          change, and access to it is limited to us. No system is perfectly secure, but we take reasonable steps to protect your
          information and will tell you without undue delay if a breach affects you.
        </p>
      </LegalSection>

      <LegalSection n="08" id="your-rights" title="Your choices and rights">
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what personal information we hold about you and give you a copy of it,</li>
          <li>correct anything that is wrong,</li>
          <li>delete it,</li>
          <li>stop using it for a particular purpose, such as following up with you.</li>
        </ul>
        <p>
          Email <Mail /> with your request. We may need to confirm it’s really you, and we will reply within 30 days. We honour these
          requests wherever you live, and we won’t treat you differently for making one.
        </p>
        <p>
          If you are in the European Union or the United Kingdom, you also have the right to complain to your local data protection
          authority.
        </p>
      </LegalSection>

      <LegalSection n="09" id="children" title="Children">
        <p>
          This site is for businesses and is not meant for anyone under 16. We don’t knowingly collect information from children. If you
          think a child has sent us their details, email us and we will delete them.
        </p>
      </LegalSection>

      <LegalSection n="10" id="other-sites" title="Links to other sites">
        <p>
          Our site links to other websites, such as our social media pages and the ready-made websites on our{" "}
          <Link href={routes.work}>Work</Link> page. Those sites have their own privacy policies, and we are not responsible for how they
          handle your information.
        </p>
      </LegalSection>

      <LegalSection n="11" id="changes" title="Changes to this policy">
        <p>
          We will update this page when our practices change and change the date at the top. If a change is significant, we will say so
          clearly on the site.
        </p>
      </LegalSection>

      <LegalSection n="12" id="contact" title="Contact us">
        <p>
          Nyuykisamo Lamfih, trading as Gmax Digital Solutions
          <br />
          <Fill>business address</Fill>
          <br />
          <Mail />
        </p>
        <p>
          See also our <Link href={routes.terms}>Terms of Use</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
