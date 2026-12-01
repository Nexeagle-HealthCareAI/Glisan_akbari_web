# Hospital contact and campaign tracking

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
