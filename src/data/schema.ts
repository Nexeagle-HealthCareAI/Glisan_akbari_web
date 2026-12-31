import { PATIENT_FAQS } from './patientFaqs';
import { SITE_URL, getFullUrl } from './seo';
import { DOCTOR_PROFILE, HOSPITAL_PROFILE, UROLOGY_SERVICES, DR_NOORI_BOOKING_URL, DR_NOORI_GOOGLE_PROFILE, DR_NOORI_SAME_AS } from './config';
import { DOCTOR_PORTRAIT_ALT, DOCTOR_PORTRAIT_IMAGE, DOCTOR_PORTRAIT_WHITE } from './pageImages';
import { HOSPITAL_NAME, DOCTOR_NAME } from './identity';
import { HOMEPAGE_ADDRESS, HOMEPAGE_SEO, HOMEPAGE_URL } from './homepageSeo';
import { CARE_DEPARTMENTS, careDepartmentPath } from './careDepartments';
import { PUBLISHED_BLOG_POSTS, blogPath, blogPlainText, isDrNoori } from './blogs';
import { NEUROLOGY_PATH, NEUROLOGY_SEO, NEUROLOGY_TOPICS, neurologyTopicImage, neurologyTopicPath } from './neurology';
import { ADDITIONAL_CARE_TOPICS, additionalTopicPath } from './additionalCareTopics';
import { LOCATION_CONTENT, UPCOMING_CAMPS } from './content';
import { SERVICE_IMAGES } from './serviceImages';
import { UROLOGY_AD_PATH } from './routes';
import { HINDI_PAGES } from './languages';

/**
 * Format phone number into clean E.164 international standard (+919234606330).
 */
export function formatInternationalPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) {
    return `+${digits}`;
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return `+91${digits.slice(1)}`;
  }
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  return phone;
}

/**
 * Detects if a value contains any placeholder marker.
 */
function containsPlaceholder(val: unknown): boolean {
  if (typeof val === 'string') {
    return val.includes('[PLACEHOLDER');
  }
  return false;
}

/**
 * Recursively removes any field containing "[PLACEHOLDER".
 * Never outputs placeholder text in structured JSON-LD schema.
 */
export function cleanSchemaValue<T>(obj: T): T | undefined {
  if (obj === null || obj === undefined) return undefined;
  if (typeof obj === 'string') {
    return containsPlaceholder(obj) ? undefined : obj;
  }
  if (typeof obj !== 'object') {
    return obj;
  }
  if (Array.isArray(obj)) {
    const cleanedArr = obj
      .map((item) => cleanSchemaValue(item))
      .filter((item) => item !== undefined);
    return cleanedArr.length > 0 ? (cleanedArr as unknown as T) : undefined;
  }
  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(obj)) {
    const cleanedVal = cleanSchemaValue(val);
    if (cleanedVal !== undefined) {
      result[key] = cleanedVal;
    }
  }
  return Object.keys(result).length > 0 ? (result as T) : undefined;
}

const BREADCRUMB_LABELS: Record<string, string> = {
  '/doctors': 'Our Doctors',
  '/doctors/dr-md-taquedis-noori': DOCTOR_NAME,
  '/services/urologist-in-purnia': 'Urologist in Purnia',
  '/explore-care': 'Explore care',
  '/blogs': 'Blogs',
  '/faqs': 'FAQs',
  '/contact': 'Visit us',
  '/privacy-policy': 'Privacy Policy',
  '/terms': 'Terms',
  '/404': 'Page Not Found',
  '/sitemap': 'Sitemap',
  '/areas': 'Areas we serve',
  '/health-camps': 'Health camps',
  [UROLOGY_AD_PATH]: 'Urologist in Purnia',
};

/**
 * Generates per-page Schema.org JSON-LD structured data with stable linked entities.
 * Includes Physician and Hospital on all pages, FAQPage on /faqs, and BreadcrumbList on all non-home pages.
 */
