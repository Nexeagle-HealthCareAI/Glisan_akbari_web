import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Clock3, EllipsisVertical, Globe, MapPin, Phone, X } from 'lucide-react';
import common from '../../content/hi/common.json';
import homeText from '../../content/hi/home.json';
import doctorText from '../../content/hi/doctor.json';
import stoneText from '../../content/hi/kidney-stone.json';
import urologistText from '../../content/hi/urologist.json';
import contactText from '../../content/hi/contact.json';
import { Accordion, BookLink, Brand, BulletList, PageHero, SocialLinks, hospitalMap, hospitalPhone, useHeaderMenu } from '../components/SiteDesign';
import { CareCard } from '../components/CareCard';
import { HomeHeroBackground } from '../components/HomeHeroBackground';
import { HospitalLocationMap } from '../components/HospitalLocationMap';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { ResponsiveCareImage } from '../components/ResponsiveCareImage';
import { HOSPITAL_PROFILE, UROLOGY_SERVICES } from '../data/config';
import { PUBLISHED_BLOG_POSTS, blogPath, blogTextParts } from '../data/blogs';
import { LOCATION_CONTENT } from '../data/content';
import { isHindiPage } from '../data/languages';
import { DOCTOR_PORTRAIT_IMAGE } from '../data/pageImages';
import { SERVICE_IMAGES } from '../data/serviceImages';
import '../pages/HomePage.css';
import '../pages/Blogs.css';

// The Hindi pages. All text is in content/hi; phone, map and pictures are shared with the English pages.

const PATHS = {
  home: '/hi',
  doctor: '/hi/doctors/dr-md-taquedis-noori',
  stone: '/hi/services/kidney-stone-treatment-in-purnia',
  urologist: '/hi/services/urologist-in-purnia',
  contact: '/hi/contact',
};
const MENU = [
  [PATHS.home, 'होम'],
  [PATHS.doctor, 'डॉ. नूरी'],
  [PATHS.stone, 'पथरी का इलाज'],
  [PATHS.urologist, 'यूरोलॉजिस्ट'],
  [PATHS.contact, 'पता और फ़ोन'],
];
const ENGLISH = 'English में';
const doctor = common.doctor;
const phone = HOSPITAL_PROFILE.phone;
const home = { label: 'होम', to: PATHS.home };
const portrait = { ...DOCTOR_PORTRAIT_IMAGE, alt: `${doctor.name}, यूरोलॉजिस्ट, ग्लिसन अकबरी हॉस्पिटल, पूर्णिया` };
const picture = (id: string, alt = '') => ({ ...SERVICE_IMAGES[id], alt });

type Place = React.ComponentProps<typeof BookLink>['ctaLocation'];

function Book({ at, label = 'अपॉइंटमेंट लें', className }: { at: Place; label?: string; className?: string }) {
  return <BookLink href="/doctors" ctaLocation={at} label={label} message={common.whatsappMessage} className={className} />;
}

function CallLink() {
  return <a href={hospitalPhone} className="mm-text-link"><Phone size={17} aria-hidden="true" /> कॉल करें: {phone}</a>;
}

/** Marks a link whose page is only in English, so nobody is surprised. */
function EnglishTag() {
  return <small className="hindi-english">{ENGLISH}</small>;
}

function Text({ value }: { value: string }) {
  return <>{blogTextParts(value).map((part, i) => 'href' in part
    ? <Link key={i} to={part.href}>{part.text}</Link>
    : <React.Fragment key={i}>{part.text}</React.Fragment>)}</>;
}

function Header() {
  const { menu, setMenu, header } = useHeaderMenu();
  return (
    <>
      <a href="#main-content" className="mm-skip">सीधे जानकारी पर जाएँ</a>
      <div className="mm-topline site-topline-mobile" data-contact-location="header">
        <a className="site-header-address" href={hospitalMap} target="_blank" rel="noreferrer" aria-label={`Google Maps पर रास्ता देखें: ${common.address}`}>
          <MapPin size={14} aria-hidden="true" />
          <span className="site-header-address-full">{common.hospital}, {common.address}</span>
          <span className="site-header-address-short">{common.shortAddress}</span>
        </a>
        <LanguageSwitch />
        <a href={hospitalPhone}><Phone size={12} aria-hidden="true" /> {phone}</a>
      </div>
      <header ref={header} className="mm-header mm-wrap site-header" data-contact-location="header">
        <Brand to={PATHS.home} />
        <nav className="site-nav" aria-label="मुख्य मेनू">
          {MENU.slice(1).map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <div className="mm-header-actions">
          <Book at="header" className="mm-button mm-header-book" />
          <button id="site-menu-button" className="site-menu-button" onClick={() => setMenu(!menu)}
            aria-label={menu ? 'मेनू बंद करें' : 'मेनू खोलें'} aria-expanded={menu} aria-controls="site-menu">
            {menu ? <X size={21} /> : <EllipsisVertical size={21} />}
          </button>
        </div>
        {menu && <nav id="site-menu" className="site-menu" aria-label="सभी पेज">
          {MENU.map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setMenu(false)}>{label}<ArrowUpRight size={16} aria-hidden="true" /></NavLink>)}
          <Link to="/doctors" onClick={() => setMenu(false)}><span>सभी डॉक्टर <EnglishTag /></span><ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Book at="menu" />
        </nav>}
      </header>
    </>
  );
}

