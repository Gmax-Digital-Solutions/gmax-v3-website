# Project context: carried over from the design chat

This is a summary of the claude.ai design session (Dec 3 – 6, 2026) that produced `design/`. Read it with `CLAUDE.md` so a new Claude Code session starts with the same understanding.

Original session: https://claude.ai/code/session_01WF4Dg8M2qLbmaFMhPeCEdH
Design canvas: https://claude.ai/artifact/LLMSGR7JzV3eHJVw4QWJDQ

## Who and what

- Billy (Nyuykisamo Lamfih) is the founder of Gmax Digital Solutions and is also the developer.
- Business model (Dec 2026): websites that bring in revenue + the lead generation that fills them, for small and medium-sized businesses in Florida. Setup fee + monthly retainer. Process: Build → Launch → Generate → Follow up.
- Mission: every client earns more through their website than their physical location, or Gmax keeps working for free until they do. Goal: the website brings in at least half of annual revenue. Gmax diagnoses the business first and only takes work it can stand behind. Uses AI to move faster.
- Top niches (named on About only): Luxury Real Estate & New Developments (shown first, also covering commercial and business brokers), Med Spas & Aesthetic Clinics, Custom Home Builders & High-End Remodelers, High-Ticket Home Services (roofing, HVAC, solar, pools).
- No client case studies yet. Work = demo websites Gmax builds and sells; Case studies = real client work, added as it comes.

## How Billy likes to work

- Kaizen: there's always room to improve, even when something looks finished.
- Wants design that is intentional and award-level. Motion references: cuberto.com (FAQ scrub, cursor), 14islands.com, dogstudio.co, locomotive.ca, apple.com (image hierarchy and feel).
- Skills he uses: `animation-forge` (github.com/Eskapeum/animation-forge) and `ui-ux-pro-max` (github.com/nextlevelbuilder/ui-ux-pro-max-skill).
- Images, illustrations and video are made in a separate tool. Design and code use labelled placeholders until they arrive.
- Change only what's asked. Don't alter existing components when adding new ones.

## Decisions made in design

- Name is GMAX. Palette and fonts from the "Gmax Design V3" Figma file (tokens in `CLAUDE.md`).
- Site moved from Figma to Claude Design because the Figma Starter plan's MCP limit blocked edits.
- Footer on every page: dark GMAX wordmark lit by a small glint along the top edge of the letters when the visitor reaches the bottom; footer links roll with a soft tick sound; sound on/off switch.
- Home process section is pinned: one card at a time, then the page moves on.
- Home FAQ reveals like Cuberto's "What we do" (cards darken and open with scroll).
- Contact page redesigned as a "sentence" form with a live project brief beside it, built for an immersive header image.
- About: founding story, mission, "What makes us different", "We're not for everyone", founder note, image-led niche panels.
- Immersive image sections were added to every page (zoom, depth, drift, iris, pan).
- Conversion additions: "Sound familiar?" checklist, lead value calculator, free site preview with live name mockup, quick nav, page-open curtain.
- Canvas boards are capped at 8,000px tall, so Home and About are only fully visible in prototype view (`#play-Main`, `#play-About`).

## Responsive (Dec 6)

- Billy asked to see and properly design every page on mobile. The canvas now has a phone frame (390 × 844, scroll inside) under each desktop page.
- Added a full-screen mobile menu below 900px and phone fixes (stacked headings, tap targets, stacked zoom words, phone layout for the depth scenes). Spec in `CLAUDE.md` → Responsive; to-do list in `docs/DESIGN-UPDATES.md`.
- Stack confirmed: Next.js + TypeScript, Tailwind, GSAP/ScrollTrigger/SplitText + Lenis, MDX content, HubSpot + Resend + Turnstile, GA4 + Clarity, Vercel, Playwright.

## Still open

- Which guarantee to use everywhere: "[X] qualified leads in 90 days" (Home) or "more revenue through your website than your physical location" (About).
- Stack confirmation, form destinations / CRM, CMS choice.
- All `[bracketed]` facts: see `docs/HANDOFF.md`.
- New wording written by Claude that Billy should review: founder letter, fit / not-a-fit lists, checklist → service mapping, short lines in the immersive sections, "Every result we publish comes from our clients' own data, shared with their permission." (Case studies).
- A Figma rebuild of the remaining screens was paused (Starter plan limit).
