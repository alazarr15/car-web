# Content Gaps (`docs/CONTENT_GAPS.md`)

All `(c)` model-written/unverified claims from `docs/CONTENT_AUDIT.md` have been replaced with dev-only `[[VERIFY: topic]]` placeholders (`VerifyPlaceholder`) or gated behind `verified: false` / `status: "draft"` / `servicesVerified: false` until owner input or `content/verified/` files are provided.

## 1. Business, Profile & Consultancy (`content/site.json`)
- `expert` (`name`, `role`, `bio`, `photo`, `background[]`, `opinions[]`, `sameAs[]`): Required to publish `/about/moges/` (`index,follow`), enable `Person` schema, and display the "Who is Moges" teaser on `/`.
- `story`: Optional company story for `/about/`.
- `servicesVerified` & `consultancy-services`: Owner-confirmed service list required to publish `/consultancy/` (`index,follow`) and `Service` schema.
- `address.street`, `email`, `hours`, `social.whatsapp`, `social.tiktok`.

## 2. Vehicle Specifications (`content/vehicles.json`)
- `priceConfirmedOn`, `rangeTestCycle` (`CLTC` | `WLTP` | `EPA`), `rangeKm` for `2025-leopard-03`.
- `bodyType`, `batteryKwh`, `dcFastChargeKw`, `acChargeKw`, `color`, `vin`.
- `warrantyVehicle`, `warrantyBattery`, `afterSales`, `deliveryCondition`, `expertNote`.
- `Leopard 03` manufacturer and exact model name (`TODO(verify)`).

## 3. Verified Research for EV Guides (`content/verified/`) & FAQs (`content/faq.json`)
- `test-cycle-range-explanation` (downgraded to `verified: false` in `faq.json`)
- `charging-home-vs-public` (`verified: false` in `faq.json`)
- `real-world-range-addis-factors` (Guide 1 — `status: "draft"`)
- `ethiopia-ev-buying-steps`, `ethiopia-ev-duty-tax`, `warranty-delivery-terms` (Guide 2 — `status: "draft"`)
- `home-charging-addis`, `public-charging-addis`, `charging-port-standards` (Guide 3 — `status: "draft"`)
- `fuel-vs-electricity-cost-ethiopia`, `ev-vs-hybrid-suitability` (Guide 4 — `status: "draft"`)
