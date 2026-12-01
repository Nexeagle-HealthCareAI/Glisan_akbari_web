# Tracking audit — Glisan Akbari Hospital
Client: glisan-hospital · Hostname: https://glisanhospitalpurnia.in · Date: 2026-12-02 · Inspector: Claude (website-tracking-setup v2) · Mode: Full (sensitive healthcare site) · Environment: live production, read-only

Method: static scan (`scan_site.py`), source review of `origin/main` (fcc3deb), live bundle and published GTM container inspection, headless browser runs on desktop and mobile with tracking hits **recorded locally and not sent** to GA4 (no test visits added to reports), lint of the v3 GTM backup. No settings, code or containers were changed. No form was submitted.

## Verified identities and access
| Item | Value | Matches profile? | Evidence | Status |
|---|---|---|---|---|
| Hostname | glisanhospitalpurnia.in | yes | live fetch 200 | verified |
| Platform | React + Vite SPA, prerendered pages, Docker + nginx serving `dist/` | yes | repo, live HTML (`#root`, module bundle) | verified |
| Repository | Nexeagle-HealthCareAI/Glisan_akbari_web, main fcc3deb | yes | `git log origin/main` | verified |
| Live code = main | live bundle contains route + contact tracking from #13/#14 | yes | `index-DQUyg9_-.js` strings | verified (bundle hash not mapped to a commit) |
| GTM container | GTM-W7X96NT4, **published version 4** | yes | live `gtm.js` | verified; owner owns account |
| GA4 measurement ID | G-LQCNM43FCR (only destination in container) | yes | live `gtm.js`, runtime hits | verified |
| GA4 property | 565026499 | — | earlier PROGRESS.md | inferred; GA4 UI not reachable |
| Google Ads / Meta / Clarity | none | yes | container + runtime: no hits | verified absent |
| Search Console | added (owner) | — | owner statement | GA4 link not checked (blocked) |
| Consent tool | none | — | static scan + runtime | verified absent |
| Cross-client IDs | none (no DigitalTalha IDs on site) | yes | scan + runtime with `--client` | verified |

## Inventory
| Component | Current state | Producer | Evidence | Status |
|---|---|---|---|---|
| Full-load page views | 1 per load | Google tag (GTM, gtm.js) | runtime: 1 page_view on load | verified |
| Route page views | 1 per new public route, query strings stripped | site `site_route_view` → GTM GA4 tag sends `page_view` | runtime: home → /doctors = 2 page_views total, no duplicate | verified |
| Enhanced measurement | Not producing events (no scroll/outbound/history hits observed) | — | runtime with scroll + outbound clicks | verified by behavior; stream toggles not seen |
| WhatsApp booking clicks | `whatsapp_click` + `cta_location` | site code → GTM GA4 event tag | runtime hit `cta_location=header`, desktop + mobile | verified |
| Phone taps | `phone_click` + `cta_location` | site code → GTM | runtime hit `cta_location=header` | verified |
| Directions taps | `directions_click` + `cta_location` | site code → GTM | runtime hit `cta_location=header` | verified |
| Campaign tags (UTM) | preserved on landing page_view | Google tag | runtime: dl kept utm_* | verified |
| Payload privacy | only page URL/title + fixed `cta_location`; no phone numbers, WhatsApp text or link URLs | — | decoded hits | verified |
| Forms | none rendered. `AppointmentForm`/`BookingModal` exist in code but are imported by no page | — | `git grep` on main | verified |
| Key events | only GA4 default `purchase`; **no contact event is a key event** | GA4 | conversion rules in published container | verified (UI not seen) |
| User-provided data collection | **automatic detection of email, phone, address enabled** | GA4/Google tag | `__ogt_1p_data_v2` in published container | verified in config; UI not seen |
| Email redaction | on | GA4 | container `__ccd_auto_redact` | verified |
| Google signals | off in all regions | GA4 | container regscope | verified |
| Cookies before any choice | `_ga`, `_ga_LQCNM43FCR` set on first load | — | runtime | verified |

## Issues
| Priority | Finding | Evidence | Impact (plain English) | Recommended fix |
|---|---|---|---|---|
| High | No key events for contact actions | container conversion rules = `purchase` only | GA4 shows 0 conversions; you can't see which sources bring patients' WhatsApp/phone contacts | Mark `whatsapp_click` and `phone_click` as key events, labelled "contact attempts" (not bookings), counted once per session. Needs your approval as an exception to the "clicks aren't leads" rule, because the site has no form. |
| High | Automatic user-provided data collection is on (email/phone/address detection) | `__ogt_1p_data_v2` with auto email/phone/address = True | On a hospital site Google may try to pick up patients' contact details from pages. No ads use it today, so it adds risk with no benefit | Turn off in GA4 Admin → Data collection → User-provided data collection (or turn off automatic detection). Approval needed. |
| Medium | Records out of date: earlier PROGRESS.md says "release approval pending", but code (#13/#14) and GTM v4 are live; no v4 backup | live bundle, `gtm.js` version 4, only v2/v3 exports in Downloads | Rollback point and history unclear | Export GTM v4 as backup; PROGRESS.md updated in this audit |
| Medium | No consent notice/tool; GA cookies set before any choice | runtime cookies | India's DPDP Rules are phasing in; ad pixels or recordings later would need consent first | Decide approach now (at minimum: privacy policy names GA4; consent banner before any ads pixel/Clarity). Owner decision. |
| Medium | GA4 property settings not checked: data retention, custom dimension `cta_location`, internal traffic, Search Console link, time zone/currency | browser not signed in to Google | Unknown: retention may be 2 months; `cta_location` may not show in reports | Sign in to Google in the browser pane, then I check (read-only) |
| Low | Dead appointment form collects name, phone, age, reason, notes | `AppointmentForm.tsx` | If re-enabled, health data + PII risk, and no lead event exists for it | Before re-enabling: privacy review + `generate_lead` design (separate approval) |
| Low | GTM event trigger also matches `booking_click` and `generate_lead`, which the site never sends | trigger regex | Harmless now; confusing later | Clean up in the next GTM change |
| Info | Naming in v3 tags doesn't follow `GA4 \| Event \| …` convention | lint | Readability only | Optional |

## Missing access and unknowns
- GA4 Admin and GTM UI: the in-app browser isn't signed in to Google. Everything about GA4 settings above comes from the public published container or behavior, not the Admin screens.
- Real enquiry outcomes happen inside WhatsApp and on the phone, outside the website. GA4 can only see the tap.
- Which commit exactly produced the live bundle (no build hash mapping).

## Recommended scope, mode and owner decisions
Mode stays **Full** (healthcare). The base tracking is in good shape, so Stage 2 is small:
1. Key events decision (contact attempts).
2. Turn off automatic user-provided data collection.
3. GA4 settings checklist (retention 14 months, `cta_location` custom dimension, internal traffic, Search Console link).
4. GTM v4 backup + trigger cleanup.
5. Consent approach decision.
6. Optional, recommended: weekly count of WhatsApp chats that start with the website's pre-filled message, kept by the hospital in a simple sheet. This gives real enquiry numbers without sending any patient data to Google.

## Approval checkpoint
Stage 1 is complete except the blocked GA4 Admin checks. Nothing has been changed. Approval needed for each Stage 2 item above.
