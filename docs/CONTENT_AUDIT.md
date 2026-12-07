# Content Provenance Audit (`docs/CONTENT_AUDIT.md`)

Audit of all factual claims currently rendered in:
1. "Who is Moges" profile (`web/components/MogesProfileSection.tsx`, used on `/` and `/about/`)
2. All 4 `/ev/` guides (`web/app/ev/[slug]/page.tsx`)
3. Vehicle & Home FAQs (`content/faq.json`, rendered on `/cars/[slug]/`; Home FAQ not yet rendered on `/`)
4. Consultancy page (`web/app/consultancy/page.tsx`)

**Classification Key:**
- **(a) Owner-provided:** Explicitly provided in `car-web/`, `ANTIGRAVITY_TASK_moges_motors_seo_geo.md` Final Decisions, or user messages.
- **(b) In `content/verified/`:** Supported by a verified research file in `content/verified/` (currently empty; only `README.md` exists).
- **(c) Unverified / Model-written:** Written by the AI model without owner confirmation or a `content/verified/` source.

---

## 1. "Who is Moges" Profile (`web/components/MogesProfileSection.tsx`)

| Claim | Source / Location | Class | Citation / Reason |
|---|---|---|---|
| Heading: "Who is Moges" + side-by-side photo slot | `MogesProfileSection.tsx` L23-46 | (a) | User request ("profile section where his photo and who is moges will be displayed side by side") |
| Eyebrow: "Founder & EV Advisor Profile" | `MogesProfileSection.tsx` L41 | (c) | Model-written title/role ("Founder"); `site.json` `expert.name` and `expert.title` are `null` |
| Fallback image `/images/moges.webp` used in portrait slot | `MogesProfileSection.tsx` L24 | (c) | Model used business logo `moges.webp` as placeholder while `expert.photo` is `null` |
| Operates in Bole, Atlas, Addis Ababa as "EV specialist dealer and expert car advisor in Addis Ababa." | `MogesProfileSection.tsx` L57, L66 | (a) | `ANTIGRAVITY_TASK` Final Decision #3 & `car-web/Contact.jsx` |
| "Our focus is helping buyers in Ethiopia choose brand-new electric and hybrid vehicles with clear specifications, honest pricing, and practical charging guidance." | `MogesProfileSection.tsx` L57 | (c) | Model-written bio fallback ("honest pricing, and practical charging guidance"); `expert.bio` is `null` |
| EV brands listed from `vehicles.json` (`Volkswagen, BYD, Toyota, Leopard`) | `MogesProfileSection.tsx` L74 | (a) | Derived from `car-web/src/components/Service/data.js` (`Leopard` manufacturer still `TODO(verify)`) |
| Primary phone `+251 909 262 626` | `MogesProfileSection.tsx` L92 | (a) | `ANTIGRAVITY_TASK` Final Decision #8 & `car-web/Contact.jsx` |

---

## 2. Four `/ev/` Guides (`web/app/ev/[slug]/page.tsx`)

### Guide 1: `/ev/real-world-range-addis/`
| Claim | Location | Class | Citation / Reason |
|---|---|---|---|
| "Real-world EV range in Addis Ababa depends on the manufacturer test cycle (CLTC, WLTP, or EPA), stop-and-go traffic, elevation changes, and climate control usage." | L35 | (c) | Model-written explanation; no `content/verified/` file |
| "Models imported from China frequently quote CLTC figures, which tend to be higher than European WLTP or US EPA estimates for the same battery size." | L41 | (c) | Model-written general EV claim; not in `content/verified/` |
| "Frequent urban congestion, hill climbs across the city, air-conditioning or heater use, and tire pressure all influence daily energy consumption." | L45 | (c) | Model-written Addis Ababa driving claim; not in `content/verified/` |
| Comparison table of `2025 BYD Song Plus` (605 km), `2025 BYD Seagull` (405 km), `2023 VW ID.4 Crozz Pro` (565 km) & ETB prices | L238-259 | (a) | Seeded from `car-web/src/components/Service/data.js` |

### Guide 2: `/ev/buying-guide-ethiopia/`
| Claim | Location | Class | Citation / Reason |
|---|---|---|---|
| "Buying an electric car in Ethiopia starts with matching vehicle range, seating, and charging compatibility to your daily driving needs, then confirming final ETB pricing, warranty coverage, and delivery terms..." | L61 | (c) | Model-written buying workflow / warranty & delivery promise; not in `content/verified/` or owner-confirmed |
| "Decide whether you need a compact city EV like the BYD Seagull or a family SUV such as the VW ID.6 Crozz Pro or Toyota bZ4X." | L67 | (a) / (c) | Models are (a) from `data.js`; body-type classification ("compact city EV", "family SUV") is (c) (`bodyType` is `null` in `vehicles.json`) |
| "Always verify current ETB pricing, vehicle and battery warranty documentation, and included charging accessories directly with the showroom..." | L71 | (c) | Model-written warranty/accessories guidance; not in `content/verified/` |
| Comparison table of `2024 Toyota bZ4X`, `2023 VW ID.6 Crozz Pro`, `2025 BYD Seagull` | L238-259 | (a) | Seeded from `car-web/src/components/Service/data.js` |

