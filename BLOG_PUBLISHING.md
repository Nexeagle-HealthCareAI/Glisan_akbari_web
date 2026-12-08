# Publishing a blog article

The homepage journal, `/blogs` filters and individual article pages share the articles in `content/blog.json`.
Articles are data, not code. The NexMarket CRM's Website page writes this file when an article is published there; it can also be edited by hand. `content/README.md` lists the rules the build checks.
No articles have been published yet; topic cards are explicitly marked “Coming soon”. The first draft is `kidney-stone-symptoms`, waiting for Dr. Noori's review.

## Add an article

Add an article to the list in `content/blog.json`. Use a unique lowercase, hyphen-separated `slug` (no slashes, spaces, query strings or hashes). The URL will be `/blogs/your-slug`.

```json
{
  "slug": "your-article-slug",
  "title": "Your approved article title",
  "excerpt": "A short, accurate summary for the card and search description.",
  "departmentId": "urology",
  "status": "draft",
  "publishedAt": "2026-10-27",
  "author": "Actual author name",
  "reviewedBy": "Actual clinician who reviewed this article",
  "image": { "src": "/media/blogs/your-image.jpg", "alt": "Describe the image" },
  "seoTitle": "Search result title, up to 65 characters",
  "intro": ["Opening paragraph with the main keyword."],
  "sections": [
    { "heading": "Section heading as a question?", "paragraphs": ["A direct answer first. See [the service page](/services/your-service)."] },
    { "heading": "Questions for your doctor", "paragraphs": [], "points": ["Approved question."], "closing": ["Text after the list."] }
  ],
  "faqs": [{ "question": "A short question?", "answer": "A two or three sentence answer." }],
  "references": [{ "label": "Source title", "url": "https://authoritative-source-url" }]
}
```

Department IDs: `urology`, `ent`, `general-medicine`, `anesthesiology`, `neurology`.
`reviewedBy`, `image`, `references`, `seoTitle`, `intro`, `closing` and `faqs` are optional: leave a key out when it does not apply. Links inside text use `[words](/path)`; site paths must exist. An article gets a table of contents (three or more sections), a booking button, FAQPage schema when it has `faqs`, and a link back from every service page it links to.
`author` and `reviewedBy` are separate: only include a reviewer when the review actually happened.
Add sources for medical claims and obtain the hospital's review before publishing.

## Publish

Change `status` to `published`, set the real publication date, and run:

```sh
npm run lint
npm run build
npm run check:urls
npm run preview:package
```

The build automatically generates the article HTML, title, description, canonical URL, sitemap entry and BlogPosting schema. Published posts appear newest first and feed the homepage's latest three cards. Draft posts have no public route, card or sitemap entry; keep confidential drafts outside the frontend repository.

Redeploy the updated build to make the article available on the hosted website. The existing pre-launch indexing setting remains in effect.

## Department videos

The homepage selector uses `DEPARTMENT_VIDEOS` in `src/data/careDepartments.ts`. Its MP4s are exact copies of the supplied `FOR_WEB/Low MB` files, using simple public filenames under `public/media/departments/`. Posters were extracted from those copies. Only the selected player mounts, loading its video when visible; switching department pauses and removes the previous player. Playback starts muted where permitted, with native controls and a sound button.