/** Each upcoming health camp as an event, so search engines can show its date and place. */
function campEvents() {
  return { '@context': 'https://schema.org', '@graph': UPCOMING_CAMPS.map((c) => ({
    '@type': 'Event', name: c.title, startDate: `${c.date}T${c.startTime}:00+05:30`, endDate: `${c.date}T${c.endTime}:00+05:30`,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled', description: c.description,
    location: { '@type': 'Place', name: c.place, address: { '@type': 'PostalAddress', streetAddress: c.address || c.place, addressRegion: 'Bihar', addressCountry: 'IN' } },
    organizer: { '@type': 'Hospital', name: HOSPITAL_NAME, url: getFullUrl('/'), telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone) },
    ...(c.free ? { isAccessibleForFree: true } : {}),
    url: `${getFullUrl('/health-camps')}#${c.slug}`,
  })) };
}

/** Districts patients travel from, named as places the urology service covers (where people actually come from). */
export const AREAS_SERVED = ['Purnia', 'Kishanganj', 'Araria', 'Katihar', 'Madhepura', 'Saharsa', 'Uttar Dinajpur', 'Malda'];

function areasServed() {
  const towns = [...AREAS_SERVED, ...LOCATION_CONTENT.map((l) => l.town)];
  return Array.from(new Set(towns)).map((name) => ({ '@type': AREAS_SERVED.includes(name) && name !== 'Purnia' ? 'AdministrativeArea' : 'Place', name }));
}