### Guide 3: `/ev/charging-addis/`
| Claim | Location | Class | Citation / Reason |
|---|---|---|---|
| "Most EV owners in Addis Ababa rely primarily on overnight home AC charging, supplementing with public or workplace chargers when needed." | L87 | (c) | Model-written local charging behavior claim; no `content/verified/` file |
| "Have a qualified electrician inspect your breaker capacity and grounding before installing a dedicated wallbox." | L93 | (c) | Model-written electrical advice; not in `content/verified/` |
| "Confirm whether the vehicle uses GB/T or CCS2 charging standards and check which portable or wall-mounted AC charger is supplied with the vehicle." | L97 | (c) | Model-written connector standard & charger-inclusion claim; not in `content/verified/` |
| Comparison table of `2025 BYD Seagull`, `2025 BYD Song Plus`, `2024 Toyota bZ4X` | L238-259 | (a) | Seeded from `car-web/src/components/Service/data.js` |

### Guide 4: `/ev/ev-vs-hybrid-vs-petrol/`
| Claim | Location | Class | Citation / Reason |
|---|---|---|---|
| "Fully electric vehicles suit drivers with reliable home charging and predictable city commutes, while hybrids offer added flexibility for frequent long-distance highway trips..." | L113 | (c) | Model-written comparison & suitability opinion; not in `content/verified/` |
| "If most of your driving is within Addis Ababa and you can charge at home or work, a battery electric vehicle delivers quiet operation and zero tailpipe emissions." | L119 | (c) | Model-written suitability & performance claim; not in `content/verified/` |
| "Drivers who regularly travel outside the city without planned charging stops often prefer a hybrid model for combined electric efficiency and fuel range backup." | L123 | (c) | Model-written hybrid suitability opinion; not in `content/verified/` |
| Comparison table of `2023 VW ID.4 Crozz Pro`, `2025 Leopard 03`, `2025 BYD Song Plus` | L238-259 | (a) | Seeded from `car-web/src/components/Service/data.js` |

*(Note: All 4 guides also display `By Moges Motors team` and `Last updated: 2026-12-07`; author fallback is per task spec when `expert.name` is `null`, and the date is the build/authoring date.)*

---

## 3. Vehicle FAQs & Home FAQ (`content/faq.json`)

| ID / Claim | Where Used | Class | Citation / Reason |
|---|---|---|---|
| `new-vehicle-availability`: "Are the vehicles at Moges Motors brand new?" → "Yes. Moges Motors specializes in brand-new electric and hybrid vehicles. Contact our showroom in Bole, Atlas, Addis Ababa to confirm current stock and delivery timelines." | `/cars/[slug]/`, `/ev/[slug]/` | (a) | `ANTIGRAVITY_TASK` Final Decision #2 ("Inventory is NEW cars only, EV-focused") + `car-web/Contact.jsx` |
| `test-cycle-range`: "Why does real-world EV range in Addis Ababa differ from brochure figures?" → "Listed manufacturer range figures depend on the test cycle used (such as CLTC, WLTP, or EPA), as well as local driving speed, elevation changes, and climate control usage." | `/cars/[slug]/`, `/ev/[slug]/` | (c) | Model-written technical explanation; not in `content/verified/` |
| `consultancy-support`: "Does Moges Motors offer car buying advisory in addition to vehicle sales?" → "Yes. Alongside our showroom inventory, Moges Motors provides car buying advisory..." | `/cars/[slug]/`, `/ev/[slug]/` | (a) | `ANTIGRAVITY_TASK` Final Decision #3 ("works as a car advisory/consultancy as well as a dealer") |
| `charging-home-vs-public`: "What should I check before charging an EV at home in Addis Ababa?" → "Verify the vehicle's charging port standard, included AC charger specifications, and your home electrical setup..." | `content/faq.json` (currently `verified: false`, hidden) | (c) | Model-written charging advice; not in `content/verified/` |
| Home FAQ section on `/` | `web/app/page.tsx` | N/A | Not yet rendered on `/` (planned for Step 2) |

---

## 4. Consultancy Page (`web/app/consultancy/page.tsx`)

| Claim | Location | Class | Citation / Reason |
|---|---|---|---|
| Positioning: "EV specialist dealer and expert car advisor in Addis Ababa." | L53 | (a) | `ANTIGRAVITY_TASK` Final Decision #3 |
| "Whether you are buying your first electric vehicle or comparing hybrid options, our advisors in Bole, Atlas help you make an informed decision with clear, factual guidance." | L53-55 | (c) | Model-written advisory copy (note `servicesVerified` is `false` in `site.json`) |
| Service 1: "EV & Hybrid Model Selection Advisory — One-on-one consultation to match vehicle range, seating capacity, and charging needs to your daily driving in Addis Ababa." | L21-23 | (c) | Model-written service card; `servicesVerified` is `false` in `site.json` |
| Service 2: "New Vehicle Sales & Specification Walkthrough — Clear overview of available brand-new EV and hybrid models, listed ETB pricing, and confirmed specifications." | L26-28 | (c) | Model-written service card; `servicesVerified` is `false` in `site.json` |
| CTA: "Call +251 909 262 626 or send us a message to schedule a showroom visit." | L80-81 | (a) | Primary phone from `site.json` / `car-web/Contact.jsx` |
