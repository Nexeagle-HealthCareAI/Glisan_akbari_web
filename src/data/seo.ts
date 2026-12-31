import { HOSPITAL_NAME, DOCTOR_NAME, HOSPITAL_CITY, HOSPITAL_SHORT_ADDRESS, SITE_URL, ALLOW_INDEXING } from './identity';
import { UROLOGY_SERVICES } from './config';
import { ADDITIONAL_CARE_TOPICS, additionalTopicPath } from './additionalCareTopics';
import { SERVICE_IMAGES } from './serviceImages';
import { DOCTOR_SHARE_IMAGE } from './pageImages';
import { HOMEPAGE_SEO, HOMEPAGE_URL } from './homepageSeo';
import { CARE_DEPARTMENTS, careDepartmentPath } from './careDepartments';
import { PUBLISHED_BLOG_POSTS, blogPath } from './blogs';
import { LOCATION_CONTENT, UPCOMING_CAMPS } from './content';
import { NEUROLOGY_PATH, NEUROLOGY_SEO, NEUROLOGY_TOPICS, neurologyTopicImage, neurologyTopicPath } from './neurology';

export { SITE_URL, ALLOW_INDEXING };
import { UROLOGY_AD_PATH } from './routes';
import { HINDI_PAGES } from './languages';
export { ROUTE_REDIRECTS } from './routes';

/**
 * Set to true only at launch, after all placeholders are replaced.
 */
// Indexing is opt-in through the shared, validated environment configuration.

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  canonical: string;
  url: string;
  imagePath?: string;
  imageAlt?: string;
  noindex?: boolean;
}

/**
 * Helper to build canonical and og:url without hashes or trailing slashes
 */
