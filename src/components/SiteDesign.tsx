import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  MapPin,
  EllipsisVertical,
  X,
  ChevronDown,
  CalendarDays,
  FileText,
  Stethoscope,
  Heart,
  Navigation,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";
import { HOSPITAL_PROFILE, BOOKING_URL, HOSPITAL_PHONE_HREF, getHospitalWhatsAppHref } from "../data/config";
import { HOSPITAL_NAME } from "../data/identity";
import { MimoGuide } from "./MimoGuide";
import { CareNavigation } from "./CareNavigation";
import { getServicePage } from "../data/servicePageContent";
import type { MimoAction } from "./MimoMotion";
import { HOMEPAGE_ADDRESS, HOMEPAGE_LOCATION } from '../data/homepageSeo';
import { HOSPITAL_LOGO_ALT } from '../data/mediaDescriptions';
import { MemoCharacter, type MemoPose } from './MemoCharacter';
import { usePageMotion } from './usePageMotion';
import { ResponsiveCareImage } from './ResponsiveCareImage';
import type { CareImage } from '../data/serviceImages';
import './SiteMotion.css';
import { LOCATION_CONTENT, UPCOMING_CAMPS } from '../data/content';
import './PageHeroBackground.css';
import { LanguageSwitch } from './LanguageSwitch';
import { isHindiPage } from '../data/languages';

