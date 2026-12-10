# Design updates (design → code)

Each time `design/` is re-exported from the canvas, the changes are listed here, newest first. Port them, then tick them off with a short note.
Format: `YYYY-MM-DD · Page · What changed · Status`

## 2026-12-07 · New logo system (all 9 pages)

Text "GMAX" + CSS dot is replaced everywhere by the outlined, sliced logo. Assets: `public/brand/` (see `CLAUDE.md` → Logo system). Markup in `design/`: search `gx-logo`, `gx-wm-shape`, `gx-logo-curtain`.

- [x] All pages · **Header nav** (`SiteNav`): wordmark SVG, 22px tall (`.gx-logo`), letters `currentColor`, Teal dot. Remove the `gap` on the link. Keep `aria-label="GMAX home"`. *Done: shared `components/site/Logo.tsx` (paths generated from `public/brand/` by `npm run logo:paths`), `.gx-logo` 22px, link gap removed, `aria-label="GMAX home"` kept. Letters follow the link colour, focus ring visible.*
- [x] All pages · **Mobile menu** top (`MobileMenu`): same wordmark, 22px. *Done: same `Logo` component, 22px.*
- [x] All pages · **Quick nav** (`QuickNav`): compact **G icon** (G + dot), 22px tall, instead of the small text logo. *Done: `Logo variant="icon"`, 22px. Uses the production icon paths with the design's tighter crop (viewBox `29.41 49.79 326.82 286.07`).*
- [x] All pages · **Page-open curtain**: wordmark *with* the light leak, `height: clamp(52px,7.5vw,112px)`; the separate dot `<i>` is gone (dot is in the SVG). *Done: `Logo leak` at `clamp(52px,7.5vw,112px)`; dot `<i>` and its CSS removed. The leak line is the production file's (1 unit), not the export's 2-unit line; see DESIGN-CHANGES.*
- [x] All pages · **Footer lit wordmark** (`SiteFooter`): now the full lockup. `.gx-wm` = `width:min(100%,clamp(300px,72vw,1080px)); aspect-ratio:400.65/103.15; margin:0 auto` (100% width ≤600px). Inside, `.gx-wm-shape` (absolute, `mask: url(/brand/gmax-footer-mask.svg) center/100% 100% no-repeat`) holds the 3 existing layers as plain divs: base `#20212B`, `.gx-lit` gradient, `.gx-glint` radial (`background-size:220px 40%`). Tagline overlay `gmax-footer-tagline.svg` on top at 0.7 opacity → 1 when `gx-beam-on`. Existing `gx-reveal` / `gx-glide` animations are unchanged. *Done: `.gx-wm` / `.gx-wm-shape` with `/brand/gmax-footer-mask.svg`, the 3 layers as divs, tagline overlay `/brand/gmax-footer-tagline.svg` (CSS background) .7 → 1 on `gx-beam-on`. `gx-reveal` / `gx-glide` unchanged. Checked 390/768/1440 on all 9 pages and with reduced motion.*
- [x] Contact, Work detail · compact footer logo: wordmark SVG. *Done: `Logo` in the compact footer (also gets `aria-label="GMAX home"`).*
- [x] Favicon: copy `public/brand/gmax-favicon.svg` to `app/icon.svg` (Next.js picks it up). *Done: `app/icon.svg` (byte-identical copy), served at `/icon.svg`.*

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
