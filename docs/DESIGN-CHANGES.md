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
