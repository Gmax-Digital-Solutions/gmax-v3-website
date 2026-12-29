# Gmax V3 — Developer handoff

Snapshot of the design canvas, exported for development. Source files live in `design/`. Project rules and tokens are in `CLAUDE.md`.

**Copy rule:** Never call the ready-made websites 'demos' or 'concepts' in visitor-facing copy; say premium or ready-made websites, and mark each with a 'Sample brand' tag. Each detail page also says once: "Shown with a sample brand and content. Your version uses your name, content and domain." Section names below that say "demo" are internal labels, not copy.

## Open decisions (settle before or during build)

1. **Guarantee wording.** Home promises "[X] qualified leads in 90 days"; About promises "more revenue through your website than your physical location". Pick one and use it everywhere (Home guarantee + FAQ, About mission).
2. ~~Stack~~ **Confirmed Dec 6, 2026:** Next.js + TypeScript, Tailwind, GSAP/ScrollTrigger/SplitText + Lenis, Vercel. Details in `CLAUDE.md`.
3. ~~Editable content~~ **Confirmed:** MDX files in the repo for Work demos and Case studies; move to a headless CMS only if non-developers need to edit.
4. **Form destinations.** Plan: server actions → HubSpot (free tier) + Resend follow-up email + Turnstile. Still to set up: the HubSpot account and the follow-up email wording.
5. **Primary call to action.** Free site preview vs "Book a call". Ship the free site preview as primary, then test.
6. **Case studies are hidden until real client results exist** (Dec 29, 2026). No nav, footer, quick nav or mobile menu links (the mobile menu has 5), and `/case-studies` returns 404. Turn it back on with the first real client story: `SHOW_CASE_STUDIES` in `lib/links.ts`.

## Facts to confirm (slots in the design)

- Reply time on Contact: `[We reply within X business day(s), every time]`
- Free preview: `[No obligation · Preview ready in X days]`
- Founding-client offer: `[Founding clients · X spots in 2027]`
- Monthly fee FAQ answer (Service detail)
- Prices: Services shows $3000 (Build) and $1500/mo (Growth engine); Work shows `[YOUR PRICE]`

## Images and video to produce

Every image is a labelled placeholder in the design, naming the shot and its size. Main ones:
hero visuals on each page, a night-scene video loop (Home "Always open."), background + laptop/phone mockups (Home and Work depth scenes), 12 gallery photos (Home), a candid team photo (About), a Florida panorama (About), the founder intro video or portrait + signature, 4 niche images (About), full-page screenshots per demo site (Work), project screens (Case study), before/after homepage screenshots (Case study).

## Mobile and tablet

Every page has a phone version on the canvas (frames titled "… · Phone", under each desktop page). Responsive rules are in `CLAUDE.md` → Responsive, and the to-do list for this export is in `docs/DESIGN-UPDATES.md`.

## Pages

### Home — `/` — `design/Main.dc.html`

Sections, top to bottom:

- HERO
- MARQUEE (direction follows scroll)
- PROBLEM (words fill as you scroll)
- SOUND FAMILIAR? tick what applies, the matching services light up
- IMMERSIVE: window opens to full-bleed as you scroll, the words part to reveal it
- PROCESS (pinned: holds the screen while 4 cards reveal one by one)
- WHY GMAX
- IMMERSIVE: layered scene, each layer moves at its own depth with the cursor
- GUARANTEE (90-day bar fills with scroll)
- LEAD VALUE CALCULATOR: their own numbers, worked out live
- IMMERSIVE: two rows of photos drift in opposite directions as you scroll
- FAQ (Cuberto-style: each card darkens and opens as it scrolls up)
- FREE SITE PREVIEW: type your business name, watch the mockup update
- CLOSING + FOOTER
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[One line on why customers can trust us]`, `[X]`, `[Which plans it applies to.]`, `[Your typical timeline.]`, `[Your pricing details.]`, `[Founding clients · X spots in 2027]`, `[No obligation · Preview ready in X days]`, `[Your offer, in one line]`, `[hello@yourdomain.com]`

### About — `/about` — `design/About.dc.html`

Sections, top to bottom:

- HERO
- OUR STORY
- IMMERSIVE: a circle widens to reveal the full-bleed photo
- FOUNDER NOTE: a personal letter + 60-second intro video
- MISSION (words light up as you scroll)
- WHAT MAKES US DIFFERENT
- FIT / NOT A FIT: being selective is part of the promise
- WHO WE HELP: image-led niche panels
- IMMERSIVE: a wide panorama pans sideways as you scroll past
- TEAM
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[Founder name]`, `[Team member]`, `[Role]`, `[hello@yourdomain.com]`

### Services — `/services` — `design/Services.dc.html`

Sections, top to bottom:

