# Tracking project progress — Glisan Akbari Hospital
- Client slug / profile: glisan-hospital (website-tracking-setup skill, clients/glisan-hospital/profile.md)
- Target hostname / platform / repo + branch: glisanhospitalpurnia.in / React + Vite SPA (Docker + nginx) / Nexeagle-HealthCareAI/Glisan_akbari_web, main
- Mode: full (healthcare, sensitive)
- Current live state: main fcc3deb (includes #13 WhatsApp tracking, #14 contact + route page views); GTM-W7X96NT4 published **version 5** (2026-12-02); GA4 G-LQCNM43FCR (property 565026499)
- Last updated: 2026-12-02
- Current stage: 2 — implementation (approved items done and verified live)
- Approved scope: Stage 1 read-only audit (owner request 2026-12-02)
- Next exact action: remaining optional items: define + activate the Internal Traffic filter (needs hospital/office static IP if any); update the CTA location dimension description; GTM trigger cleanup. Then Stage 4: Looker Studio report (GA4 + Search Console data now available) and first monthly health check.
- Blockers / owner action: none for access. GA4/GTM work uses only the hospital Google account in the Claude browser pane (GA4 account 416858976, GTM account 6406079238).
- Last health check / next health check: none / set in Stage 4

| Workstream | Status | Evidence / output | Approval |
|---|---|---|---|
| 1 Audit | done (GA4 Admin checks blocked) | tracking-audit.md | owner request 2026-12-02 |
| 2 Measurement plan | done (draft) | measurement-plan.md, event-schema.json (validated) | pending |
| 3 Website / CMS | done earlier (#13, #14 live); no new code proposed | live bundle | — |
| 4 GTM | v5 live (user-provided data capabilities OFF); v4 backed up; trigger cleanup optional | live gtm.js v5, analytics/backups/GTM-W7X96NT4_v4.json | publish approved 2026-12-02 |
| 5 GA4 | key events done (phone_click, whatsapp_click, once per session); settings checklist read (see below) | GA4 UI 2026-12-02 | approved 2026-12-02 |
| 6 Clarity | live via GTM tag "Microsoft Clarity - Official" (project znmf58nu7e, added in v6). Strict masking (served config content:false). v7: fires only on ^(www\.)?glisanhospitalpurnia\.in$ and not /preview; GA client/session IDs no longer passed. No consent banner (owner decision 2026-12-07); privacy notice names Clarity | live gtm.js v7 checked 2026-12-07 | Talha 2026-12-07 (decision card) |
| 7 QA / release | earlier QA 2026-12-01 below; Stage 1 runtime checks 2026-12-02 | tracking-audit.md | |
| 8 Reporting | pending | | |
| 9 Documentation / handover | pending | | |
| Ads add-on (optional) | not in scope | | |

## Decisions and approvals
| Date | Scope / decision | Approved by (source) |
|---|---|---|
| 2026-12-02 | Talha owns GTM account and approves tracking decisions; GA4 ID G-LQCNM43FCR; Search Console added | Talha (chat) |
| 2026-12-02 | Stage 1 read-only audit | Talha (chat) |
| 2026-12-02 | Mark whatsapp_click and phone_click as GA4 key events ("contact attempts", approved exception: no form on site) | Talha (chat: "Approve both") |
| 2026-12-02 | Turn off GA4 user-provided data collection (automatic email/phone/address detection) | Talha (chat: "Approve both") |
| 2026-12-02 | Claude makes the GA4 changes (not owner), using only the hospital Google account; never touch the DigitalTalha property | Talha (chat) |
| 2026-12-02 | Back up GTM v4 and publish the workspace with the one user-provided-data change | Talha (chat: "Yes, backup and publish") |
| 2026-12-02 | Event data retention 2→14 months; link Search Console to GA4 | Talha (chat: "Do both") |
| 2026-12-07 | Clarity: limit to live hostname, skip /preview, drop GA IDs, publish GTM v7; disclose in privacy notice; no consent banner for now | Talha (decision card) |
Never infer approval from silence.

## Tests and evidence (2026-12-02, Stage 1)
Headless Chromium, desktop + mobile, hits recorded but not sent: 1 page_view per load; home → /doctors adds exactly 1 page_view; whatsapp_click, phone_click, directions_click each 1 hit with cta_location=header; UTMs preserved; no PII, phone numbers or WhatsApp text in payloads; `_ga` cookies set on first load; no consent mode; no ads/Meta/Clarity hits. Published container v4 decoded: conversion rules only `purchase`; automatic user-provided data collection (email/phone/address) enabled; email redaction on; Google signals off.

## Changes made 2026-12-02 (hospital Google account only; DigitalTalha untouched)
| Where | Change | Before | After | Evidence | Rollback |
|---|---|---|---|---|---|
| GA4 565026499 → Events | phone_click marked key event | not key event | key event | GA4 toast + Key events tab | unstar in Events |
| GA4 565026499 → Events | whatsapp_click marked key event | not key event | key event | GA4 toast + Key events tab | unstar in Events |
| GA4 565026499 → Key events | counting for both | once per event | once per session | panel "Counting method (whatsapp_click)" shows once-per-session warning; same for phone_click | Change counting method |
| GA4 565026499 → Data collection | user-provided data collection | not available for Health industry (no switch) | unchanged | GA4 notice | — |
| GTM-W7X96NT4 → Settings | Allow user-provided data capabilities | ON (auto email/phone/address) | OFF, **published as version 5** "Turn off user-provided data (healthcare)" | GTM: "Version 5 is Live"; live gtm.js v5: __ogt_1p_data_v2 isEnabled=false | republish version 4 (backup in analytics/backups/) |
| GA4 565026499 → Data retention | Event data retention | 2 months | 14 months (user data stays 14) | page reload shows 14 months; takes effect within 24 h | set back to 2 months |
| GA4 565026499 → Product links | Search Console link | none | https://glisanhospitalpurnia.in/ (URL-prefix) ↔ stream 16365458258, linked 2026-12-02 by hospital account | Search Console links table | delete link |

Key events count from 2026-12-02 onward only (not retroactive).

## Release 2026-12-02: GTM version 5
- Backup: GTM v4 export saved to analytics/backups/GTM-W7X96NT4_v4.json (also ~/Downloads). SHA-256 of compact JSON matches the GTM export preview (13e7a68c…ec4ff). Lint: naming notes only.
- Published: version 5 "Turn off user-provided data (healthcare)", 1 change (Allow user-provided data capabilities → OFF), by the hospital account.
- Verified live: gtm.js version 5; __ogt_1p_data_v2 isEnabled=false (auto email/phone/address settings gone); conversion rules = purchase, phone_click, whatsapp_click.
- Smoke test (record-only, hits not sent): homepage 1 page_view; phone tap 1 phone_click to G-LQCNM43FCR; no findings.
- Note: container "Manage automatic event detection" lists outbound/scroll/download/history/form/video as enabled, but no such events reach GA4 (stream enhanced measurement shows page views only). Left unchanged; revisit only if duplicates ever appear.
- Rollback: GTM → Versions → version 4 → Publish. Key events: unstar in GA4 Admin → Events.

## GA4 settings read 2026-12-02 (read-only)
| Setting | Found | Recommendation |
|---|---|---|
| Property / stream | 565026499 "Glisan Hospital", stream 16365458258 https://glisanhospitalpurnia.in/, G-LQCNM43FCR | matches |
| Time zone / currency | India (GMT+05:30) / INR | ok |
| Industry | Health (Google restricts some data-sharing features) | ok |
| Event data retention | 14 months (changed 2026-12-02) | done |
| Custom dimension | "CTA location" (event, cta_location), description mentions only WhatsApp | ok; update description to include phone/directions (optional) |
| Internal traffic filter | exists, state Testing | define rule, test, then activate (approval needed) |
| Search Console link | linked 2026-12-02 (URL-prefix property) | done; GSC data appears in GA4 after a day or two. Note: a URL-prefix property covers only https://glisanhospitalpurnia.in/, not www or http variants |
| Enhanced measurement | page views only (stream), no scroll/click events received | ok (route tag owns SPA page views) |
| Google signals | off | keep off |

## Next session handoff
Start Stage 2 only after approval. Items: key events, user-provided data collection off, GA4 checklist, GTM v4 backup + trigger cleanup, consent decision, WhatsApp enquiry sheet.

---

## History: contact and campaign tracking release (written 2026-12-01, before this audit)
Note 2026-12-02: the "release approval pending" status below is out of date. The code is on main and GTM version 4 is published.


Release approval is pending. The candidate targets glisanhospitalpurnia.in, GitHub main at `495255c3d2b503305847f1a04620d80d222be936`, GTM container `GTM-W7X96NT4` and GA4 stream `G-LQCNM43FCR` (property `565026499`).

## Measurement

| User action | GA4 event | What to count |
| --- | --- | --- |
| Tap a telephone link on a public page | `phone_click` | One tap with a fixed `cta_location` |
| Tap a hospital directions link on a public page | `directions_click` | One tap with a fixed `cta_location` |
| Tap an existing WhatsApp consultation link | `whatsapp_click` | The existing event and button-location parameter |
| Load the site or move between published pages | `page_view` | One event per full load or page change, including Back and Forward |
| Open a tagged campaign link | Standard GA4 acquisition dimensions | Session source, medium, campaign and manual ad content |

The Google tag owns full-load page views. Enhanced Measurement is off in the hospital web stream. The website queues `site_route_view` for client-side changes to known public routes. The draft GTM tag sends it as `page_view` with the public URL, preceding public URL and public title. Route parameters omit query strings and fragments. Same-path changes, preview pages and unknown routes are excluded from the new route measurement. Avoid enabling automatic browser-history page views while this route tag is active.

Phone and directions taps reuse the existing GA4 site click tag. The click payload adds only the fixed location label. These events are contact attempts and stay out of the lead totals. Use Google Analytics traffic acquisition for website sessions and use Event count for the three specific tap events. The GA4 stream has email redaction enabled. Campaign links use public campaign labels with no visitor names, numbers, enquiry text or health details.

## Campaign links

Use lowercase, stable public values. Add UTMs to links that bring people to the website from elsewhere. Keep internal navigation links free of campaign tags.

| Placement | Destination and example tags |
| --- | --- |
| Instagram profile | `/?utm_source=instagram&utm_medium=social&utm_campaign=doctor_profile&utm_content=bio` |
| YouTube description | `/?utm_source=youtube&utm_medium=social&utm_campaign=doctor_profile&utm_content=description` |
| Camp handbill QR | `/contact?utm_source=camp_poster&utm_medium=qr&utm_campaign=baliya_belon_20261213&utm_content=handbill` |

These are campaign link examples. The incoming tags use native GA4 attribution. The default Traffic acquisition report can show session source, medium and campaign once the data is processed. The confirmed receipt of an enquiry is a separate outcome.

## QA on 1 December 2026

- Live baseline with GTM version 3 recorded one initial homepage page view with test UTMs. Visiting the doctors page using the site navigation and then using Back and Forward produced no additional page views.
- The branch passed TypeScript, the production-format build for 50 pages, the existing five site checks and the focused website analytics check.
- The local build and unpublished GTM workspace produced one `phone_click`, one `directions_click` and one existing `whatsapp_click`. Tag Assistant showed the `header` value for each. The hit payloads used normal page context and no raw contact-link fields. The loopback fixture prevented actual calls, directions navigation and WhatsApp handoffs. The focused check also covers the mobile location label.
- Tag Assistant showed one base-tag firing per observed full load and four separate route page views from the tested homepage, doctors and Urology navigation, including Back and Forward. The four route hits showed the expected URLs and referrers without query strings. The focused check covers same-path suppression and private or unknown route exclusions.
- GA4 DebugView received the single phone, directions and WhatsApp events and all seven observed page views, including three full loads and four route changes. The initial test page-view URL in GA4 carried `utm_source`, `utm_medium`, `utm_campaign` and `utm_content`. The legacy hospital and services redirects retained the test campaign values. Normal Traffic acquisition reporting for these test values has not been checked after processing.
- Tag Assistant preview was stopped after testing. The previous published container is backed up as `GTM-W7X96NT4_v3.json`.

## Release and rollback

The isolated GTM workspace is **Contact and campaign tracking QA** (workspace 5). It shows one modified trigger and five additions. The modified trigger adds `directions_click`. The additions are the route tag, its trigger and three Data Layer variables. The website branch is `updates/contact-campaign-tracking`.

After explicit approval, publish the GTM workspace, open and verify the website PR, and deploy from main. Then smoke-test the live clicks, internal page views and a labelled UTM landing. For full rollback, revert the website release and republish GTM version 3.
