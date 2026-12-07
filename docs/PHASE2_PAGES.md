# Phase 2 Pages (Switched Off for Launch)

`content/site.json` sets `features.phase2Pages: false` for launch.

## Excluded Routes
- `/cars/electric/` (source preserved in `web/features/phase2/electric/page.tsx`)
- `/cars/hybrid/` (source preserved in `web/features/phase2/hybrid/page.tsx`)
- `/cars/brand/[brand]/` (source preserved in `web/features/phase2/brand/page.tsx`)

## Behavior When `features.phase2Pages = false`
- These pages are not built into `web/out/`.
- Excluded from `sitemap.xml`, `Navbar`, `Footer`, `Breadcrumbs`, internal links, JSON-LD `ItemList`, and `llms.txt`.

## Re-enabling Later
1. Set `features.phase2Pages: true` in `content/site.json`.
2. Move `web/features/phase2/electric/page.tsx`, `hybrid/page.tsx`, and `brand/page.tsx` back into `web/app/cars/electric/`, `web/app/cars/hybrid/`, and `web/app/cars/brand/[brand]/`.
3. Re-add category/brand links on `/cars/` and rebuild.
