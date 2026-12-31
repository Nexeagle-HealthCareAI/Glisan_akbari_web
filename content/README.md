# Content

These files hold the parts of the website that people edit without touching code.

| File | What it holds |
|---|---|
| `site.json` | Hospital details: phone, WhatsApp number, email, website, consultation timings, emergency note, short description, medical disclaimer |
| `faqs.json` | The questions and answers on the FAQ page |
| `blog.json` | Blog articles, drafts and published |
| `doctors.json` | The doctors on the Our doctors page (Dr Noori's rating follows his Google profile in `src/data/config.ts`) |
| `camps.json` | Health camps. The Health camps page and its footer link appear only while at least one camp is upcoming |
| `notices.json` | Short notices shown at the top of every page between their start and end dates |
| `testimonials.json` | Patient stories on the home page, only with the patient's consent on record |
| `services.json` | Changed text for a service page, by service id (`srv-1`…); fields left out keep the page's own text |
| `redirects.json` | Old addresses sent to new ones, for example an article whose address changed |
| `locations.json` | Areas the hospital serves, each with its own page at `/areas/<slug>`; the pages and footer link appear only when there is at least one |
| `hi/` | The Hindi pages' text (`/hi`, `/hi/contact` and so on). **Not written by the CRM**: see below |

They are written by the Website page of the NexMarket CRM when something is published there. They can also be edited by hand.

Every file is checked when the site builds (`src/data/content.ts`). A mistake stops the build with a plain message naming the file and the problem, so it never reaches the live site. For example:

    content/blog.json: article "Kidney Stone!" needs a "slug" in lowercase letters, numbers and hyphens only.

## Rules

**`site.json`**: every field is required. `phone` is the 10-digit number with no `+91`, spaces or dashes. A value still waiting for the hospital is written as `[PLACEHOLDER: ...]` and shows as a placeholder on the site.

**`faqs.json`**: each question needs a unique `id`, a `question`, an `answer`, and a `category` of `appointment`, `consultation`, `hospital` or `medical`. A question or answer that still contains `[PLACEHOLDER` is left off the public FAQ page.

**`blog.json`**: see `BLOG_PUBLISHING.md` for a full example. In short:

- `slug`: lowercase letters, numbers and hyphens; unique. The page is `/blogs/<slug>`.
- `departmentId`: `urology`, `ent`, `general-medicine`, `anesthesiology` or `neurology`.
- `status`: `draft` (no public page) or `published`.
- `publishedAt`: `YYYY-MM-DD`.
- `author` is required; `reviewedBy` only when a clinician really reviewed it (the page shows it only when the name starts with "Dr").
- `image`, if present, needs a `src` starting with `/` and a description in `alt`.
- At least one section; each section has a `heading` and `paragraphs` and/or `points`.
- `references`, if present, need a `label` and an `https` `url`.
- Optional: `reviewedOn` (`YYYY-MM-DD`, shown with the reviewer), `language` (`hi` or `bn` for a Hindi or Bengali version), `translationOf` (the English article's slug), `related` (a list of `{ "label", "href" }` links to pages on this site).
- Optional for SEO: `intro` (paragraphs before the first heading), `seoTitle` (search result title, up to 65 characters; otherwise the title + " | Glisan Akbari"), `seoDescription` (search result description; otherwise the `excerpt`), `closing` in a section (paragraphs after its `points`), and `faqs` (`question`, `answer`), shown as a "Frequently asked questions" section with FAQPage schema.
- Text in `intro`, `paragraphs`, `points`, `closing` and FAQ answers can link with `[words](/page-on-this-site)` or `[words](https://…)`. A service page that an article links to lists the article under "Sources & further reading" once it is published.
- An article with three or more sections gets an "In this article" table of contents, and every article ends with a booking button.

**`doctors.json`**: each doctor needs a unique `id`, `name`, `specialty`, `department`, `qualifications`, `medicalRegistration`, `yearsOfExperience`, `profileImagePlaceholder`, `consultationTimings`, `languages` and `isClickable`. A doctor with a profile page (`isClickable: true`) needs a `slug`. `profileImage` is a path on the site; `bookingUrl` starts with https; `biography` is optional.

**`camps.json`**: `slug`, `title`, `date` (`YYYY-MM-DD`), `startTime` and `endTime` (`HH:MM`), `place`, `description`, `services` and `doctors` (lists, can be empty), `free` (true or false). `address` and `contactPhone` (10 digits) are optional. A camp whose date has passed is left off when the site is built, and hidden in the browser after its day.

**`notices.json`**: `id`, `text` (up to 220 characters), `tone` (`info` or `urgent`); optional `link` with `label` and `href`, and `startDate` / `endDate`.

**`testimonials.json`**: `id`, `quote` (up to 600 characters), `name` (a first name and initial is enough), optional `place` and `departmentId`, and `consentRecorded: true`, which is only set when the patient's written consent is kept at the hospital.

**`services.json`**: an object keyed by service id. Allowed fields: `title`, `tagline`, `description`, `overview`, `symptoms`, `procedures` (`name`, `description`), `benefits`, `preparation`, `faqs` (`question`, `answer`), `risks`, `references` (`label`, https `url`), `seoTitle`, `seoDescription`. The build also writes `/_content/services.json` with every service's current text, which the CRM reads to bring them in.

**`redirects.json`**: a list of `{ "from": "/old/path", "to": "/new/path" }`. A redirect can't start from a page that exists.

**`locations.json`**: `slug`, `town`, `intro`, `howToReach` (required), optional `district`, `distance`, `services` (a list) and `faqs` (`question`, `answer`). The CRM refuses a location page with fewer than 120 words of its own, or one that is mostly the same as another, so the site never has thin copies.

## Hindi pages

`hi/*.json` holds the text of the Hindi pages, one file per page, plus `common.json` for the hours, address and doctor's details used on all of them. Their addresses, titles and Google descriptions are in `src/data/languages.ts`. The CRM can't edit these files, so when hours, the doctor's details or the kidney stone page change in English, change the Hindi too. `npm run check:hindi` warns about this (it never blocks a publish); after updating the Hindi, run `npm run check:hindi -- --update`.

## Counting clicks and enquiries per page (off by default)

Set these when building to show, in the CRM's "Search & results" tab, which pages bring patients:

- `VITE_CRM_EVENTS_URL` = `https://<crm-api>/api/v1/public/web-event?org=<org>`: counts clicks on call, WhatsApp and booking links and sent enquiries, per page. Only the kind of click and the page path are sent; no names, numbers, cookies or addresses. The privacy policy then says so.
- `VITE_CRM_LEADS_URL` = `https://<crm-api>/api/v1/public/web-lead/json?org=<org>`: the appointment form also puts the enquiry in the CRM's Leads inbox, with the page it was sent from.

## Preview

`/preview` is a page that is never indexed or listed. The CRM opens it with a short-lived key after `#`, and it shows a draft in the real design. It asks only the CRM address set in `VITE_PREVIEW_API` (default `https://nexmarket-api.nexeagle.com`).
