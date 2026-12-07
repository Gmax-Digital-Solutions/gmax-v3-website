# Design updates (design → code)

Each time `design/` is re-exported from the canvas, the changes are listed here, newest first. Port them, then tick them off with a short note.
Format: `YYYY-MM-DD · Page · What changed · Status`

## 2026-12-06 · Responsive pass (all 9 pages)

- [x] All pages · **Mobile menu** below 900px: header pill becomes logo + round menu button; full-screen panel with 6 numbered links, two CTAs and email; circular reveal; accessible dialog (see `CLAUDE.md` → Responsive). Markup: `<!-- MOBILE MENU -->` block + `.gx-burger` in the header nav + `.gx-mn-burger` in the quick nav; logic in `menuMount()`. *Done: `MobileMenu` (one dialog in the root layout) + `MenuButton` in `SiteNav` and `QuickNav`. Checked at 390/768/1440: Escape, focus trap both ways, focus return, scroll lock (Lenis paused), link tap closes.*
- [x] All pages · Pinned side headings (`sticky; top:96px`) turn static below 900px. *Done as the shared `.pin-side` class (sticky, static ≤900px). No pinned headings are built yet; each section uses this class when it's ported.*
- [x] All pages · 44px minimum tap height for small text links below 900px. *Done: global rule for `a.mono`, `a.back`, `a.sub` ≤900px. No such links are built yet; they pick it up automatically.*
- [x] All pages · Page root `overflow-x: clip`. *Done on `.fx-root`. No sideways scroll at 390/768/1440.*
- [x] Home, Service detail, Contact · "Zoom" immersive words stack vertically below 600px. *Done in the shared `ImZoom` module + `app/immersive.css`; checked on Home at 390. Service detail and Contact get it when they use `ImZoom`.*
- [x] Home, Work · Layered depth scene re-laid out for phones below 600px. *Done in the shared `ImDepth` module + `app/immersive.css` (incl. Work's phone layer rule `[data-d="1"]`); checked on Home at 390. Work gets it when it uses `ImDepth`.*
- [x] Home · Checklist headline is now "Tick a few to see where we’d start." (was "…on the left…"). *Done in `PainChecklist`.*
- [x] Work detail · Section sub-nav hides its horizontal scrollbar. *Done in `.wd-sub` (`scrollbar-width:none` + `::-webkit-scrollbar`); checked at 390: it scrolls sideways with no bar.*

Already built in code before this export (from `DESIGN-CHANGES.md`): sound waits for a first gesture, quick nav on `:focus-within`, skip link, cursor `type` mode at 88px, footer social links in a new tab. These will be mirrored on the canvas; no code change needed.