export function generatePageSchema(path: string) {
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  if (normalizedPath === '/health-camps') return campEvents();
  const hindi = HINDI_PAGES.find((page) => page.path === normalizedPath);
  if (hindi) {
    // Same hospital and doctor entities as the English pages; only the page itself is in Hindi.
    const pageUrl = getFullUrl(hindi.path);
    const hospitalId = `${SITE_URL}/#hospital`;
    const physicianId = `${SITE_URL}/#physician`;
    const isMedical = hindi.en.startsWith('/services/');
    return { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Hospital', '@id': hospitalId, name: HOSPITAL_NAME, url: getFullUrl('/'), telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone),
        address: { '@type': 'PostalAddress', ...HOMEPAGE_ADDRESS }, hasMap: HOSPITAL_PROFILE.googleMapsUrl },
      { '@type': ['Physician', 'Person'], '@id': physicianId, name: DOCTOR_PROFILE.name, url: getFullUrl('/doctors/dr-md-taquedis-noori'),
        jobTitle: DOCTOR_PROFILE.professionalTitle, medicalSpecialty: 'https://schema.org/Urologic', image: getFullUrl(DOCTOR_PORTRAIT_WHITE.src),
        sameAs: DR_NOORI_SAME_AS, worksFor: { '@id': hospitalId } },
      { '@type': isMedical ? 'MedicalWebPage' : 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: hindi.title, description: hindi.description,
        inLanguage: 'hi', publisher: { '@id': hospitalId }, about: { '@id': hindi.en === '/' || hindi.en === '/contact' ? hospitalId : physicianId } },
      ...(hindi.en === '/' ? [] : [{ '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'होम', item: getFullUrl('/hi') },
        { '@type': 'ListItem', position: 2, name: hindi.title.split(/[|:]/)[0].trim(), item: pageUrl },
      ] }]),
    ] };
  }
  const area = normalizedPath.startsWith('/areas/') ? LOCATION_CONTENT.find((l) => `/areas/${l.slug}` === normalizedPath) : undefined;
  if (area) {
    // A town's page: the doctor and the hospital, the page itself as care for people from that town, its questions and where it sits.
    const pageUrl = getFullUrl(normalizedPath);
    const hospitalId = `${SITE_URL}/#hospital`;
    const physicianId = `${SITE_URL}/#physician`;
    const town = area.district && area.district !== area.town ? `${area.town}, ${area.district}` : area.town;
    return { '@context': 'https://schema.org', '@graph': [
      cleanSchemaValue({ '@type': 'Physician', '@id': physicianId, name: DOCTOR_PROFILE.name, url: `${SITE_URL}/doctors/dr-md-taquedis-noori`, medicalSpecialty: 'Urology',
        worksFor: { '@id': hospitalId }, telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone), sameAs: DR_NOORI_GOOGLE_PROFILE.url }),
      cleanSchemaValue({ '@type': 'Hospital', '@id': hospitalId, name: HOSPITAL_PROFILE.name || HOSPITAL_NAME, url: `${SITE_URL}/`,
        telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone), hasMap: HOSPITAL_PROFILE.googleMapsUrl }),
      cleanSchemaValue({ '@type': 'MedicalWebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: area.heading || `${HOSPITAL_NAME} for patients from ${area.town}`,
        about: { '@type': 'Service', name: `Care for patients from ${area.town}`, provider: [{ '@id': physicianId }, { '@id': hospitalId }],
          areaServed: { '@type': 'Place', name: town } } }),
      ...(area.faqs?.length ? [{ '@type': 'FAQPage', mainEntity: area.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }] : []),
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: getFullUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Areas we serve', item: getFullUrl('/areas') },
        { '@type': 'ListItem', position: 3, name: area.town, item: pageUrl } ] },
    ] };
  }
  const additional = ADDITIONAL_CARE_TOPICS.find(topic => additionalTopicPath(topic) === normalizedPath);
  const additionalDepartment = CARE_DEPARTMENTS.find(department => ['ent', 'general-medicine', 'anesthesiology'].includes(department.id)
    && (additional?.departmentId === department.id || careDepartmentPath(department.id) === normalizedPath));
  if (additionalDepartment) {
    const pageUrl = getFullUrl(normalizedPath);
    const departmentUrl = getFullUrl(careDepartmentPath(additionalDepartment.id));
    const hospitalId = `${SITE_URL}/#hospital`;
    return { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Hospital', '@id': hospitalId, name: HOSPITAL_NAME, url: getFullUrl('/'), telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone) },
      { '@type': 'MedicalWebPage', '@id': `${pageUrl}#webpage`, url: pageUrl,
        name: additional?.title || additionalDepartment.label,
        description: additional?.summary || `${additionalDepartment.label} care at ${HOSPITAL_NAME}`,
        inLanguage: 'en-IN', publisher: { '@id': hospitalId },
        ...(additional ? { image: getFullUrl(SERVICE_IMAGES[additional.id].social),
          isPartOf: { '@id': `${departmentUrl}#webpage` }, citation: additional.references.map(reference => reference.url) } : {}) },
      ...(!additional ? [{ '@type': 'ItemList', name: additionalDepartment.label + ' care topics',
        itemListElement: ADDITIONAL_CARE_TOPICS.filter(topic => topic.departmentId === additionalDepartment.id).map((topic, index) => ({ '@type': 'ListItem', position: index + 1, name: topic.title, url: getFullUrl(additionalTopicPath(topic)) })) }] : []),
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: getFullUrl('/') },
        { '@type': 'ListItem', position: 2, name: additionalDepartment.label, item: departmentUrl },
        ...(additional ? [{ '@type': 'ListItem', position: 3, name: additional.title, item: pageUrl }] : []) ] },
    ] };
  }
  const neurologyTopic = NEUROLOGY_TOPICS.find((topic) => neurologyTopicPath(topic) === normalizedPath);
  if (normalizedPath === NEUROLOGY_PATH || neurologyTopic) {
    const hospitalId = `${SITE_URL}/#hospital`;
    const pageUrl = getFullUrl(normalizedPath);
    const image = neurologyTopic ? neurologyTopicImage(neurologyTopic) : NEUROLOGY_SEO.image;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Hospital', '@id': hospitalId, name: HOSPITAL_NAME,
          url: getFullUrl('/'), telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone),
          address: { '@type': 'PostalAddress',
            streetAddress: `${HOSPITAL_PROFILE.address.line2}, ${HOSPITAL_PROFILE.address.area}`,
            addressLocality: HOSPITAL_PROFILE.address.city, addressRegion: HOSPITAL_PROFILE.address.state,
            postalCode: HOSPITAL_PROFILE.address.pincode, addressCountry: 'IN' },
        },
        {
          '@type': 'MedicalWebPage', '@id': `${pageUrl}#webpage`, url: pageUrl,
          name: neurologyTopic?.heading || NEUROLOGY_SEO.heading,
          description: neurologyTopic?.seoDescription || NEUROLOGY_SEO.description,
          inLanguage: 'en-IN', image: getFullUrl(image.social),
          publisher: { '@id': hospitalId },
          ...(neurologyTopic ? {
            isPartOf: { '@id': `${getFullUrl(NEUROLOGY_PATH)}#webpage` },
            citation: neurologyTopic.references.map((reference) => reference.url),
          } : {}),
        },
        ...(!neurologyTopic ? [{
          '@type': 'ItemList', name: 'Neurology care topics',
          itemListElement: NEUROLOGY_TOPICS.map((topic, index) => ({
            '@type': 'ListItem', position: index + 1, name: topic.title, url: getFullUrl(neurologyTopicPath(topic)),
          })),
        }] : []),
        {
          '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: getFullUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Neurology', item: getFullUrl(NEUROLOGY_PATH) },
            ...(neurologyTopic ? [{ '@type': 'ListItem', position: 3, name: neurologyTopic.label, item: pageUrl }] : []),
          ],
        },
      ],
    };
  }
  const blogPost = PUBLISHED_BLOG_POSTS.find((post) => blogPath(post.slug) === normalizedPath);
  if (normalizedPath === '/blogs' || blogPost) {
    const blogUrl = getFullUrl('/blogs');
    const pageUrl = getFullUrl(normalizedPath);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog', '@id': `${blogUrl}#blog`, url: blogUrl,
          name: 'The Health Journal — Glisan Akbari Hospital',
          ...(PUBLISHED_BLOG_POSTS.length > 0 ? { blogPost: PUBLISHED_BLOG_POSTS.map((post) => ({
            '@type': 'BlogPosting', '@id': `${getFullUrl(blogPath(post.slug))}#article`,
            headline: post.title, url: getFullUrl(blogPath(post.slug)),
          })) } : {}),
        },
        ...(blogPost ? [{
          '@type': 'BlogPosting', '@id': `${pageUrl}#article`, url: pageUrl,
          headline: blogPost.title, description: blogPost.excerpt,
          inLanguage: blogPost.language ?? 'en',
          datePublished: blogPost.publishedAt,
          author: blogPost.author === HOSPITAL_NAME || /hospital/i.test(blogPost.author)
            ? { '@type': 'Organization', '@id': `${SITE_URL}/#hospital`, name: HOSPITAL_NAME, url: getFullUrl('/') }
            : isDrNoori(blogPost.author)
              ? {
                '@type': ['Physician', 'Person'], '@id': `${SITE_URL}/#physician`, name: DOCTOR_PROFILE.name,
                url: getFullUrl('/doctors/dr-md-taquedis-noori'), jobTitle: DOCTOR_PROFILE.professionalTitle,
              }
              : { '@type': 'Person', name: blogPost.author },
          publisher: { '@type': 'Organization', name: HOSPITAL_NAME },
          mainEntityOfPage: {
            '@type': 'WebPage', '@id': pageUrl,
            // Link the medical reviewer to the site-wide Physician entity and his photo.
            ...(blogPost.reviewedBy && isDrNoori(blogPost.reviewedBy) ? {
              reviewedBy: {
                '@type': ['Physician', 'Person'], '@id': `${SITE_URL}/#physician`, name: DOCTOR_PROFILE.name,
                url: getFullUrl('/doctors/dr-md-taquedis-noori'), jobTitle: DOCTOR_PROFILE.professionalTitle,
                image: getFullUrl(DOCTOR_PORTRAIT_WHITE.src), sameAs: DR_NOORI_SAME_AS,
              },
              ...(blogPost.reviewedOn ? { lastReviewed: blogPost.reviewedOn } : {}),
            } : {}),
          },
          isPartOf: { '@id': `${blogUrl}#blog` },
          ...(blogPost.image ? { image: getFullUrl(blogPost.image.src) } : {}),
        }] : []),
        ...(blogPost?.faqs?.length ? [{
          '@type': 'FAQPage', '@id': `${pageUrl}#faqs`,
          mainEntity: blogPost.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: blogPlainText(faq.answer) } })),
        }] : []),
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: getFullUrl('/') },
            { '@type': 'ListItem', position: 2, name: 'Blogs', item: blogUrl },
            ...(blogPost ? [{ '@type': 'ListItem', position: 3, name: blogPost.title, item: pageUrl }] : []),
          ],
        },
      ],
    };
  }
  if (normalizedPath === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [{
        '@type': 'Hospital',
        '@id': `${HOMEPAGE_URL}#hospital`,
        name: HOSPITAL_NAME,
        ...(HOMEPAGE_URL ? {
          url: HOMEPAGE_URL,
          image: new URL(HOMEPAGE_SEO.imagePath, HOMEPAGE_URL).href,
          logo: new URL('/media/hospital-logo.png', HOMEPAGE_URL).href,
        } : {}),
        address: { '@type': 'PostalAddress', ...HOMEPAGE_ADDRESS },
        telephone: formatInternationalPhone(HOSPITAL_PROFILE.phone),
        // Specialist practice listings support Urology and Anesthesiology.
        // Avoid converting educational topics into claims about hospital facilities.
        medicalSpecialty: ['https://schema.org/Urologic', 'https://schema.org/Anesthesia'],
      }],
    };
  }
  const hospitalId = `${SITE_URL}/#hospital`;
  const physicianId = `${SITE_URL}/#physician`;
  const cleanPhone = formatInternationalPhone(HOSPITAL_PROFILE.phone);

  const sharedAddress = cleanSchemaValue({
    '@type': 'PostalAddress',
    streetAddress: `${HOSPITAL_PROFILE.address.line2}, ${HOSPITAL_PROFILE.address.area}`,
    addressLocality: HOSPITAL_PROFILE.address.city,
    addressRegion: HOSPITAL_PROFILE.address.state,
    postalCode: HOSPITAL_PROFILE.address.pincode,
    addressCountry: 'IN',
  });

  // 1. Hospital Entity
  const hospitalEntity = cleanSchemaValue({
    '@type': 'Hospital',
    '@id': hospitalId,
    name: HOSPITAL_PROFILE.name || HOSPITAL_NAME,
    url: `${SITE_URL}/`,
    telephone: cleanPhone,
    hasMap: HOSPITAL_PROFILE.googleMapsUrl,
    address: sharedAddress,
  });

  // 2. Physician Entity (Urology) linked to Hospital. Also typed as Person so that
  // jobTitle, knowsLanguage and hasCredential are valid. One @id, reused on every page.
  const physicianEntity = cleanSchemaValue({
    '@type': ['Physician', 'Person'],
    '@id': physicianId,
    name: DOCTOR_PROFILE.name,
    alternateName: ['Dr. Taquedis Noori', 'Dr. Noori', DR_NOORI_GOOGLE_PROFILE.name],
    url: `${SITE_URL}/doctors/dr-md-taquedis-noori`,
    image: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#physician-photo`,
      url: getFullUrl(DOCTOR_PORTRAIT_WHITE.src),
      contentUrl: getFullUrl(DOCTOR_PORTRAIT_WHITE.src),
      width: DOCTOR_PORTRAIT_WHITE.width,
      height: DOCTOR_PORTRAIT_WHITE.height,
      caption: DOCTOR_PORTRAIT_ALT,
    },
    jobTitle: DOCTOR_PROFILE.professionalTitle,
    medicalSpecialty: 'https://schema.org/Urologic',
    areaServed: areasServed(),
    description: `${DOCTOR_PROFILE.name}, ${DOCTOR_PROFILE.qualifications}, is a ${DOCTOR_PROFILE.professionalTitle} with ${DOCTOR_PROFILE.yearsOfExperience} at ${HOSPITAL_PROFILE.name}, Purnia.`,
    hasCredential: ['MBBS', 'MS (General Surgery)', 'MCh (Urology)'].map((name) => ({
      '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name,
    })),
    knowsLanguage: DOCTOR_PROFILE.languages.split(',').map((language) => language.trim()),
    sameAs: DR_NOORI_SAME_AS,
    telephone: cleanPhone,
    worksFor: {
      '@type': 'Hospital',
      '@id': hospitalId,
      name: HOSPITAL_PROFILE.name,
    },
    hospitalAffiliation: {
      '@type': 'Hospital',
      '@id': hospitalId,
      name: HOSPITAL_PROFILE.name,
    },
    address: sharedAddress,
  });

  // 3. Optional FAQPage on /faqs (built only from non-placeholder FAQ items)
  let faqEntity: any = undefined;
  if (normalizedPath === '/faqs') {
    const validFaqs = PATIENT_FAQS.filter(
      (f) => !containsPlaceholder(f.question) && !containsPlaceholder(f.answer)
    ).map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    }));

    if (validFaqs.length > 0) {
      faqEntity = cleanSchemaValue({
        '@type': 'FAQPage',
        mainEntity: validFaqs,
      });
    }
  }

  // 4. Dedicated MedicalProcedure & FAQPage for individual service pages (/services/:slug)
  let procedureEntity: any = undefined;
  const currentService = normalizedPath.startsWith('/services/')
    ? UROLOGY_SERVICES.find((s) => `/services/${s.slug}` === normalizedPath)
    : undefined;

  if (currentService) {
    procedureEntity = cleanSchemaValue({
      '@type': 'MedicalWebPage', '@id': `${getFullUrl(normalizedPath)}#webpage`,
      url: getFullUrl(normalizedPath), name: currentService.title,
      description: currentService.description,
      ...(currentService.featuredImage ? { image: getFullUrl(currentService.featuredImage.social) } : {}),
      about: { '@type': 'Service', name: currentService.title,
        provider: { '@id': physicianId }, areaServed: areasServed() },
    });

    if (currentService.faqs && currentService.faqs.length > 0) {
      faqEntity = cleanSchemaValue({
        '@type': 'FAQPage',
        mainEntity: currentService.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }
  }

  // 4b. Dr Noori's main urology page (the urology department overview): the page as his urology service.
  if (!procedureEntity && normalizedPath === careDepartmentPath('urology')) {
    procedureEntity = cleanSchemaValue({
      '@type': 'MedicalWebPage', '@id': `${getFullUrl(normalizedPath)}#webpage`, url: getFullUrl(normalizedPath),
      name: `Urologist in Purnia: ${DOCTOR_NAME}`, specialty: 'https://schema.org/Urologic',
      about: { '@type': 'Service', name: 'Urology consultation and treatment', provider: [{ '@id': physicianId }, { '@id': hospitalId }], areaServed: areasServed() },
      mainEntity: { '@id': physicianId },
    });
  }

  // 5. BreadcrumbList for every page except home ('/')
  let breadcrumbEntity: any = undefined;
  if (normalizedPath !== '/') {
    if (normalizedPath === '/doctors/dr-md-taquedis-noori') {
      breadcrumbEntity = cleanSchemaValue({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Our Doctors',
            item: `${SITE_URL}/doctors`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: DOCTOR_NAME,
            item: `${SITE_URL}/doctors/dr-md-taquedis-noori`,
          },
        ],
      });
    } else if (currentService) {
      breadcrumbEntity = cleanSchemaValue({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Urology Services',
            item: getFullUrl(careDepartmentPath("urology")),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: currentService.title,
            item: getFullUrl(normalizedPath),
          },
        ],
      });
    } else {
      const department = CARE_DEPARTMENTS.find((item) => careDepartmentPath(item.id) === normalizedPath);
      const pageTitle = BREADCRUMB_LABELS[normalizedPath] || department?.label || 'Page';
      breadcrumbEntity = cleanSchemaValue({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: pageTitle,
            item: getFullUrl(normalizedPath),
          },
        ],
      });
    }
  }

  // Doctor profile: tell search engines the page is about this Physician and his photo.
  const profilePageEntity = normalizedPath === '/doctors/dr-md-taquedis-noori'
    ? cleanSchemaValue({
      '@type': 'ProfilePage',
      '@id': `${getFullUrl(normalizedPath)}#webpage`,
      url: getFullUrl(normalizedPath),
      name: `${DOCTOR_PROFILE.name}, Urologist in Purnia`,
      mainEntity: { '@id': physicianId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: getFullUrl(DOCTOR_PORTRAIT_IMAGE.src),
        width: DOCTOR_PORTRAIT_IMAGE.width,
        height: DOCTOR_PORTRAIT_IMAGE.height,
        caption: DOCTOR_PORTRAIT_ALT,
      },
    })
    : undefined;

  const graph = [
    // The ad page is about the hospital's department, so it does not describe the doctor.
    ...(normalizedPath === UROLOGY_AD_PATH ? [] : [physicianEntity]),
    ...(profilePageEntity ? [profilePageEntity] : []),
    hospitalEntity,
    ...(procedureEntity ? [procedureEntity] : []),
    ...(faqEntity ? [faqEntity] : []),
    ...(breadcrumbEntity ? [breadcrumbEntity] : []),
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
