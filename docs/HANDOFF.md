# Moges Motors SEO & GEO Refactor — Handoff (`docs/HANDOFF.md`)

**Branch:** `feat/seo-geo-restructure`
**Framework:** Next.js 15 App Router (Static Export `output: "export"`) in `web/`
**Legacy App:** `car-web/` (preserved intact until cutover)

---

## 1. Routes Built
- `/` — Home (Hero, Who We Are / Advisor teaser, Electric & Hybrid Vehicles, Why Moges Motors, At a Glance GEO block, Contact)
- `/cars/` — Inventory Hub with URL-based filters
- `/cars/electric/` — Electric Vehicles category
- `/cars/hybrid/` — Hybrid Vehicles category
- `/cars/brand/[brand]/` — Brand pages (`volkswagen`, `byd`, `toyota`, `leopard`)
- `/cars/[slug]/` — Vehicle detail pages (6 seeded vehicles, `NewCondition` schema, spec table, FAQ, inquiry form)
- `/ev/` — EV Knowledge Hub ("Electric cars in Ethiopia")
- `/ev/real-world-range-addis/`, `/ev/buying-guide-ethiopia/`, `/ev/charging-addis/`, `/ev/ev-vs-hybrid-vs-petrol/` — 4 Answer-first GEO guides
- `/consultancy/` — Car Consultancy & Advisory
- `/about/` — Profile ("Who is Moges" side-by-side layout), verified stats, At a Glance
- `/contact/` — Full NAP, both `tel:` links, EmailJS inquiry form, Google Map + fallback link
- `/robots.txt`, `/sitemap.xml`, `/llms.txt`, custom `/_not-found`

---

## 2. Environment Variables Required (No Secrets Stored)
Configure these in Netlify Site Settings → Environment variables (and locally in `web/.env.local` for testing):

- `NEXT_PUBLIC_ROBOTS` — Set automatically in `netlify.toml` (`index,follow` in production; `noindex,nofollow` on `deploy-preview` and `branch-deploy`)
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 Measurement ID (e.g. `G-XXXXXXXXXX`)
- `NEXT_PUBLIC_GSC_VERIFICATION` — Google Search Console HTML meta verification token
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID` — EmailJS Service ID
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` — EmailJS Template ID
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` — EmailJS Public Key

---

## 3. Data Fields Still `null` / Items to Verify
See `docs/CONTENT_GAPS.md` and `docs/CLAIMS_TO_VERIFY.md` for full details:
- `content/site.json`: `address.street`, `email`, `hours`, `social.tiktok`, `social.whatsapp`, `servicesVerified`, `expert` (`name`, `title`, `bio`, `photo` for the "Who is Moges" profile).
- `content/vehicles.json`: `priceConfirmedOn`, `rangeTestCycle` (`CLTC`/`WLTP`/`EPA`), `rangeKm` for `2025-leopard-03`, `batteryKwh`, `dcFastChargeKw`, `acChargeKw`, `warrantyVehicle`, `warrantyBattery`, `afterSales`, `deliveryCondition`, `expertNote`, and `Leopard 03` exact manufacturer/model name.
- `content/verified/`: Add owner-verified Ethiopian EV duty/tax, charging locations, and running-cost notes to expand the 4 EV guides.

---

## 4. Netlify Cutover Checklist
1. **Confirm current deployment method:** Verify whether `mogesmotors.works` on Netlify is currently deployed via Git integration (pointing at `car-web/`) or manual drag-and-drop.
2. **Preview & Local Review:** Test locally via `cd web && npm run build && npx serve out` (or `npx netlify dev`) before merging `feat/seo-geo-restructure` into `main`.
3. **Update Build Settings in Netlify:** Ensure `netlify.toml` at repo root is active (`base = "web"`, `command = "npm run build"`, `publish = "out"`).
4. **Set Environment Variables:** Add `NEXT_PUBLIC_EMAILJS_*`, `NEXT_PUBLIC_GA_ID`, and `NEXT_PUBLIC_GSC_VERIFICATION` in Netlify UI.
5. **Primary Domain & `www` Redirect:** In Netlify Domain Management, set `mogesmotors.works` as primary and configure `www.mogesmotors.works` → `https://mogesmotors.works` 301 redirect.
6. **HTTPS:** Verify automatic Let's Encrypt SSL certificate and "Force HTTPS" are active.
7. **404 & Headers:** Confirm custom `404.html` renders on unknown paths and `netlify.toml` security/cache headers are returned.
8. **Rollback Plan:** If anything unexpected occurs after cutover, use Netlify **Deploys** → select the previous production deploy → **Publish deploy** for instant rollback.

---

## 5. Suggested Next Phase (Phase 2 Content & Growth)
- Populate `expert` photo & bio in `content/site.json` for "Who is Moges".
- Add Amharic (`/am/`) localized pages (namespace reserved).
- Add head-to-head comparison pages (e.g., BYD Song Plus vs. VW ID.4 Crozz Pro).
- Collect verified Google Business Profile reviews before enabling any review schema.
