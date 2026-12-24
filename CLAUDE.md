# Gmax V3 Website

Marketing website for **Gmax Digital Solutions** (brand: **GMAX**, never "DMAX"): a web development and lead generation agency for small and medium-sized businesses in Florida. The site sells websites that bring in revenue, plus the marketing that fills them with leads.

Billy (founder) is also the developer. We iterate between the design canvas and this codebase as we build.

## Where things are

| Path | What it is |
|---|---|
| `design/*.dc.html` | Design snapshot exported from the Claude Design canvas. One file per page. Each is full HTML + CSS + its page logic (`class Component extends DCLogic`). **This is the visual and motion spec.** Port it to real components; don't ship the `.dc.html` runtime. |
| `design/canvas.json` | Canvas index (page order, titles). |
| `docs/CONTEXT.md` | Summary of the design chat: decisions, Billy's preferences, what's still open. Read it at the start of a new session. |
| `docs/HANDOFF.md` | Page map, section order, interactions, placeholders, open decisions. Read it before starting a page. |
| `docs/DESIGN-UPDATES.md` | Design → code log: what changed in each `design/` export. Check it (and `git diff design/`) whenever the snapshot is refreshed. |
| `docs/DESIGN-CHANGES.md` | Changes made in code that the canvas must mirror. Append to it whenever code deviates from `design/`. |

Canvas (live design): https://claude.ai/artifact/LLMSGR7JzV3eHJVw4QWJDQ (open a page with `#play-Main`, `#play-About`, etc. to scroll it in prototype view).

## Design ↔ code loop

1. **Design change first?** It's made on the canvas in a Claude chat, then exported over `design/`. Before porting, run `git diff design/` and port only what changed.
2. **Code change first?** (something you discover while building) Make it, then add a line to `docs/DESIGN-CHANGES.md` (page, what changed, why) so the canvas gets updated to match.
3. Keep `design/` read-only in code work. It's a snapshot, not a source file.

## Stack (confirmed Dec 6, 2026)

- **Framework:** Next.js (App Router) + TypeScript. Pages pre-rendered (static where possible) for SEO and speed.
- **Styling:** Tailwind CSS, with the brand tokens below as CSS variables / theme values. Complex animation CSS lives in plain CSS files next to its component.
- **Motion:** GSAP + ScrollTrigger (pinning, scrubbing, scroll-linked effects) + SplitText (headline word masks), Lenis for smooth scroll. GSAP and all its plugins are free for commercial use. Simple hovers stay in CSS. Always honour `prefers-reduced-motion`.
- **Fonts:** `next/font` (Bricolage Grotesque from Google Fonts; Geist and Geist Mono via the `geist` package).
- **Content:** MDX files in the repo for Work demos and Case studies (typed frontmatter, one file per item). Move to a headless CMS (e.g. Sanity) only if non-developers need to edit.
- **Forms and leads:** Next.js server actions → CRM (HubSpot free tier to start) + Resend for the instant follow-up email + Cloudflare Turnstile for spam protection. Applies to the Contact brief and the Free site preview.
- **Media:** `next/image` (AVIF/WebP). Short muted video loops self-hosted as MP4/WebM with a poster image; move to a video host (e.g. Mux) only if videos grow.
- **Analytics:** Google Analytics 4 + Microsoft Clarity (heatmaps and recordings, for testing the primary CTA and calculator placement).
- **Hosting:** Vercel (paid plan; the free tier is non-commercial). Preview deployment for every branch.
- **Quality:** ESLint + Prettier, Playwright for interaction tests (checklist, calculator, sliders, FAQ, filters, before/after), Lighthouse checks before each release.
- **Code home:** GitHub repository; Vercel deploys from `main`.

## Responsive (spec from the design, Dec 6, 2026)

Every page is designed fluid and checked on a 390 × 844 phone. The canvas has a phone frame per page (`PhoneMain`, `PhoneAbout`, …): those files are canvas-only wrappers that mount the page at phone size, so don't port them.

Breakpoints: **≤ 900px** = mobile/tablet navigation and stacked layouts; **≤ 600px** = phone-specific tightening. Desktop layouts above 900px are unchanged.

