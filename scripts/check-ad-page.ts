import './load-build-env';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getHospitalWhatsAppHref, HOSPITAL_PHONE_HREF } from '../src/data/config';
import { UROLOGY_AD_PATH } from '../src/data/routes';

// Google limits health ads whose page mentions fertility or sexual health, so none of it may appear anywhere in this
// page's HTML: text, meta tags, structured data or links.
const html = fs.readFileSync(`dist${UROLOGY_AD_PATH}/index.html`, 'utf8');
const found = html.match(/infertil|fertility|erectile|erection|androlog|sexual|\bsex\b|vasectomy|varicocele|sperm|semen|penile|बांझ|नपुंसक|नामर्द|यौन|शुक्राणु|गुप्त रोग/gi);
assert.equal(found, null, `Ad page mentions restricted topics: ${found}`);
// Claims the hospital does not make.
assert.doesNotMatch(html, /guarantee|100%|\bbest\b|No\.? ?1\b|गारंटी|सबसे अच्छ|पक्का इलाज/i);

// Medical council rules: the ad may state hospital facts but not promote one doctor (photo, experience, ratings).
assert.doesNotMatch(html, /dr-md-taquedis-noori|\d+\+ (?:years|साल)|google reviews|रिव्यू|पटना|कोलकाता/i);

const whatsApp = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(([, href]) => href);
assert.equal(whatsApp.length, 3, 'WhatsApp in the hero, the visit steps and the fixed bar');
const number = getHospitalWhatsAppHref()!.split('?')[0];
for (const href of whatsApp) {
  assert.ok(href.startsWith(`${number}?text=`), 'WhatsApp number');
  // src/lib/track.ts adds "(Ref: GGL-AD)" only when the message has no reference yet.
  assert.doesNotMatch(decodeURIComponent(href), /\bref\s*:/i);
}
assert.ok(html.split(`href="${HOSPITAL_PHONE_HREF}"`).length - 1 >= 3, 'Call links');
assert.match(html, /<meta name="robots" content="noindex/);
console.log('Passed: ad page wording, WhatsApp and call links, not indexed.');
