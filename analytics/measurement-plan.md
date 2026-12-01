# Measurement plan — Glisan Akbari Hospital
Client: glisan-hospital · https://glisanhospitalpurnia.in · Site type: booking/consultation + local contact actions · Mode: Full (healthcare) · Version: draft 1 · 2026-12-02

Business goals (proposed, owner to confirm): know which sources (Google search, Instagram, YouTube, health camps, posters) bring people who contact the hospital, and which pages and buttons they use to contact it.

Lead definition (proposed): the website has no form; consultations are booked over WhatsApp or phone. The website can only see the **tap**. So:
- **Contact attempt** (tracked in GA4) = `whatsapp_click` or `phone_click`.
- **Confirmed enquiry** (tracked by the hospital, not GA4) = a WhatsApp chat that starts with the website's pre-filled message, counted weekly in a sheet. No patient data goes to Google.

## Events
| Event | Producer | Trigger | Parameters (allowed values) | Key event? | Priority | Test ID | Status |
|---|---|---|---|---|---|---|---|
| page_view | Google tag (full loads) + GTM route tag (`site_route_view`) | page load; new public route | standard; route tag sets page_location/referrer/title without query strings | No | Core | T-02, T-03 | live |
| whatsapp_click | site code → GTM GA4 event tag | tap on WhatsApp booking button | cta_location (header, menu, footer, mobile_bar, homepage_hero, homepage_visit, doctor_directory, doctor_profile, department, service_page, visit_cta) | **Proposed yes**, "contact attempt", once per session | Core | T-04 | live (not key event) |
| phone_click | site code → GTM | tap on `tel:` link | cta_location (header, footer, mobile_bar, homepage_hero, homepage_visit, page_content) | **Proposed yes**, "contact attempt", once per session | Core | T-05 | live (not key event) |
| directions_click | site code → GTM | tap on hospital Google Maps link | cta_location (same as phone) | No (micro) | Core | T-06 | live |
No new website events are proposed. Doctor and department interest is already visible from page_view paths (`/doctors/...`, care pages), so no condition-specific parameters are needed, which fits the healthcare privacy rules.
Machine-readable version: `event-schema.json` (validated 2026-12-02: no errors; one expected warning for click key events).

## GA4 settings and enhanced measurement decisions
| Setting | Current | Proposed |
|---|---|---|
| Enhanced measurement | not producing events (verified by behavior) | keep off; route tag owns SPA page views |
| Key events | only default `purchase` | add whatsapp_click, phone_click (once per session) |
| User-provided data collection | on, automatic email/phone/address detection | **off** |
| Email redaction | on | keep |
| Google signals | off | keep off |
| Data retention | unknown (blocked) | 14 months |
| Custom dimension `cta_location` (event scope) | unknown (blocked) | register if missing |
| Internal traffic filter | unknown | define for hospital/agency static IPs if any; document dynamic-IP limits |
| Search Console link | owner says property added; link unknown | link GA4 ↔ Search Console |
| Time zone / currency | unknown | Asia/Kolkata, INR |
| Unwanted referrals | n/a (no payment or booking domain) | none |

## Attribution and UTM standards
Keep the conventions already in PROGRESS.md: lowercase, stable values, no names/numbers/health details. Build links with `utm_builder.py`. Examples: Instagram bio `utm_source=instagram&utm_medium=social&utm_campaign=doctor_profile&utm_content=bio`; health-camp QR `utm_source=camp_poster&utm_medium=qr&utm_campaign=<camp>_<yyyymmdd>`. For Google Business Profile use `utm_source=google&utm_medium=organic&utm_campaign=gbp-listing`.

## Privacy and consent
Visitors: India. Sensitive site rules apply (`consent-privacy.md` §5): no ad pixels on condition/treatment/doctor pages without the hospital's written approval, no condition names in parameters, Clarity off unless Strict masking and consent are in place. GA4 currently runs without a consent banner; recommended minimum: privacy policy names Google Analytics; a consent notice before any future ads pixel or recording tool (DPDP Rules phasing in). Owner decision.

## Ads conversions
Not in scope (no Google Ads / Meta on the site). If ads start, use the Ads add-on; Meta's health & wellness restrictions may limit lower-funnel optimization.

## Deferred features and cost assumptions
Appointment form (code exists, unused): needs privacy review and a confirmed-success `generate_lead` design before going live. Looker Studio report and health-check cadence in Stage 4. All free tiers.

## Approval checkpoint
Approve or change: (1) contact clicks as key events, (2) turning off automatic user-provided data collection, (3) GA4 settings above, (4) consent approach, (5) WhatsApp enquiry count sheet. Then Stage 2 starts.