function Footer() {
  return (
    <>
      <footer className="site-footer site-footer-mobile" data-contact-location="footer">
        <div className="mm-wrap">
          <div className="site-footer-grid">
            <div><Brand to={PATHS.home} /><p>{common.hours}</p><CallLink /><SocialLinks /></div>
            <div><h2>पेज</h2>{MENU.slice(0, 4).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
            <div>
              <h2>आने की तैयारी</h2>
              <Link to={PATHS.contact}>पता और फ़ोन</Link>
              <Link to="/faqs">सवाल-जवाब <EnglishTag /></Link>
              <Link to="/areas">किन ज़िलों से मरीज़ आते हैं <EnglishTag /></Link>
              <Book at="footer" className="" />
            </div>
            <div>
              <h2>पता</h2>
              <address>{common.address}</address>
              <a href={hospitalMap} target="_blank" rel="noreferrer" className="mm-text-link">रास्ता देखें <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="site-footer-bottom">
            <span>© {new Date().getFullYear()} {common.hospital}</span>
            <div lang="en"><Link to="/privacy-policy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/sitemap">Sitemap</Link></div>
          </div>
          <p className="site-disclaimer">यह जानकारी सिर्फ़ समझाने के लिए है। बीमारी की पहचान और इलाज डॉक्टर के देखने के बाद ही तय होता है।</p>
        </div>
      </footer>
      <div className="mm-mobile-actions" data-contact-location="mobile_bar">
        <a href={hospitalPhone}><Phone size={17} aria-hidden="true" />कॉल करें</a>
        <Book at="mobile_bar" className="site-mobile-book" />
      </div>
    </>
  );
}

function VisitCta() {
  return (
    <section className="site-cta mm-wrap">
      <div><h2>डॉक्टर से मिलना है?</h2><p>{common.beforeTravel}</p></div>
      <div><Book at="visit_cta" /><CallLink /></div>
    </section>
  );
}

function DoctorCard() {
  return (
    <div className="site-dept-doctor">
      <span className="site-dept-doctor-photo"><ResponsiveCareImage image={portrait} sizes="96px" /></span>
      <div>
        <h3>{doctor.name}</h3>
        <p>{doctor.title}</p>
        <p className="site-dept-doctor-meta">{doctor.qualifications} · {doctor.experience}</p>
        <Link to={PATHS.doctor} className="mm-text-link">डॉक्टर के बारे में पढ़ें <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

function HomePage() {
  const articles = PUBLISHED_BLOG_POSTS.filter((post) => post.language === 'hi');
  return (
    <div className="mm-home">
      <section className="mm-home-hero" aria-labelledby="hero-title">
        <div className="mm-hero mm-wrap">
          <div className="mm-hero-copy">
            <h1 id="hero-title" className="mm-home-heading">{homeText.title}</h1>
            <p>{homeText.intro}</p>
          </div>
          <HomeHeroBackground />
          <div className="mm-hero-details">
            <div className="mm-hero-doctor mm-hero-doctor-with-photo">
              <span className="mm-hero-doctor-photo"><ResponsiveCareImage image={portrait} eager sizes="84px" /></span>
              <div className="mm-hero-doctor-text">
                <h2>{doctor.name}</h2>
                <p>{doctor.title}</p>
                <p className="mm-hero-credentials">{doctor.qualifications}</p>
                <p className="mm-hero-experience">{doctor.experience}</p>
                <p className="mm-hero-languages">{doctor.languages}</p>
                <div className="mm-hero-doctor-links"><Link to={PATHS.doctor} className="mm-text-link">डॉ. नूरी के बारे में <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
              </div>
            </div>
            <div className="mm-hero-ctas" data-contact-location="homepage_hero"><Book at="homepage_hero" /><CallLink /></div>
          </div>
        </div>
      </section>

      <section className="site-section mm-wrap">
        <h2>{homeText.careTitle}</h2>
        <p className="site-directory-intro">{homeText.careIntro}</p>
        <div className="site-card-grid">{homeText.departments.map((item) => <CareCard key={item.id} to={item.to} title={item.title} description={item.text}
          image={picture(item.image)} heading="h3" linkLabel={isHindiPage(item.to) ? 'हिंदी में पढ़ें' : ENGLISH} />)}</div>
      </section>

      {articles.length > 0 && <section className="site-section mm-wrap">
        <h2>{homeText.readTitle}</h2>
        <div className="site-service-directory">{articles.map((post) => <Link key={post.slug} to={blogPath(post.slug)}><span>{post.title}</span><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div>
      </section>}

      <section className="site-section mm-wrap" data-contact-location="homepage_visit">
        <h2>{homeText.visitTitle}</h2>
        <p className="site-directory-intro">{homeText.visitText} {common.hours}</p>
        <div className="site-hero-actions">
          <a href={hospitalMap} target="_blank" rel="noreferrer" className="mm-button">Google Maps पर रास्ता देखें <ArrowUpRight size={17} aria-hidden="true" /></a>
          <Link to={PATHS.contact} className="mm-text-link">पता और फ़ोन <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}

function DoctorPage() {
  return (
    <>
      <PageHero home={home} label="डॉ. नूरी" title={doctor.name} accent={doctorText.accent} description={doctor.title}
        image={portrait} imageCaption={doctor.name} message="">
        <Book at="doctor_profile" />
        <Link to={PATHS.urologist} className="mm-text-link">यूरोलॉजिस्ट को कब दिखाएँ <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </PageHero>
      <section className="site-section mm-wrap">
        <div className="site-profile-grid">
          <aside className="site-profile-card">
            <h2>{doctor.name}</h2>
            <p>{doctor.qualifications}</p>
            <p>{doctor.experience}</p>
            <div className="site-profile-meta">
              <p><Clock3 size={17} aria-hidden="true" /> {common.hours}</p>
              <p><Globe size={17} aria-hidden="true" /> {doctor.languages}</p>
              <p><MapPin size={17} aria-hidden="true" /> <a href={hospitalMap} target="_blank" rel="noreferrer">{common.hospital}, {common.address}</a></p>
              <p><Phone size={17} aria-hidden="true" /> <a href={hospitalPhone}>{phone}</a></p>
            </div>
            <Book at="doctor_profile" />
          </aside>
          <div className="site-reading">
            <section><h2>{doctorText.aboutTitle}</h2>{doctorText.about.map((text) => <p key={text}>{text}</p>)}</section>
            <section><h2>{doctorText.studyTitle}</h2><BulletList items={doctorText.study} /><p>{doctorText.research}</p></section>
            <section><h2>{doctorText.careTitle}</h2><Topics /></section>
            <section><h2>{doctorText.prepareTitle}</h2><BulletList items={doctorText.prepare} /></section>
          </div>
        </div>
      </section>
      <VisitCta />
    </>
  );
}

const topics = urologistText.topics.map((topic) => ({
  ...topic, to: topic.id === 'srv-1' ? PATHS.stone : `/services/${UROLOGY_SERVICES.find((service) => service.id === topic.id)!.slug}`,
}));

function Topics() {
  return <div className="site-inline-links">{topics.map((topic) => <Link key={topic.id} to={topic.to}>
    <span>{topic.title} {!isHindiPage(topic.to) && <EnglishTag />}</span><ArrowUpRight size={16} aria-hidden="true" />
  </Link>)}</div>;
}

function StonePage() {
  return (
    <>
      <PageHero home={home} label="पथरी का इलाज" breadcrumbs={[{ label: 'यूरोलॉजिस्ट', to: PATHS.urologist }, { label: 'पथरी का इलाज' }]}
        title={stoneText.title.split(':')[0]} accent={stoneText.title.split(':')[1].trim()} description={stoneText.intro[0]}
        image={picture('srv-1', stoneText.imageAlt)} imageCaption="समझाने के लिए बनाया गया चित्र" message="">
        <Book at="service_page" /><CallLink />
      </PageHero>
      <article className="site-blog-article mm-wrap">
        {stoneText.intro.slice(1).map((text) => <p key={text} className="site-blog-intro-text"><Text value={text} /></p>)}
        <nav className="site-blog-toc" aria-labelledby="toc-title"><h2 id="toc-title">इस पेज पर</h2>
          <ol>{stoneText.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>)}</ol></nav>
        <div className="site-blog-body">
        {stoneText.sections.map((section) => <section key={section.id} id={section.id}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((text) => <p key={text}><Text value={text} /></p>)}
          {section.points && <ul>{section.points.map((text) => <li key={text}><Text value={text} /></li>)}</ul>}
          {section.closing?.map((text) => <p key={text}><Text value={text} /></p>)}
        </section>)}
        <section id="faqs" className="site-blog-faqs"><h2>अक्सर पूछे जाने वाले सवाल</h2>
          <Accordion prefix="stone-faq" items={stoneText.faqs.map((faq) => ({ question: faq.question, answer: <p><Text value={faq.answer} /></p> }))} /></section>
        <section><h2>जानकारी कहाँ से ली गई</h2><ul lang="en">{stoneText.references.map((item) => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a></li>)}</ul></section>
        </div>
      </article>
      <VisitCta />
    </>
  );
}

function UrologistPage() {
  const text = urologistText;
  return (
    <>
      <PageHero home={home} label="यूरोलॉजिस्ट" title={text.title} accent={text.accent} description={text.intro}
        image={picture('srv-1', stoneText.imageAlt)} imageLayout="background" imageCaption="समझाने के लिए बनाया गया चित्र" message="">
        <Book at="department" /><CallLink />
      </PageHero>
      <section className="site-section mm-wrap site-priority-care">
        <h2>{text.whenTitle}</h2>
        <p>{text.whenIntro}</p>
        <BulletList items={text.when} />
        <p>{text.women}</p>
        <DoctorCard />
        <p><strong>{text.urgentTitle}:</strong> {text.urgent}</p>
      </section>
      <section className="site-section mm-wrap">
        <h2>{text.topicsTitle}</h2>
        <p className="site-directory-intro">{text.topicsIntro}</p>
        <div className="site-card-grid">{topics.map((topic) => <CareCard key={topic.id} to={topic.to} title={topic.title} description={topic.text}
          image={picture(topic.id)} heading="h3" linkLabel={isHindiPage(topic.to) ? 'हिंदी में पढ़ें' : ENGLISH} />)}</div>
      </section>
      <section className="site-section mm-wrap"><h2>{text.bringTitle}</h2><BulletList items={text.bring} /><p>{common.hours} {common.beforeTravel}</p></section>
      {LOCATION_CONTENT.length > 0 && <section className="site-section mm-wrap">
        <h2>{text.areasTitle}</h2>
        <p className="site-directory-intro">{text.areasIntro}</p>
        <div className="site-service-directory">{LOCATION_CONTENT.map((area) => <Link key={area.slug} to={`/areas/${area.slug}`}>
          <span>{(text.areas as Record<string, string>)[area.slug] ?? area.town} से पूर्णिया</span><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div>
      </section>}
      <VisitCta />
    </>
  );
}

function ContactPage() {
  const text = contactText;
  return (
    <div className="site-visit-page">
      <section className="site-section mm-wrap hindi-contact">
        <nav className="site-breadcrumb" aria-label="आप यहाँ हैं"><Link to={PATHS.home}>होम</Link><span aria-hidden="true">/</span><span aria-current="page">पता और फ़ोन</span></nav>
        <h1>{text.title} <em>{text.accent}</em></h1>
        <p className="site-lead">{text.intro}</p>
        <div className="site-hero-actions"><Book at="visit_cta" /><CallLink /></div>
        <div className="site-contact-grid">
          <div className="site-contact-info">
            <article><MapPin size={26} aria-hidden="true" /><h2>{text.addressTitle}</h2><address>{common.hospital}<br />{common.address}</address></article>
            <article><Phone size={25} aria-hidden="true" /><h2>{text.phoneTitle}</h2><a className="site-phone-number" href={hospitalPhone}>{phone}</a><p>{text.phoneText}</p></article>
            <article><CalendarDays size={25} aria-hidden="true" /><h2>{text.hoursTitle}</h2><p>{common.hours}</p><p>{common.beforeTravel}</p></article>
          </div>
          <div className="site-location-card">
            <HospitalLocationMap label="Google Maps खोलें" />
            <div className="site-location-card-bottom"><h2>{text.mapTitle}</h2><p>{text.mapText}</p></div>
          </div>
        </div>
      </section>
      <section className="site-section mm-wrap"><h2>{text.stepsTitle}</h2><BulletList items={text.steps} /></section>
    </div>
  );
}

const PAGES: Record<string, React.ComponentType> = {
  [PATHS.home]: HomePage, [PATHS.doctor]: DoctorPage, [PATHS.stone]: StonePage, [PATHS.urologist]: UrologistPage, [PATHS.contact]: ContactPage,
};

function Page() {
  const { pathname } = useLocation();
  const Current = PAGES[pathname.replace(/\/+$/, '')];
  return Current ? <Current /> : null;
}

export const hindiSite = { Header, Page, Footer };
export type HindiSite = typeof hindiSite;
