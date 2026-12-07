# Migration Progress Report

**Branch:** `feat/seo-geo-restructure`
**Hosting Target:** Netlify (`output: "export"`, `publish: "out"`)

---

## Step 1: Content Provenance Audit (Completed)
- Audited all factual claims in `MogesProfileSection.tsx`, all 4 `/ev/` guides, `content/faq.json`, and `consultancy/page.tsx` into `docs/CONTENT_AUDIT.md`.

## Step 2: Final Launch Route Structure & Content Gating (Completed)
- Added `features.phase2Pages: false` in `content/site.json`; moved `/cars/electric/`, `/cars/hybrid/`, and `/cars/brand/[brand]/` to `web/features/phase2/` and documented in `docs/PHASE2_PAGES.md`.
- Replaced all `(c)` claims with dev-only `<VerifyPlaceholder />` (`[[VERIFY: topic]]` hidden in production builds).
- Split `/about/` (business-only) and `/about/moges/` (`noindex` while `expert.name` is `null`; portrait hidden when `expert.photo` is `null`; no `/images/moges.webp` portrait fallback).
- Gated all 4 `/ev/` guides (`status: "draft"`, `noindex`) and `/ev/` (`noindex` until >= 2 guides published), plus `/consultancy/` (`noindex` while `servicesVerified: false`).
- Downgraded `test-cycle-range` to `verified: false` in `content/faq.json`; Home `/` shows only the 2 owner-provided FAQs (`new-vehicle-availability`, `consultancy-support`) and follows the exact 10-section order.
- Added shared `<AuthorBox />`, updated all page titles, and rebuilt `Navbar`, `Footer`, `sitemap.ts`, and `llms.txt` from the published route set only.
