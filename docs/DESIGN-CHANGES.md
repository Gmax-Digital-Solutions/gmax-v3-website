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
