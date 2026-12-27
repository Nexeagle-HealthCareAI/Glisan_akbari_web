import React from 'react';
import { ArrowUpRight, Phone, Star } from 'lucide-react';
import { BookLink, hospitalMap, hospitalPhone } from '../components/SiteDesign';
import { ResponsiveCareImage } from '../components/ResponsiveCareImage';
import { HOSPITAL_GOOGLE_PROFILE, HOSPITAL_PHONE } from '../data/config';
import { HOSPITAL_NAME } from '../data/identity';
import { HOSPITAL_LOGO_ALT } from '../data/mediaDescriptions';
import { DOCTOR_PORTRAIT_IMAGE } from '../data/pageImages';
import './UrologyAdPage.css';

/**
 * Landing page for the Google Search campaign "Purnia – Urology – Search".
 *
 * Google limited the earlier ad because its page mentioned fertility and sexual health. This page therefore has its own
 * header and footer (no site menu) and must never name those services: scripts/check-ad-page.ts (part of npm run check:seo) fails if
 * they appear. No OPD hours or fee are given until the hospital confirms them.
 */

const WHATSAPP_MESSAGE = 'नमस्ते, मुझे डॉ. नूरी से अपॉइंटमेंट लेना है। मैंने हॉस्पिटल की वेबसाइट देखी है।';
const phoneLabel = HOSPITAL_PHONE.replace(/^(\d{5})(\d{5})$/, '$1 $2');

const PROBLEMS = [
  {
    id: 'stone', title: 'पथरी', english: 'Kidney stone',
    signs: ['कमर या बगल में तेज़ दर्द, जो नीचे की ओर उतरता है', 'दर्द के साथ उल्टी या जी मिचलाना', 'पहले पथरी हो चुकी है, या रिपोर्ट में पथरी आई है'],
    next: 'हर पथरी में ऑपरेशन नहीं लगता। डॉक्टर पथरी की जगह और साइज़ देखकर बताते हैं कि आगे क्या करना ठीक रहेगा।',
  },
  {
    id: 'urine', title: 'पेशाब की तकलीफ़', english: 'Urine problem',
    signs: ['पेशाब में जलन या दर्द', 'बार-बार पेशाब आना, या रोक न पाना', 'जलन ठीक होकर फिर लौट आती है'],
    next: 'बार-बार अपने मन से दवा लेने की जगह वजह की जाँच कराइए। पुरानी जाँच की रिपोर्ट हो तो साथ लाइए।',
  },
  {
    id: 'prostate', title: 'प्रोस्टेट', english: 'Prostate',
    signs: ['रात में पेशाब के लिए बार-बार उठना', 'पेशाब की धार पतली या रुक-रुककर आना', 'लगता है कि पेशाब पूरा नहीं हुआ'],
    next: 'प्रोस्टेट बढ़ना और प्रोस्टेट का कैंसर, दोनों एक बात नहीं हैं। जाँच के बाद डॉक्टर बताते हैं कि दवा से काम चलेगा या कुछ और करना है।',
  },
];