const MotionContext = createContext({ paused: false });
export const useSiteMotion = () => useContext(MotionContext);
export function SiteMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  usePageMotion(root, pathname);
  return (
    <MotionContext.Provider value={{ paused: false }}>
      <div
        ref={root}
        className={isHindiPage(pathname) ? "mm-home site-app site-hindi" : "mm-home site-app"}
        data-motion="playing"
      >
        <div className="site-scroll-progress" aria-hidden="true" />
        {children}
      </div>
    </MotionContext.Provider>
  );
}
export const hospitalPhone = HOSPITAL_PHONE_HREF;
export const hospitalMap = HOSPITAL_PROFILE.googleMapsUrl;
export const siteLinks = [
  ["/", "Home"],
  ["/doctors", "Our doctors"],
  ["/explore-care", "Explore care"],
  ["/services/urologist-in-purnia", "Departments"],
  ["/blogs", "Blogs"],
  ["/faqs", "FAQs"],
  ["/contact", "Visit us"],
];
export function Brand({ to = "/" }: { to?: string }) {
  const { pathname } = useLocation();
  return (
    <Link to={to} className="mm-brand" aria-label={HOSPITAL_NAME + " home"}>
      <span className="site-logo">
        <img src="/media/hospital-logo-208w.webp" alt={pathname === '/' ? `${HOSPITAL_NAME} in Purnea logo` : HOSPITAL_LOGO_ALT} width="208" height="208" />
      </span>
      <span>
        Glisan Akbari<small>SUPER SPECIALITY HOSPITAL</small>
      </span>
    </Link>
  );
}
/** The menu button's open state: closes on a new page, Escape, or a click outside the header. */
export function useHeaderMenu() {
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const { pathname, search } = useLocation();
  useEffect(() => {
    setMenu(false);
  }, [pathname, search]);
  useEffect(() => {
    if (!menu) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        document.getElementById("site-menu-button")?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [menu]);
  return { menu, setMenu, header };
}
export function Header() {
  const { menu, setMenu, header } = useHeaderMenu();
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main-content" className="mm-skip">
        Skip to content
      </a>
      <div className="mm-topline site-topline-mobile" data-contact-location="header">
        <a className="site-header-address" href={hospitalMap} target="_blank" rel="noreferrer"
          aria-label={`Get directions to ${HOSPITAL_NAME}, ${HOMEPAGE_LOCATION}`}>
          <MapPin size={14} />
          <span className="site-header-address-full">{pathname === '/' ? `${HOSPITAL_NAME}, ${HOMEPAGE_LOCATION}` : HOSPITAL_PROFILE.address.fullFormatted}</span>
          <span className="site-header-address-short">Line Bazar · Purnea</span>
        </a>
        <LanguageSwitch />
        <a href={hospitalPhone}>
          <Phone size={12} /> {HOSPITAL_PROFILE.phone}
        </a>
      </div>
      <header ref={header} className="mm-header mm-wrap site-header" data-contact-location="header" onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setMenu(false);
      }}>
        <Brand />
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink to="/explore-care">Explore care</NavLink>
          <CareNavigation onOpen={() => setMenu(false)} />
          <NavLink to="/doctors">Our doctors</NavLink>
          <NavLink to="/blogs">Blogs</NavLink>
          <NavLink to="/contact">Visit us</NavLink>
        </nav>
        <div className="mm-header-actions">
          <BookLink href="/doctors" ctaLocation="header" className="mm-button mm-header-book" />
          <button
            id="site-menu-button"
            className="site-menu-button"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close all pages menu" : "Open all pages menu"}
            aria-expanded={menu}
            aria-controls="site-menu"
          >
            {menu ? <X size={21} /> : <EllipsisVertical size={21} />}
          </button>
        </div>
        {menu && (
          <nav id="site-menu" className="site-menu" aria-label="All pages">
            <p className="mm-kicker">FIND YOUR WAY</p>
            {siteLinks.map(([to, label]) => (
              to === '/services/urologist-in-purnia' ? <CareNavigation key={to} inline onNavigate={() => setMenu(false)} /> :
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenu(false)}>
                {label}
                <ArrowUpRight size={16} />
              </NavLink>
            ))}
            <BookLink href="/doctors" ctaLocation="menu" onClick={() => setMenu(false)} />
          </nav>
        )}
      </header>
    </>
  );
}
export function SocialLinks() {
  return (
    <nav className="site-social-links" aria-label="Dr. Md Taquedis Noori on social media">
      <a href="https://www.instagram.com/drtaquedisnoori?dlrf=MWF2ZjVwdno4djc4YQ==" target="_blank" rel="noopener noreferrer" aria-label="Dr. Md Taquedis Noori on Instagram (opens in a new tab)" title="Instagram">
        <Instagram size={20} aria-hidden="true" />
      </a>
      <a href="https://www.facebook.com/share/1CFT1RJCwq/" target="_blank" rel="noopener noreferrer" aria-label="Dr. Md Taquedis Noori on Facebook (opens in a new tab)" title="Facebook">
        <Facebook size={20} aria-hidden="true" />
      </a>
      <a href="https://youtube.com/@drmdtaquedisnooriurology?si=MuSIyTSW64yfLc7a" target="_blank" rel="noopener noreferrer" aria-label="Dr. Md Taquedis Noori on YouTube (opens in a new tab)" title="YouTube">
        <Youtube size={20} aria-hidden="true" />
      </a>
    </nav>
  );
}
export function Footer() {
  const { pathname } = useLocation();
  const address = pathname === '/' ? {
    ...HOSPITAL_PROFILE.address,
    line2: 'Dharamshala Road',
    city: HOMEPAGE_ADDRESS.addressLocality,
  } : HOSPITAL_PROFILE.address;
  return (
    <footer className="site-footer site-footer-mobile" data-contact-location="footer">
      <div className="mm-wrap">
        <div className="site-footer-grid">
          <div>
            <Brand />
            <p>
              A familiar face.
              <br />A clearer journey to care.
            </p>
            <a className="mm-text-link" href={hospitalPhone}>
              <Phone size={15} />
              {HOSPITAL_PROFILE.phone}
            </a>
            <SocialLinks />
            <MemoCharacter pose="resting" className="site-footer-memo" />
          </div>
          <div>
            <h2>Explore</h2>
            {siteLinks.slice(1, 5).map(([to, label]) => (
              <Link key={to} to={to}>
                {/* The footer names the main urology page, so every page links to it by what it is about. */}
                {to === '/services/urologist-in-purnia' ? 'Urologist in Purnia' : label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Plan your visit</h2>
            {siteLinks.slice(5).map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
            {UPCOMING_CAMPS.length > 0 && <Link to="/health-camps">Health camps</Link>}
            {LOCATION_CONTENT.length > 0 && <Link to="/areas">Areas we serve</Link>}
            <BookLink href="/doctors" ctaLocation="footer" className="">Book appointment</BookLink>
          </div>
          <div>
            <h2>Find us in Purnia</h2>
            <address>
              {address.line2}
              <br />
              {address.area}, {address.city}
              <br />
              {address.stateAndPin}
            </address>
            <a
              href={hospitalMap}
              target="_blank"
              rel="noreferrer"
              className="mm-text-link"
            >
              Get directions <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>
            © {new Date().getFullYear()} {HOSPITAL_NAME}
          </span>
          <div>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/sitemap">Sitemap</Link>
            <a href="#main-content">Back to top ↑</a>
          </div>
        </div>
        <p className="site-disclaimer">
          Mimo is an illustrated digital guide. Information here is
          educational; your qualified doctor provides medical advice.
        </p>
        <p className="site-disclaimer">
          Website by{' '}
          <a href="https://digitaltalha.com/" target="_blank" rel="noopener">DigitalTalha</a>
        </p>
      </div>
    </footer>
  );
}
export function MobileActions() {
  const { pathname } = useLocation();
  const servicePage = getServicePage(pathname);
  return (
    <div className="mm-mobile-actions" data-contact-location="mobile_bar">
      <a href={hospitalPhone}>
        <Phone size={17} />
        Call hospital
      </a>
      <BookLink
        href={servicePage?.actionHref ?? "/doctors"}
        label={servicePage?.mobileActionLabel}
        ctaLocation="mobile_bar"
        className="site-mobile-book"
      />
    </div>
  );
}
export function GuideScene({
  action = "care",
  pose,
  message,
  cue = 0,
  label = "MIMO, YOUR DIGITAL GUIDE",
}: {
  action?: MimoAction;
  pose?: MemoPose;
  message: string;
  cue?: number;
  label?: string;
}) {
  const { paused } = useSiteMotion();
  const Icon =
    action === "booking"
      ? CalendarDays
      : action === "visit"
        ? Navigation
        : action === "doctor"
          ? Stethoscope
          : action === "faq"
            ? FileText
            : Heart;
  return (
    <div className={"site-guide mm-scene site-guide-" + action}>
      <span className="site-guide-orbit" />
      <span className="site-guide-orbit site-guide-orbit-two" />
      <div className="mm-speech">
        <span>{label}</span>
        <p>{message}</p>
      </div>
      <MimoGuide paused={paused} action={action} pose={pose} cue={cue} />
      <div className="site-guide-symbol">
        <Icon size={40} strokeWidth={1.2} />
      </div>
      <span className="site-guide-caption">
        A little guidance. One step at a time.
      </span>
    </div>
  );
}
export function PageHero({
  label,
  title,
  accent,
  description,
  action = "care",
  pose,
  message,
  children,
  image,
  imageLayout = 'side',
  breadcrumbs,
  home = { label: 'Home', to: '/' },
  imageCaption = "Illustration for general understanding.",
}: {
  image?: CareImage;
  imageLayout?: 'side' | 'background';
  imageCaption?: string;
  breadcrumbs?: { label: string; to?: string }[];
  home?: { label: string; to: string };
  label: string;
  title: string;
  accent: string;
  description: string;
  action?: MimoAction;
  pose?: MemoPose;
  message: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={'site-hero' + (image && imageLayout === 'background' ? ' site-background-hero' : ' mm-wrap')}>
      <div className={image && imageLayout === 'background' ? 'site-background-hero-content mm-wrap' : undefined}>
        <nav className="site-breadcrumb" aria-label="Breadcrumb">
          <Link to={home.to}>{home.label}</Link>
          {(breadcrumbs || [{ label }]).map((item, index) => <React.Fragment key={index}>
            <span aria-hidden="true">/</span>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </React.Fragment>)}
        </nav>
        <p className="mm-kicker">
          <span /> {label.toUpperCase()}
        </p>
        <h1>
          {`${title} `}
          <br />
          <em>{accent}</em>
        </h1>
        <p className="site-lead">{description}</p>
        {children && <div className="site-hero-actions">{children}</div>}
      </div>
      {image && imageLayout === 'background' ? <>
        <div className="site-background-hero-media">
          <span className="site-background-hero-ambient" aria-hidden="true"><ResponsiveCareImage image={{ ...image, alt: '' }} hero sizes="100vw" /></span>
          <ResponsiveCareImage image={image} hero sizes="100vw" />
        </div>
        <span className="site-background-hero-caption">{imageCaption}</span>
      </> : image ? <figure className={'site-service-feature' + (image.src.includes('dr-md-taquedis-noori') ? ' site-portrait-feature' : '')}>
        <ResponsiveCareImage image={image} hero />
        {pose && <MemoCharacter pose={pose} className="site-feature-memo" />}
        <figcaption>{imageCaption}</figcaption>
      </figure> : <GuideScene action={action} pose={pose} message={message} />}
    </section>
  );
}
export function SectionHeading({
  number,
  title,
  note,
}: {
  number: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="site-section-heading">
      <div>
        <p className="mm-kicker">{number} / A LITTLE MORE CLARITY</p>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}
type BookingCtaLocation =
  | "header" | "menu" | "footer" | "mobile_bar"
  | "homepage_hero" | "homepage_visit" | "doctor_directory" | "doctor_profile"
  | "department" | "service_page" | "visit_cta" | "blog_article";

export function BookLink({
  label = "Book appointment",
  href = BOOKING_URL,
  ctaLocation,
  className = "mm-button",
  children,
  message,
  onClick,
}: {
  label?: string;
  href?: string;
  ctaLocation: BookingCtaLocation;
  className?: string;
  children?: React.ReactNode;
  /** Text already typed in the visitor's WhatsApp, in place of the site's usual one. */
  message?: string;
  onClick?: () => void;
}) {
  const whatsAppHref = href.startsWith("tel:") ? undefined : getHospitalWhatsAppHref(message);
  const destination = whatsAppHref ?? href;
  const content = children ?? <>{label}<ArrowUpRight size={17} aria-hidden="true" /></>;

  if (destination.startsWith("/")) {
    return <Link className={className} to={destination} onClick={onClick}>{content}</Link>;
  }

  return (
    <a
      className={className}
      href={destination}
      target={whatsAppHref ? "_blank" : undefined}
      rel={whatsAppHref ? "noopener noreferrer" : undefined}
      data-cta-location={whatsAppHref ? ctaLocation : undefined}
      onClick={() => {
        if (whatsAppHref) {
          const browser = window as Window & { dataLayer?: unknown[] };
          const dataLayer = browser.dataLayer ??= [];
          dataLayer.push({ event: "whatsapp_click", cta_location: ctaLocation });
          // Reset the shared variable after the click is queued.
          dataLayer.push({ cta_location: null });
        }
        onClick?.();
      }}
    >
      {content}
    </a>
  );
}
export function VisitCTA() {
  return (
    <section className="site-cta mm-wrap">
      <div>
        <p className="mm-kicker">LET’S TAKE THE NEXT STEP</p>
        <h2>
          A conversation
          <br />
          can bring clarity.
        </h2>
        <p>Book a consultation or call our team to plan your visit.</p>
      </div>
      <div>
        <BookLink href="/doctors" ctaLocation="visit_cta">
          Plan your appointment <ArrowUpRight size={18} />
        </BookLink>
        <a href={hospitalPhone} className="mm-text-link">
          <Phone size={16} />
          {HOSPITAL_PROFILE.phone}
        </a>
      </div>
    </section>
  );
}
export function Accordion({
  items,
  prefix = "question",
}: {
  items: { question: string; answer: React.ReactNode }[];
  prefix?: string;
}) {
  return (
    <div className="site-accordion">
      {items.map((item, i) => (
        <details key={item.question} name={prefix}>
          <summary>
            {item.question}
            <ChevronDown size={19} />
          </summary>
          <div>{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="site-bullets">
      {items.map((item) => (
        <li key={item}>
          <ArrowRight size={15} />
          {item}
        </li>
      ))}
    </ul>
  );
}