- **Mobile menu (≤ 900px):** the header pill keeps only the GMAX logo and a 48px round menu button (two lines that become a ×). The quick nav gets the same button (40px). The button opens a full-screen Ink panel:
  - It opens as a circular clip-path reveal from the button's corner (0.8s, `cubic-bezier(.76,0,.24,1)`).
  - It has six large numbered links (Bricolage 600, `clamp(34px,9vw,52px)`, 64px tall rows with hairline dividers). Each rises out of a mask with a 55ms stagger, and its arrow shows on hover or focus.
  - At the bottom are "Get my free site preview" (teal) and "Book a call" (outline) at 56px tall, plus the email placeholder.
  - It is an accessible dialog: `role="dialog"`, `aria-modal`, `aria-expanded` and `aria-controls` on the buttons, Escape closes it, focus moves to the first link and is trapped in the panel, focus returns to the button on close, the page scroll is locked while open, and tapping a link closes it.
- **Stacking:** side headings that stay pinned on desktop (`position: sticky; top: 96px`) become static once the columns stack, so they never overlap the content beside them.
- **Tap targets:** small text links (mono "back"/"all" links, sub-nav links) get `min-height: 44px` below 900px.
- **Immersive "zoom" words (≤ 600px):** the two parting words stack vertically (`flex-direction: column`, `clamp(56px,17vw,96px)`), then fly apart as on desktop.
- **Layered depth scene (≤ 600px):** stage height `clamp(460px,120vw,560px)`. The laptop layer is 72% wide at 8% left / 20% top, and the phone layer is 30% wide at the bottom right. Notes are 12px and drop their small label. The background layer has no caption.
- **Horizontal overflow:** the page root uses `overflow-x: clip`. Decorative glows must never cause sideways scrolling.
- **Checklist copy** is device-neutral ("Tick a few to see where we'd start."). Never write "on the left/right" in copy.
- Pointer-only effects (custom cursor, magnetic buttons, tilt, depth-follow) stay off on touch (`pointer: fine` only). Scroll-linked effects run on touch.
- Test every page at 390px, 768px and 1440px before calling it done.

## Brand tokens (exact values, don't approximate)

Colors:
- Ink `#090A13` (dark backgrounds) · Canvas `#F8F9FF` (light reading sections) · White `#FFFFFF`
- Indigo `#585DE1` · Indigo 300 `#B0BEFF` · Indigo 600 `#4748C5` · Indigo 800 `#25276E` (dark borders)
- Teal `#2ED8C3` (one accent per section; text on Teal is always Ink) · Teal deep `#008479`
- Panel `#20212B` · Deep surface/text `#12131D` · Body text `#56575F` · Light fill `#F0F1FA` · Light border `#E3E4ED`
- Error `#F84343` (errors only)
- Rule of thumb: ~60% neutrals, ~30% indigo, ≤10% teal.

Type:
- Headings: Bricolage Grotesque 600/700, tight tracking (-0.03em to -0.05em)
- Body: Geist 400/500
- Labels/eyebrows: Geist Mono 500, 12px, uppercase, 0.06em tracking
- Fluid sizes in the design use `clamp()`; copy them as-is.

Motion:
- Easing everywhere: `--eo: cubic-bezier(.16,1,.3,1)`; springy hovers use `cubic-bezier(.34,1.56,.64,1)`
- Radii: 999px pills, 18–32px cards/panels
- Page gutters: `clamp(20px, 5.5vw, 80px)`; section padding `clamp(96px, 11vw, 160px)`

## Logo system (Dec 7, 2026)

