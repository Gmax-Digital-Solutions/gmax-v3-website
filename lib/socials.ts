/**
 * GMAX social profiles, shown in the footer's "Connect" column (in this order).
 * TODO(Billy): paste the full profile URLs (https://…). Leave a URL empty to hide that link.
 * LinkedIn and X are from linktr.ee/gmaxsolutions123. No Facebook: Billy no longer has access to that page.
 * Empty links are hidden in production; in development they show (pointing nowhere) so the layout can be reviewed.
 */
type Social = { label: string; url: string };
type SocialLink = { label: string; href: string; placeholder: boolean };

export const SOCIALS: readonly Social[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/company/gmax-digital-solutions" },
  { label: "X", url: "https://x.com/gmax_digital_" },
  { label: "Instagram", url: "" /* [Instagram profile URL] */ },
  { label: "YouTube", url: "" /* [YouTube channel URL] */ },
  { label: "TikTok", url: "" /* [TikTok profile URL] */ },
];

const showUnset = process.env.NODE_ENV !== "production";

/** Socials to render: those with a URL, plus (outside production) the unset ones as "#" placeholders. */
export function socialLinks(): SocialLink[] {
  return SOCIALS.flatMap((s): SocialLink[] => {
    const url = s.url.trim();
    if (url) return [{ label: s.label, href: url, placeholder: false }];
    return showUnset ? [{ label: s.label, href: "#", placeholder: true }] : [];
  });
}
