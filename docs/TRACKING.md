# Analytics & Event Tracking (`docs/TRACKING.md`)

## Setup
- Google Analytics 4 is loaded via `NEXT_PUBLIC_GA_ID` in `web/components/GoogleAnalytics.tsx`.
- When `NEXT_PUBLIC_GA_ID` is unset or empty, GA4 scripts are skipped silently.
- Google Search Console verification meta tag is configured via `NEXT_PUBLIC_GSC_VERIFICATION` in `web/app/layout.tsx`.

## Custom Events
All custom events are dispatched through `trackEvent()` in `web/lib/analytics.ts` and `TrackedLink` in `web/components/TrackedLink.tsx`.

| Event Name | Trigger | Parameters |
|---|---|---|
| `click_call` | Clicking any `tel:` phone link (Navbar, Hero, Home, Vehicle Detail, About, Consultancy, Contact, Footer) | `location`, `phone` (optional), `vehicle_slug` (optional) |
| `click_telegram` | Clicking the Telegram link | `location`, `vehicle_slug` (optional) |
| `click_whatsapp` | Clicking a WhatsApp link (when configured in `site.json`) | `location`, `vehicle_slug` (optional) |
| `view_vehicle` | Clicking "View Details" on a vehicle card | `vehicle_slug` |
| `submit_inquiry` | Successful EmailJS form submission | `vehicle_slug` (when submitted from a vehicle page) |