Master: Figma file **GMAX — Logo System** (https://www.figma.com/design/4FGElpw7lkNR1Jo785PZWB). Production SVGs are in `public/brand/`. They're outlined paths with the slice boolean-cut (transparent), so they sit on any background. **Never rebuild the logo from live text + a CSS bar.**

| File | Use |
|---|---|
| `gmax-wordmark-{light,dark}.svg` | Everyday logo, ~80–240px wide: site header, mobile menu, compact footers, email signature, invoices |
| `gmax-lockup-{light,dark}.svg` | Wordmark + DIGITAL SOLUTIONS in the slice. Only when ≥240px wide: site footer, proposal covers, OG images |
| `gmax-icon-{light,dark}.svg` | Sliced G + dot, square, for spaces <80px: quick nav, avatars |
| `gmax-favicon.svg` | G on an Ink rounded square: `app/icon.svg` |
| `gmax-footer-mask.svg` + `gmax-footer-tagline.svg` | Footer lit wordmark: mask for the 3 light layers + tagline overlay (same viewBox 400.65×103.15) |

Rules:
- Light version on Canvas/white, dark version on Ink/dark photos. The "light leak" (Indigo 300 line on the cut edges) is dark-only and only on large uses (curtain, footer); drop it at nav sizes.
- On the site, inline the wordmark/icon with `fill="currentColor"` for the letters (dot stays Teal `#2ED8C3`) so it inherits the link colour.
- Tagline once per piece; clear space ≥ the dot's height; never recolour the dot, stretch, outline or shadow the logo.
- Geometry (if you ever regenerate): Bricolage Grotesque Bold at **opsz 96**; slice centred on cap middle = 13% of cap height (2× tagline cap height on the lockup); tagline Geist Mono 500 tracked to span G→X exactly; dot Ø = stem width, gap 0.38×Ø, on the baseline.

## Content rules (non-negotiable)

- **No industry/niche language on the site except About → "Who we help".** Home, Services, etc. speak to businesses in general.
- **Never invent images or illustrations.** Use labelled placeholders (what the shot is + size) until Billy supplies real assets.
- **Never call the ready-made websites 'demos' or 'concepts' in visitor-facing copy; say premium or ready-made websites, and mark each with a 'Sample brand' tag.** Each site carries an outlined "Sample brand" tag (its /work billboard slide, its card's hover panel and its detail page), and each detail page says once: "Shown with a sample brand and content. Your version uses your name, content and domain." The businesses are invented: never present them as clients, case studies or results. Code names (variables, files, slugs, routes, test IDs, `capture:demo`) can keep "demo". `tests/work.spec.ts` checks every page for the old words.
- **Never invent numbers, results, testimonials or client names.** Keep `[bracketed]` placeholders until real data exists. The full list is in `docs/HANDOFF.md`.
- The guarantee wording is not final (see Open decisions in HANDOFF). Don't hard-code a promise.
- Plain, short sentences. US English. Keep the copy that's in `design/` word for word unless asked.

## Motion system (what to rebuild)

All of it must respect `prefers-reduced-motion` (show the final state, no loops) and only run pointer effects on `(pointer: fine)`. Animate `transform`/`opacity`/`clip-path` only; pause rAF loops when off-screen.

- **Load:** headline words rise out of masks (`.w > span`, staggered); `[data-load]` items fade up; page-open indigo curtain with the GMAX wordmark
- **Scroll reveals:** `[data-reveal]` fade/rise once via IntersectionObserver, staggered with `--d`
- **Cursor:** custom lerped dot with modes `link`, `view` (88px teal disc with a label such as View/Read/Open/Play), `drag`, `type`
- **Buttons:** magnetic pull (`[data-magnetic]`) + rolling label (`.roll .ra/.rb`)
- **Home:** marquee that reverses with scroll direction; "problem" words fill with scroll; pinned process (one card at a time); drag slider; FAQ cards darken and open as they scroll (Cuberto-style); 90-day guarantee bar fills with scroll; checklist that lights matching services; lead value calculator; live free-site-preview mockup that types the visitor's business name
- **Immersive image modules (shared):** `zoom` (window opens to full-bleed, words part), `depth` (layers move at different depths with the cursor), `drift` (two rows drift opposite ways), `iris` (circle mask widens), `pan` (wide strip pans sideways)
- **Footer (all pages):** dark GMAX wordmark lit by a glint when the last row is fully in view; footer links roll with a short Web Audio tick, plus a sound on/off switch remembered in `localStorage`
- **Site-wide:** quick nav that appears on scroll-up after the first screen, with a reading-progress line and a "Free site preview" pill; full-screen mobile menu below 900px (see Responsive)

The exact timings, curves and thresholds are in each `design/*.dc.html` (CSS in `<helmet><style>`, logic in the script block). Match them.

## Quality bar

- WCAG 2.2 AA: contrast, focus states, keyboard access for every interactive (checklist, sliders, FAQ, filters, before/after slider)
- Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms. Lazy-load below-the-fold media; hero video posters
- Audio never plays before a user gesture

## Suggested build order

1. Tokens, fonts, layout shell: nav, footer (glint + tick + sound switch), cursor, smooth scroll, reveal utilities
2. Home
3. Services → Service detail
4. Work → Work detail (content collection)
5. About
6. Case studies → Case study (content collection, works while empty)
7. Contact (form → CRM), Free site preview form
8. Site-wide: quick nav, page curtain, immersive modules
9. QA: reduced motion, mobile (390 / 768 / 1440), accessibility, performance