const FAQS = [
  { question: 'डॉक्टर किस समय मिलते हैं?', answer: `घर से निकलने से पहले WhatsApp या फ़ोन पर उस दिन का समय पक्का कर लीजिए। नंबर है ${phoneLabel}।` },
  { question: 'फ़ीस कितनी है?', answer: 'डॉक्टर को दिखाने की फ़ीस अपॉइंटमेंट लेते समय पूछ लीजिए। जाँच या इलाज का ख़र्च डॉक्टर के देखने के बाद ही पता चलता है।' },
  { question: 'क्या महिलाएँ भी यूरोलॉजिस्ट को दिखा सकती हैं?', answer: 'हाँ। किडनी, पथरी और पेशाब की तकलीफ़ महिलाओं और पुरुषों, दोनों को होती है। यूरोलॉजिस्ट दोनों को देखते हैं।' },
  { question: 'मेरे पास कोई रिपोर्ट नहीं है। क्या फिर भी आ सकते हैं?', answer: 'हाँ, आ सकते हैं। कौन सी जाँच ज़रूरी है, यह डॉक्टर देखने के बाद बताएँगे।' },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function WhatsAppButton({ location, children }: { location: 'service_page' | 'mobile_bar' | 'visit_cta'; children: React.ReactNode }) {
  return (
    <BookLink href="/doctors" ctaLocation={location} message={WHATSAPP_MESSAGE} className="uad-button uad-whatsapp">
      <WhatsAppIcon /><span>{children}</span>
    </BookLink>
  );
}

function CallButton({ children }: { children: React.ReactNode }) {
  return <a className="uad-button uad-call" href={hospitalPhone}><Phone size={20} aria-hidden="true" /><span>{children}</span></a>;
}

/** The same "where does it hurt" drawing as Dr. Noori's hand bill, with the three problems this campaign is about. */
function BodyMap() {
  return (
    <svg className="uad-map" viewBox="0 0 360 300" role="img" aria-label="चित्र: पथरी किडनी में, पेशाब की थैली उसके नीचे, और प्रोस्टेट थैली के ठीक नीचे">
      <path className="uad-map-body" d="M96 0h168c-6 56-14 82-10 122 5 52 24 98 26 178H80c2-80 21-126 26-178 4-40-4-66-10-122Z" />
      <g className="uad-map-organ">
        <path d="M150 42c-24-10-44 14-42 46 2 30 22 52 42 42 13-7 10-20 5-29-5-10-5-20 0-29 6-11 8-24-5-30Z" />
        <path d="M210 42c24-10 44 14 42 46-2 30-22 52-42 42-13-7-10-20-5-29 5-10 5-20 0-29-6-11-8-24 5-30Z" />
        <path d="M180 190c22 0 36 7 36 21 0 19-17 33-36 33s-36-14-36-33c0-14 14-21 36-21Z" />
      </g>
      <path className="uad-map-tube" d="M153 88c15 4 15 24 14 48-1 26 2 40 5 56M207 88c-15 4-15 24-14 48 1 26-2 40-5 56" />
      <circle className="uad-map-stone" cx="127" cy="94" r="7" />
      <path className="uad-map-prostate" d="M180 249c17-5 28 2 28 13s-10 16-21 15v23h-14v-23c-11 1-21-4-21-15s11-18 28-13Z" />
      <g className="uad-map-line">
        <path d="M74 94h45" />
        <path d="M286 214h-68" /><circle cx="216" cy="214" r="4" />
        <path d="M74 264h76" /><circle cx="152" cy="264" r="4" />
      </g>
      <g className="uad-map-label">
        <text x="68" y="100" textAnchor="end">पथरी</text>
        <text x="292" y="220">पेशाब</text>
        <text x="68" y="270" textAnchor="end">प्रोस्टेट</text>
      </g>
    </svg>
  );
}

export function UrologyAdHeader() {
  return (
    <header className="uad-top" data-contact-location="header">
      <div className="uad-wrap">
        <span className="uad-brand">
          <span className="site-logo"><img src="/media/hospital-logo-208w.webp" alt={HOSPITAL_LOGO_ALT} width="208" height="208" /></span>
          <span>Glisan Akbari<small>Super Speciality Hospital, Purnia</small></span>
        </span>
        <a className="uad-top-call" href={hospitalPhone} aria-label={`कॉल कीजिए ${phoneLabel}`}><Phone size={18} aria-hidden="true" /><span>{phoneLabel}</span></a>
      </div>
    </header>
  );
}

export function UrologyAdFooter() {
  return (
    <>
      <footer className="uad-foot" lang="hi">
        <div className="uad-wrap">
          <p><strong lang="en">{HOSPITAL_NAME}</strong></p>
          <p>यह जानकारी सिर्फ़ समझाने के लिए है। बीमारी की पहचान और इलाज डॉक्टर के देखने के बाद ही तय होता है।</p>
          <p lang="en"><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a></p>
        </div>
      </footer>
      <div className="uad-bar" lang="hi" data-contact-location="mobile_bar">
        <CallButton>कॉल करें</CallButton>
        <WhatsAppButton location="mobile_bar">WhatsApp करें</WhatsAppButton>
      </div>
    </>
  );
}

export function UrologyAdPage() {
  const google = HOSPITAL_GOOGLE_PROFILE;
  return (
    <div className="uad" lang="hi">
      <section className="uad-hero">
        <div className="uad-wrap">
          <div className="uad-hero-copy">
            <h1 lang="en">Urologist in Purnia</h1>
            <p className="uad-lead">पथरी, पेशाब या प्रोस्टेट की तकलीफ़ के लिए पटना या कोलकाता जाने से पहले, पूर्णिया में यूरोलॉजिस्ट से मिलिए।</p>
          </div>
          <div className="uad-doctor">
            <div className="uad-doctor-text">
              <p className="uad-doctor-name">डॉ. मो. तक़दीस नूरी</p>
              <p lang="en">Dr. Md Taquedis Noori</p>
              <p className="uad-degree" lang="en">MCh (Urology)</p>
              <p className="uad-years">10+ साल का अनुभव</p>
            </div>
            <div className="uad-portrait"><ResponsiveCareImage image={DOCTOR_PORTRAIT_IMAGE} hero sizes="(max-width: 860px) 190px, 400px" /></div>
          </div>
          <div className="uad-hero-actions">
            <WhatsAppButton location="service_page">WhatsApp पर अपॉइंटमेंट लीजिए</WhatsAppButton>
            <CallButton>कॉल कीजिए: {phoneLabel}</CallButton>
            <a className="uad-rating" href={google.url} target="_blank" rel="noreferrer">
              <Star size={16} fill="currentColor" aria-hidden="true" />
              <span>Google पर {google.rating}/5, {google.reviewCount} रिव्यू <small>({google.capturedOn})</small></span>
            </a>
          </div>
        </div>
      </section>

      <section className="uad-problems">
        <div className="uad-wrap">
          <div className="uad-problems-intro">
            <h2>तकलीफ़ कहाँ है?</h2>
            <BodyMap />
          </div>
          <div className="uad-problem-list">
            {PROBLEMS.map((problem) => (
              <article key={problem.id}>
                <h3>{problem.title} <span lang="en">{problem.english}</span></h3>
                <ul>{problem.signs.map((sign) => <li key={sign}>{sign}</li>)}</ul>
                <p>{problem.next}</p>
              </article>
            ))}
            <p className="uad-blood"><strong>पेशाब में ख़ून दिखे?</strong> दर्द न हो, तब भी जल्दी जाँच कराइए।</p>
          </div>
        </div>
      </section>

      <section className="uad-visit">
        <div className="uad-wrap">
          <div>
            <h2>दिखाने कैसे आएँ</h2>
            <ol>
              <li><strong>WhatsApp या कॉल कीजिए।</strong> बताइए कि डॉ. नूरी को दिखाना है और किस दिन आना चाहते हैं।</li>
              <li><strong>समय पक्का होने दीजिए।</strong> हॉस्पिटल से दिन और समय मिल जाए, तब घर से निकलिए। जवाब में देर लगे तो कॉल कर लीजिए।</li>
              <li><strong>पुराने काग़ज़ साथ लाइए।</strong> रिपोर्ट, अल्ट्रासाउंड या CT, डॉक्टर के पर्चे और जो दवाइयाँ चल रही हैं।</li>
            </ol>
            <WhatsAppButton location="visit_cta">WhatsApp पर समय पूछिए</WhatsAppButton>
          </div>
          <aside className="uad-urgent">
            <h2>इन हालात में इंतज़ार मत कीजिए</h2>
            <ul>
              <li>पेशाब बिल्कुल रुक गया हो</li>
              <li>दर्द के साथ बुखार या कँपकँपी हो</li>
              <li>दर्द बर्दाश्त से बाहर हो, या उल्टी न रुक रही हो</li>
            </ul>
            <p>तुरंत कॉल कीजिए या सबसे नज़दीकी इमरजेंसी में जाइए। हमारे हॉस्पिटल की इमरजेंसी 24 घंटे खुली है।</p>
            <CallButton>{phoneLabel}</CallButton>
          </aside>
        </div>
      </section>

      <section className="uad-about">
        <div className="uad-wrap">
          <div>
            <h2>डॉ. नूरी के बारे में</h2>
            <dl>
              <div><dt>पढ़ाई</dt><dd lang="en">MBBS, MS (General Surgery), MCh (Urology)</dd></div>
              <div><dt>MCh कहाँ से</dt><dd>IPGMER और SSKM हॉस्पिटल, कोलकाता</dd></div>
              <div><dt>बातचीत</dt><dd>हिंदी, उर्दू, बांग्ला और अंग्रेज़ी में</dd></div>
              <div><dt>रजिस्ट्रेशन</dt><dd lang="en">58182, Bihar Council of Medical Registration</dd></div>
            </dl>
          </div>
          <div className="uad-faq">
            <h2>लोग अक्सर पूछते हैं</h2>
            {FAQS.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="uad-place">
        <div className="uad-wrap">
          <img src="/media/glisan-akbari-hospital-building-line-bazar-purnia.webp" width="560" height="500" loading="lazy" decoding="async"
            alt="ग्लिसन अकबरी हॉस्पिटल की इमारत, लाल बोर्ड के साथ, लाइन बाज़ार, पूर्णिया" />
          <div>
            <h2>हॉस्पिटल कहाँ है</h2>
            <address>ग्लिसन अकबरी सुपर स्पेशलिटी हॉस्पिटल<br />धर्मशाला रोड, लाइन बाज़ार<br />पूर्णिया, बिहार 854301</address>
            <p>लाल बोर्ड वाली इमारत देखिए। इसी इमारत पर Indian Overseas Bank का बोर्ड भी है।</p>
            <p>अररिया, कटिहार और किशनगंज से भी मरीज़ यहाँ आते हैं।</p>
            <a className="uad-button uad-directions" href={hospitalMap} target="_blank" rel="noreferrer">Google Maps पर रास्ता देखिए <ArrowUpRight size={20} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
