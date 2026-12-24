import type { Metadata } from "next";
import Link from "next/link";
import { Fill, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { routes } from "@/lib/links";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The rules for using gmaxdigitals.com, our ready-made websites, free site previews and estimates.",
};

const EMAIL = "hello@gmaxdigitals.com";
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

/* Website terms only. Client projects are covered by each signed proposal or agreement, which wins if the two conflict. */
export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of Use"
      updated={<Fill>launch date</Fill>}
      intro={
        <>
          <p>
            These terms apply to your use of gmaxdigitals.com, which is run by Nyuykisamo Lamfih, trading as Gmax Digital Solutions
            (“GMAX”, “we”, “us”). By using the site, you agree to them. If you don’t agree, please don’t use the site.
          </p>
          <p>
            These terms cover the website only. Any work we do for you is governed by the proposal or agreement we both sign, and if that
            agreement and these terms ever disagree, the signed agreement wins.
          </p>
        </>
      }
    >
      <LegalSection n="01" id="using-the-site" title="Using the site">
        <p>You’re welcome to browse the site, read our content and contact us. When you do, please don’t:</p>
        <ul>
          <li>use the site for anything unlawful or misleading,</li>
          <li>try to break, overload or get around the site’s security, or reach parts of it that aren’t public,</li>
          <li>copy large parts of the site automatically, for example with scrapers or bots,</li>
          <li>send spam, false information or someone else’s details through our forms,</li>
          <li>upload or link to anything harmful, such as viruses or malicious code,</li>
          <li>copy our designs or content and present them as your own.</li>
        </ul>
      </LegalSection>

      <LegalSection n="02" id="what-you-send" title="What you send us">
        <p>
          When you send us a brief or a message, please make sure the details are accurate and that you’re allowed to share them. We treat
          the details of your business as confidential and use them to respond to you, as our{" "}
          <Link href={routes.privacy}>Privacy Policy</Link> explains.
        </p>
        <p>If you send us general feedback or suggestions about our site or services, we may use them without owing you anything for it.</p>
      </LegalSection>

      <LegalSection n="03" id="our-content" title="Our content">
        <p>
          The text, design, code, graphics and illustrations on this site belong to GMAX or to the people who license them to us. You may
          view and share links to our pages, but you may not copy, sell or reuse our content without our written permission. The GMAX
          name and logo are ours, and you may not use them in a way that suggests we endorse you.
        </p>
      </LegalSection>

      <LegalSection n="04" id="demos" title="Ready-made websites and sample brands">
        <p>
          The websites on our <Link href={routes.work}>Work</Link> page, and the designs we share, show what we build. Each is shown
          with a sample brand. Unless we say otherwise, the businesses named in them are invented, and the listings, prices, figures and
          reviews inside them are sample content, not real offers.
        </p>
        <p>Photos of people on this site are licensed stock images of models. They are not our clients or our team.</p>
      </LegalSection>

      <LegalSection n="05" id="previews-and-estimates" title="Free site previews, estimates and prices">
        <ul>
          <li>
            <strong>Free site previews</strong> are samples to show what we could build for you. Asking for one is free and doesn’t commit
            either of us to anything. We keep the rights to a preview unless you hire us to build it.
          </li>
          <li>
            <strong>Estimates and examples</strong>, including the lead calculator, sample numbers and timeframes on the site, are
            illustrations based on the figures you enter or on typical cases. They are not promises of results.
          </li>
          <li>
            <strong>Prices and packages</strong> shown on the site can change. The price you pay is the one in your signed proposal.
          </li>
          <li>
            <strong>Our guarantee</strong> applies only as written in your signed agreement, including its conditions.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n="06" id="other-sites" title="Other websites and services">
        <p>
          The site links to websites and services run by others, such as social media platforms and booking tools. We don’t control them
          and aren’t responsible for their content, terms or privacy practices.
        </p>
      </LegalSection>

      <LegalSection n="07" id="availability" title="Changes and availability">
        <p>
          We may change, update or remove any part of the site at any time. We work to keep it running smoothly, but we can’t promise it
          will always be available or free of errors.
        </p>
      </LegalSection>

      <LegalSection n="08" id="disclaimer" title="No warranties">
        <p>
          The site and its content are provided “as is” and “as available”. To the fullest extent the law allows, we make no warranties
          of any kind about the site, express or implied. The information on it is general and is not legal, financial or other
          professional advice for your situation.
        </p>
      </LegalSection>

      <LegalSection n="09" id="liability" title="Limits on our liability">
        <p>
          To the fullest extent the law allows, GMAX is not liable for any indirect, incidental, special or consequential loss, or for
          lost profits, revenue, data or business, arising from your use of the site or your reliance on anything on it. Our total
          liability for any claim about the site is limited to US$100.
        </p>
        <p>Nothing in these terms limits any liability that cannot legally be limited.</p>
      </LegalSection>

      <LegalSection n="10" id="indemnity" title="Your responsibility">
        <p>
          If you misuse the site or break these terms and that leads to a claim against us, you agree to cover the reasonable losses and
          costs that result, including legal fees.
        </p>
      </LegalSection>

      <LegalSection n="11" id="law" title="Governing law">
        <p>
          These terms are governed by the laws of the State of Florida, USA, without regard to its conflict-of-law rules. Any dispute about
          the site will be handled by the state or federal courts located in Florida, and you and we agree to their jurisdiction.
        </p>
      </LegalSection>

      <LegalSection n="12" id="general" title="General">
        <ul>
          <li>We may update these terms. The date at the top shows when they last changed, and using the site after a change means you accept it.</li>
          <li>We may limit or block access for anyone who breaks these terms.</li>
          <li>If any part of these terms can’t be enforced, the rest still applies.</li>
          <li>If we don’t enforce a term straight away, we haven’t given up the right to enforce it later.</li>
        </ul>
      </LegalSection>

      <LegalSection n="13" id="contact" title="Contact us">
        <p>
          Nyuykisamo Lamfih, trading as Gmax Digital Solutions
          <br />
          <Fill>business address</Fill>
          <br />
          <Mail />
        </p>
      </LegalSection>
    </LegalPage>
  );
}