- HERO (nav, headline, intro)
- MARQUEE (direction follows scroll)
- IMMERSIVE: a circle widens to reveal the full-bleed photo
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[hello@yourdomain.com]`

### Service detail — `/services/web-design` — `design/ServiceDetail.dc.html`

Sections, top to bottom:

- HERO
- WHAT'S INCLUDED
- IMMERSIVE: window opens to full-bleed as you scroll, the words part to reveal it
- HOW IT RUNS
- PAIRS WELL WITH
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[Timeframe]`, `[hello@yourdomain.com]`, `[Your typical timeline, from first call to launch.]`, `[Whether copywriting is included, or what you need from the client.]`, `[Your answer: what the monthly fee covers, and how it keeps your site bringing in leads after launch.]`

### Work — `/work` — `design/Work.dc.html`

Sections, top to bottom:

Code-first redesign (Dec 23, 2026; spec `work-page-preview.html`, see `docs/DESIGN-CHANGES.md`). The canvas still shows the old hero + filter grid.

- BILLBOARD: the 3 newest websites (highest n with a live site), one at a time over their desktop shot, every 8 s; the nav floats over it
- INTRO (the page's h1) + jump links, overlapping the bottom of the billboard
- ROWS: "New on GMAX" (every site, newest first, "New" for 14 days after `added`), then one row per niche that has sites; `?niche=<slug>` opens at that row
- IMMERSIVE: layered scene, each layer moves at its own depth with the cursor
- HOW IT WORKS
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[YOUR PRICE]`, `[Timeframe]`, `[hello@yourdomain.com]`

### Work detail (one ready-made website) — `/work/[demo]` — `design/WorkDetail.dc.html`

Sections, top to bottom:

- HERO (nav, headline, intro)
- LIVE PREVIEW
- IMMERSIVE: a wide strip pans sideways as you scroll past
- MARKETING
- TECHNOLOGY
- HOSTING + SECURITY
- CTA + NEXT
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[Website name]`, `[One line on who this website is for and what it’s built to do, e.g. turn local visitors into booked appointments.]`, `[YOUR PRICE]`, `[timeframe]`, `[website-name]`, `[Page structure, local SEO and content set up so customers find you.]`, `[Landing pages and tracking ready for Google and Meta ads.]`, `[Forms, booking and calls to action placed where people decide.]`, `[Automatic replies and nurture emails connected to every form.]`, `[e.g. Next.js]`, `[e.g. CMS name]`, `[e.g. Google Analytics 4]`, `[e.g. CRM integration]`, `[Page speed score]`, `[Standard met, e.g. WCAG 2.2 AA]`, `[Hosting provider]`, `[CDN]`, `[X%]`, `[What’s included]`, `[Monthly plan or included]`, `[how often]`, `[who handles them]`, `[regions covered]`, `[Next website name]`, `[hello@yourdomain.com]`

### Case studies — `/case-studies` — `design/CaseStudies.dc.html`

Sections, top to bottom:

- HERO
- FEATURED
- MORE CLIENT WORK
- IMMERSIVE: a circle widens to reveal the full-bleed photo
- WHAT EVERY CASE STUDY SHOWS
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[Industry]`, `[Florida city]`, `[Client name]`, `[One line on the outcome of the project.]`, `[+X%]`, `[Metric]`, `[X]`, `[X days]`, `[Timeframe]`, `[Key result]`, `[Services]`, `[hello@yourdomain.com]`

### Case study — `/case-studies/[client]` — `design/CaseStudy.dc.html`

Sections, top to bottom:

- HERO
- THE STORY (chapter rail stays pinned while you read)
- IMMERSIVE: two rows of images drift in opposite directions as you scroll
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[Client name]`, `[the one-line outcome of the project]`, `[Industry]`, `[Web design · Lead generation]`, `[Weeks]`, `[clientsite.com]`, `[What the client’s website and lead flow looked like before, and the goal they came to us with.]`, `[How we diagnosed the problem, what we built, and how we marketed it.]`, `[Key finding]`, `[What we built]`, `[Channels used]`, `[X]`, `[Metric, e.g. leads per month]`, `[Before]`, `[Metric]`, `[A short quote from the client about working with Gmax.]`, `[Role, Company]`, `[Next client name]`, `[hello@yourdomain.com]`

### Contact — `/contact` — `design/Contact.dc.html`

Sections, top to bottom:

- HERO (nav, headline, intro)
- IMMERSIVE HEADER (image goes in the media layer)
- LEFT: the sentence form, or the thank-you
- RIGHT: live project brief
- REPLY-TIME PROMISE (slot: confirm the wording before launch)
- RATHER TALK?
- IMMERSIVE: window opens to full-bleed as you scroll, the words part to reveal it
- MOBILE MENU (below 900px): full-screen panel that opens from the menu button
- SITE-WIDE: page-open curtain + mini nav (appears when scrolling back up)

Placeholders: `[We reply within X business day(s), every time]`, `[hello@yourdomain.com]`, `[Range 1]`, `[Range 2]`, `[Range 3]`