export function getFullUrl(path: string): string {
  const pathname = path.split(/[?#]/, 1)[0] || '/';
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  return `${SITE_URL}${cleanPath}`;
}

export const ROUTES_SEO: Record<string, RouteSeo> = {
  '/': {
    path: '/',
    title: HOMEPAGE_SEO.title,
    description: HOMEPAGE_SEO.description,
    canonical: HOMEPAGE_URL,
    url: HOMEPAGE_URL,
  },
  '/doctors': {
    path: '/doctors',
    title: `Our Doctors | ${HOSPITAL_NAME}, ${HOSPITAL_CITY}`,
    description:
      `Meet the doctors at ${HOSPITAL_NAME}, ${HOSPITAL_SHORT_ADDRESS}, and request an appointment.`,
    canonical: getFullUrl('/doctors'),
    url: getFullUrl('/doctors'),
  },
  '/doctors/dr-md-taquedis-noori': {
    path: '/doctors/dr-md-taquedis-noori',
    // The profile answers searches for Dr Noori by name; "urologist in Purnia" searches belong to /services/urologist-in-purnia.
    title: `${DOCTOR_NAME}, MCh Urology | Doctor Profile`,
    description:
      `Profile of ${DOCTOR_NAME}, MBBS, MS, MCh (Urology), at ${HOSPITAL_NAME}, ${HOSPITAL_SHORT_ADDRESS}: qualifications, languages and how to book.`,
    canonical: getFullUrl('/doctors/dr-md-taquedis-noori'),
    url: getFullUrl('/doctors/dr-md-taquedis-noori'),
    imagePath: DOCTOR_SHARE_IMAGE.src,
    imageAlt: DOCTOR_SHARE_IMAGE.alt,
  },
  '/services/urologist-in-purnia': {
    path: '/services/urologist-in-purnia',
    title: 'Urologist in Purnia | Urology Doctor, Dr. Md Taquedis Noori',
    description: 'Urologist and urology doctor in Purnia: Dr. Md Taquedis Noori, MCh, at Line Bazar for kidney stones, prostate and urine problems. OPD 10 AM to 4 PM.',
    canonical: getFullUrl('/services/urologist-in-purnia'), url: getFullUrl('/services/urologist-in-purnia'),
  },
  // For the Google Search ad only: not indexed, so it does not compete with /services/urologist-in-purnia.
  [UROLOGY_AD_PATH]: {
    path: UROLOGY_AD_PATH,
    noindex: true,
    title: 'Urologist in Purnia | Kidney Stone, Urine & Prostate',
    description: 'Urology department at Glisan Akbari Super Speciality Hospital, Line Bazar, Purnia: kidney stone, urine and prostate problems. OPD on WhatsApp or call 9234606330.',
    canonical: getFullUrl(UROLOGY_AD_PATH),
    url: getFullUrl(UROLOGY_AD_PATH),
  },
  '/explore-care': {
    path: '/explore-care',
    title: `Hospital Facilities & Care in ${HOSPITAL_CITY} | Glisan Akbari`,
    description:
      `Explore hospital facilities in ${HOSPITAL_CITY}, including emergency care, ICU, HDU and private rooms. Get help planning your visit or a hospital stay.`,
    canonical: getFullUrl('/explore-care'),
    url: getFullUrl('/explore-care'),
  },
  '/faqs': {
    path: '/faqs',
    title: `Frequently Asked Questions | Urology Consultation ${HOSPITAL_CITY}`,
    description:
      'Answers to common questions about booking on Doctor Dekho, preparing reports for a consultation, and finding the hospital.',
    canonical: getFullUrl('/faqs'),
    url: getFullUrl('/faqs'),
  },
  '/blogs': {
    path: '/blogs',
    noindex: PUBLISHED_BLOG_POSTS.length === 0,
    title: 'Health Blog | Glisan Akbari Hospital, Purnea',
    description: 'Explore the Glisan Akbari Hospital health blog for articles about urology, ENT, general medicine, anaesthesia and neurology, explained in simple words.',
    canonical: getFullUrl('/blogs'),
    url: getFullUrl('/blogs'),
  },
  '/contact': {
    path: '/contact',
    title: `Contact & Directions | Glisan Akbari Hospital, ${HOSPITAL_CITY}`,
    description:
      `Reach ${HOSPITAL_NAME} in ${HOSPITAL_SHORT_ADDRESS}. OPD contact numbers, address, and consultation directions.`,
    canonical: getFullUrl('/contact'),
    url: getFullUrl('/contact'),
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    noindex: true,
    title: `Privacy Policy | ${DOCTOR_NAME} Urology Care`,
    description:
      'How we handle information from this website and from WhatsApp, Facebook and Instagram messages and enquiry forms, and how to ask us to delete it.',
    canonical: getFullUrl('/privacy-policy'),
    url: getFullUrl('/privacy-policy'),
  },
  '/terms': {
    path: '/terms',
    noindex: true,
    title: `Terms & Conditions | ${DOCTOR_NAME} Urology Care`,
    description:
      `Terms and conditions of use and medical website disclaimer for ${DOCTOR_NAME}.`,
    canonical: getFullUrl('/terms'),
    url: getFullUrl('/terms'),
  },
  '/404': {
    noindex: true,
    path: '/404',
    title: `Page Not Found (404) | ${DOCTOR_NAME}`,
    description:
      `The requested urology care page could not be found. Return to home or schedule an appointment with ${DOCTOR_NAME}.`,
    canonical: getFullUrl('/404'),
    url: getFullUrl('/404'),
  },
  '/sitemap': {
    path: '/sitemap',
    noindex: true,
    title: `Sitemap | ${HOSPITAL_NAME}`,
    description: 'Find hospital departments, urology services, doctors, emergency care information and practical details for your visit in one clear sitemap.',
    canonical: getFullUrl('/sitemap'),
    url: getFullUrl('/sitemap'),
  },
};

// Each department uses a dedicated canonical static page.
CARE_DEPARTMENTS.filter((department) => department.id !== 'urology').forEach((department) => {
  const path = careDepartmentPath(department.id);
  ROUTES_SEO[path] = {
    path,
    title: `${department.label} Care in ${HOSPITAL_CITY} | Glisan Akbari`,
    description: `Explore ${department.label} care in ${HOSPITAL_CITY}. See common concerns, what to discuss at a consultation and how to check appointment availability.`,
    canonical: getFullUrl(path),
    url: getFullUrl(path),
  };
});

ROUTES_SEO[NEUROLOGY_PATH] = {
  path: NEUROLOGY_PATH, title: NEUROLOGY_SEO.title, description: NEUROLOGY_SEO.description,
  canonical: getFullUrl(NEUROLOGY_PATH), url: getFullUrl(NEUROLOGY_PATH),
  imagePath: NEUROLOGY_SEO.image.social, imageAlt: NEUROLOGY_SEO.image.alt,
};
NEUROLOGY_TOPICS.forEach((topic) => {
  const path = neurologyTopicPath(topic);
  ROUTES_SEO[path] = {
    path, title: topic.seoTitle, description: topic.seoDescription,
    canonical: getFullUrl(path), url: getFullUrl(path),
    imagePath: neurologyTopicImage(topic).social, imageAlt: topic.imageAlt,
  };
});

// Dynamically generate SEO metadata for each dedicated urological procedure page
UROLOGY_SERVICES.forEach((srv) => {
  const servicePath = `/services/${srv.slug}`;
  ROUTES_SEO[servicePath] = {
    path: servicePath,
    imagePath: srv.featuredImage?.social,
    imageAlt: srv.featuredImage?.alt,
    title: srv.seoTitle || `${srv.title} in ${HOSPITAL_CITY} | ${DOCTOR_NAME}`,
    description:
      srv.seoDescription ||
      `Explore ${srv.title.toLowerCase()} with ${DOCTOR_NAME} at ${HOSPITAL_NAME}, ${HOSPITAL_SHORT_ADDRESS}. Discuss your options in a consultation.`,
    canonical: getFullUrl(servicePath),
    url: getFullUrl(servicePath),
  };
});

// Neutral page metadata; the new topics' keyword research is intentionally deferred.
ADDITIONAL_CARE_TOPICS.forEach(topic => {
  const path = additionalTopicPath(topic);
  ROUTES_SEO[path] = { path, title: `${topic.title} | Glisan Akbari`, description: topic.seoDescription ?? topic.summary,
    canonical: getFullUrl(path), url: getFullUrl(path),
    imagePath: SERVICE_IMAGES[topic.id].social, imageAlt: SERVICE_IMAGES[topic.id].alt };
});

PUBLISHED_BLOG_POSTS.forEach((post) => {
  const path = blogPath(post.slug);
  ROUTES_SEO[path] = { path, title: post.seoTitle ?? `${post.title} | Glisan Akbari`, description: post.seoDescription ?? post.excerpt,
    canonical: getFullUrl(path), url: getFullUrl(path) };
});

if (UPCOMING_CAMPS.length > 0) {
  ROUTES_SEO['/health-camps'] = { path: '/health-camps', title: `Free Health Camps near ${HOSPITAL_CITY} | Glisan Akbari`,
    description: `Upcoming health camps by ${HOSPITAL_NAME}: dates, places, doctors and what is checked. Walk in or call to book.`,
    canonical: getFullUrl('/health-camps'), url: getFullUrl('/health-camps') };
}

if (LOCATION_CONTENT.length > 0) {
  ROUTES_SEO['/areas'] = { path: '/areas', title: `Areas We Serve around ${HOSPITAL_CITY} | Glisan Akbari`,
    description: `Towns and villages whose families come to ${HOSPITAL_NAME}, with how to reach the hospital from each.`, canonical: getFullUrl('/areas'), url: getFullUrl('/areas') };
  for (const l of LOCATION_CONTENT) {
    const path = `/areas/${l.slug}`;
    ROUTES_SEO[path] = { path, title: l.seoTitle || `Hospital near ${l.town}${l.district ? `, ${l.district}` : ''} | Glisan Akbari`,
      description: (l.seoDescription || `${HOSPITAL_NAME} for patients from ${l.town}: ${l.distance ? l.distance + '. ' : ''}How to reach us and the care families from here come for.`).slice(0, 160),
      canonical: getFullUrl(path), url: getFullUrl(path) };
  }
}

// Hindi versions of the main pages (text in content/hi). Each keeps its own canonical address.
HINDI_PAGES.forEach(({ en, path, title, description }) => {
  ROUTES_SEO[path] = { path, title, description, canonical: getFullUrl(path), url: getFullUrl(path),
    imagePath: ROUTES_SEO[en].imagePath ?? (en === '/' ? HOMEPAGE_SEO.imagePath : undefined), imageAlt: title };
});

// Shell for the CRM's preview links: never indexed, never in the sitemap.
ROUTES_SEO['/preview'] = { path: '/preview', title: 'Preview | Glisan Akbari', description: 'A preview of a page that is not published yet.',
  canonical: '', url: '', noindex: true };

export const PRERENDER_ROUTES = Object.keys(ROUTES_SEO);
export const SITEMAP_ROUTES = PRERENDER_ROUTES.filter((route) => !ROUTES_SEO[route].noindex);

export function getSeoForPath(path: string): RouteSeo {
  // Normalize path by stripping trailing slash (except root '/')
  const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
  const base = ROUTES_SEO[normalized];
  if (base) return { ...base };

  return {
    ...ROUTES_SEO['/404'],
    path: normalized,
    canonical: '',
    url: '',
  };
}
