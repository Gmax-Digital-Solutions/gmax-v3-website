# Design changes made in code

Anything built differently from `design/` goes here, so the canvas can be updated to match.
Format: `YYYY-MM-DD · Page · What changed · Why`


2026-12-06 · All pages · Link tick sound stays silent until the visitor's first click or key press · CLAUDE.md rule "Audio never plays before a user gesture"; the design ticked on the first hover.
2026-12-06 · All pages · Quick nav also slides in when it receives keyboard focus (`:focus-within`) · Keyboard users could otherwise tab into a hidden nav.
2026-12-06 · All pages · Added a "Skip to content" link, visible only on keyboard focus · WCAG 2.2 AA (bypass blocks).
2026-12-06 · All pages · Cursor gained the `type` mode (thin caret over text fields) and a per-element label (`data-cursor-label`, e.g. Read/Open/Play). The `view` disc is 88px (design CSS drew 80px) · Modes and size listed in CLAUDE.md but missing from the design CSS.
2026-12-06 · All pages · Footer LinkedIn/Instagram links open in a new tab · They leave the site.
2026-12-06 · All pages · Curtain, load choreography and reveals replay on every page navigation (Next.js template) · The design is separate HTML files, so each page load replayed them anyway; same behavior.
2026-12-06 · All pages · Mobile menu email placeholder uses Indigo 300 (#B0BEFF) instead of Body text (#56575F) · #56575F on Ink is about 2.7:1, below WCAG AA 4.5:1.
2026-12-06 · All pages · Mobile menu highlights the current page's link in Teal (`aria-current="page"`) · Orientation; matches the header nav's active state.
2026-12-06 · All pages · Mobile menu closes itself if the window grows past 900px while it is open · Otherwise a hidden dialog would keep the page scroll-locked on desktop.
2026-12-06 · Home · Pinned process: once the two columns stack (below ~1050px wide) the 4-step list is hidden and the card area is clamp(360px,52vh,520px) instead of clamp(440px,62vh,640px). Above 1050px it is unchanged · In the design the stacked panel is taller than the screen, so each card's text was cut off (390×844, 375×667, 768×1024, 1024×768 all clipped). Each card still shows "0X / 04" and the counter stays.
2026-12-06 · All pages · Quick nav casts no shadow while hidden · Its 50px drop shadow showed as a grey smudge at the top of light sections.
2026-12-06 · Home · Why Gmax slider track is keyboard-focusable and moves with the Left/Right arrow keys; announced as "Reasons to choose Gmax, N of 8" · Keyboard access (WCAG 2.2 AA). Buttons and drag work as designed.
2026-12-06 · Services · The floating service preview also re-checks which row is under the pointer on scroll, not only on pointer move · With a mouse wheel the rows slide away under a still pointer, and the card stayed up over the iris section.
2026-12-06 · Service detail · FAQ questions are wrapped in h3 headings, and each answer panel has an id, `aria-controls` and is `inert` while closed · Screen-reader heading navigation, and closed answers can't be reached by keyboard or read out. Looks the same.
2026-12-06 · Work · After a filter change the new cards rise in (they mount hidden, then the grid drops `out`), and a screen-reader-only line announces "Showing N websites" · In the design the new cards simply appear; its comment says they should rise in. The announcement tells non-sighted visitors the filter worked.
2026-12-06 · Work · "Need something fully custom instead?" card also turns dark on keyboard focus (`:focus-visible`), not only on hover · Keyboard users get the same feedback.
2026-12-06 · Work detail · The sticky section sub-nav slides down 80px while the floating quick nav is showing · Otherwise the quick nav covers the sub-nav's links (e.g. near the end of the page). Anchored sections also get `scroll-margin-top: 72px` so their headings land below the sub-nav.
2026-12-06 · Work detail · Placeholders carry the demo number ("[Demo name 02]", "[Next demo name · 03]"), the badge shows each demo's type, and "Next website" links to the next demo (wrapping to the first) · Six pages are generated from one template; the numbers tell them apart until real names exist.
2026-12-06 · Work detail · Buttons use the site-wide button (rolling label + magnetic pull), and the sub-nav is labelled "On this page" · The design's buttons on this page were plain; matching the rest of the site.
2026-12-06 · About · Hero facts are a description list (`dl`/`dt`/`dd`); the fit columns use a heading per column and a list of reasons · Same look; screen readers get the structure.
2026-12-06 · About · Mission words start dim only when motion is allowed; with reduced motion they show at full strength · The design forced them to full only after a scroll handler ran.
2026-12-06 · About · Footer closing headline and buttons reveal on scroll and use the site-wide button, as on the other pages · Consistency across pages.
2026-12-06 · Case studies · Empty state: with no published case studies the page shows the hero, the "Your business could be our next case study" slot, the iris and "How we tell the story"; the featured card and the "More client work" heading and grid appear only when there are entries. The [bracketed] example entries are drafts, shown in development (or with SHOW_DRAFTS=1) and never in production · We never publish invented clients or results; the page must work before the first real story.
2026-12-06 · Case studies · Example placeholders carry a number ("[Client name 01]") and the featured stats are a description list · Tells the template entries apart; screen readers read each number with its label.
2026-12-06 · Case study · Chapter rail fixed: the pill is aligned to the top of its zero-height sticky holder (`align-items: flex-start`) so it is not squashed; it slides 72px down while the floating quick nav is showing · In the design export the pill collapses to a sliver, and the quick nav would cover it.
2026-12-06 · Case study · Chapter buttons move focus to the chapter they jump to; the before/after slider announces "N% before, N% after"; approach steps use a heading per card; a hairline seam between the two light chapters is covered · Keyboard and screen reader use; visual polish.
2026-12-06 · Case study · "Next case study" only shows when there is more than one case study; draft pages are marked noindex · No link back to the same page; placeholders never reach search engines.
