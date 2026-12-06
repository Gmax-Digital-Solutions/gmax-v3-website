# Design updates (design → code)

Each time `design/` is re-exported from the canvas, the changes are listed here, newest first. Port them, then tick them off with a short note.
Format: `YYYY-MM-DD · Page · What changed · Status`

## 2026-12-06 · Responsive pass (all 9 pages)

- [ ] All pages · **Mobile menu** below 900px: header pill becomes logo + round menu button; full-screen panel with 6 numbered links, two CTAs and email; circular reveal; accessible dialog (see `CLAUDE.md` → Responsive). Markup: `<!-- MOBILE MENU -->` block + `.gx-burger` in the header nav + `.gx-mn-burger` in the quick nav; logic in `menuMount()`.
- [ ] All pages · Pinned side headings (`sticky; top:96px`) turn static below 900px.
- [ ] All pages · 44px minimum tap height for small text links below 900px.
- [ ] All pages · Page root `overflow-x: clip`.
- [ ] Home, Service detail, Contact · "Zoom" immersive words stack vertically below 600px.
- [ ] Home, Work · Layered depth scene re-laid out for phones below 600px.
- [ ] Home · Checklist headline is now "Tick a few to see where we’d start." (was "…on the left…").
- [ ] Work detail · Section sub-nav hides its horizontal scrollbar.

Already built in code before this export (from `DESIGN-CHANGES.md`): sound waits for a first gesture, quick nav on `:focus-within`, skip link, cursor `type` mode at 88px, footer social links in a new tab. These will be mirrored on the canvas; no code change needed.
