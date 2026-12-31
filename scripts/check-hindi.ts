import './load-build-env';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { HOMEPAGE_LOCATION } from '../src/data/homepageSeo';
import { DOCTOR_PROFILE, HOSPITAL_PROFILE, UROLOGY_SERVICES, getHospitalWhatsAppHref } from '../src/data/config';
import { HINDI_PAGES, hreflangLinks, pageLanguage } from '../src/data/languages';
import { SITEMAP_ROUTES, getFullUrl } from '../src/data/seo';

/**
 * 1. The built Hindi pages and language links are correct (a mistake fails the build).
 * 2. The English facts the Hindi text was written from are unchanged. The CRM can edit those but not content/hi, so a change
 *    only prints a warning: it must never stop a publish from the CRM. After updating the Hindi: npm run check:hindi -- --update
 */
const htmlFor = (route: string) => fs.readFileSync(`dist${route === '/' ? '' : route}/index.html`, 'utf8');
const alternates = (html: string) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(([, lang, href]) => `${lang} ${href}`).sort();

for (const route of SITEMAP_ROUTES) {
  const html = htmlFor(route);
  assert.ok(html.includes(`<html lang="${pageLanguage(route)}">`), `${route}: page language`);
  assert.equal((html.match(/class="site-language"/g) || []).length, 1, `${route}: language button`);
  const found = alternates(html);
  assert.deepEqual(found, hreflangLinks(route).map((item) => `${item.lang} ${getFullUrl(item.path)}`).sort(), `${route}: hreflang`);
  if (!found.length) continue;
  assert.ok(found.includes(`${pageLanguage(route)} ${getFullUrl(route)}`), `${route}: hreflang names the page itself`);
  for (const other of hreflangLinks(route)) assert.deepEqual(alternates(htmlFor(other.path)), found, `${route}: ${other.path} links back`);
}
for (const { en, path, title, description } of HINDI_PAGES) {
  const html = htmlFor(path);
  assert.ok(SITEMAP_ROUTES.includes(path) && SITEMAP_ROUTES.includes(en), `${path}: both versions in the sitemap`);
  assert.ok(title.length <= 65 && description.length <= 165, `${path}: title or description too long`);
  assert.ok(html.includes(`rel="canonical" href="${getFullUrl(path)}"`), `${path}: own canonical`);
  assert.match(html, /<h1[^>]*>[^<]*[\u0900-\u097f]/, `${path}: Hindi heading`);
  assert.ok(html.includes(getHospitalWhatsAppHref()!.split('?')[0]), `${path}: WhatsApp link`);
  assert.doesNotMatch(html, /गारंटी|सबसे अच्छ|पक्का इलाज|OPD 24|24 घंटे OPD/, `${path}: claims the hospital does not make`);
}

const stone = UROLOGY_SERVICES.find((service) => service.id === 'srv-1')!;
const facts: Record<string, unknown> = {
  'Phone': HOSPITAL_PROFILE.phone,
  'Address': HOMEPAGE_LOCATION,
  'Hospital and OPD hours': HOSPITAL_PROFILE.consultationTimings,
  "Dr. Noori's profile": [DOCTOR_PROFILE.name, DOCTOR_PROFILE.professionalTitle, DOCTOR_PROFILE.qualifications, DOCTOR_PROFILE.yearsOfExperience, DOCTOR_PROFILE.languages, DOCTOR_PROFILE.biography],
  'Kidney stone page': [stone.title, stone.description, stone.overview, stone.symptoms, stone.procedures, stone.preparation, stone.faqs, stone.risks],
};
const file = 'content/hi/english-facts.json';
const current = Object.fromEntries(Object.entries(facts).map(([name, value]) => [name, createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16)]));
if (process.argv.includes('--update')) fs.writeFileSync(file, JSON.stringify(current, null, 2) + '\n');
const saved = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, string>;
const changed = Object.keys(current).filter((name) => current[name] !== saved[name]);
for (const name of changed) console.log(`::warning title=Hindi pages may be out of date::"${name}" changed in English. Update content/hi, then run: npm run check:hindi -- --update`);
console.log(`Passed: ${HINDI_PAGES.length} Hindi pages, page languages and hreflang on ${SITEMAP_ROUTES.length} pages. English facts changed since the Hindi was written: ${changed.length}.`);
