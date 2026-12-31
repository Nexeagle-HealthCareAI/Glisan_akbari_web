import { PUBLISHED_BLOG_POSTS, blogPath } from './blogs';

export type Language = 'en' | 'hi' | 'bn';

/** Hindi pages by the English page they translate. Their text is in content/hi; titles and descriptions for Google are here. */
export const HINDI_PAGES: { en: string; path: string; title: string; description: string }[] = [
  {
    en: '/', path: '/hi',
    title: 'पूर्णिया में सुपर स्पेशियलिटी हॉस्पिटल | ग्लिसन अकबरी',
    description: 'ग्लिसन अकबरी सुपर स्पेशियलिटी हॉस्पिटल, लाइन बाज़ार, पूर्णिया। पथरी, पेशाब, प्रोस्टेट और दूसरी तकलीफ़ों के लिए डॉक्टर, पता और फ़ोन नंबर।',
  },
  {
    en: '/doctors/dr-md-taquedis-noori', path: '/hi/doctors/dr-md-taquedis-noori',
    title: 'डॉ. मो. तक़दीस नूरी, MCh यूरोलॉजिस्ट, पूर्णिया',
    description: 'डॉ. मो. तक़दीस नूरी, MBBS, MS, MCh (यूरोलॉजी), ग्लिसन अकबरी हॉस्पिटल, लाइन बाज़ार, पूर्णिया: पढ़ाई, भाषाएँ, OPD का समय और मिलने का तरीक़ा।',
  },
  {
    en: '/services/kidney-stone-treatment-in-purnia', path: '/hi/services/kidney-stone-treatment-in-purnia',
    title: 'पूर्णिया में पथरी का डॉक्टर और इलाज | ग्लिसन अकबरी',
    description: 'पूर्णिया में पथरी का डॉक्टर ढूँढ रहे हैं? जानिए किडनी की पथरी में किसे दिखाएँ, कौन सी जाँच होती है, और दवा, RIRS या PCNL में से क्या कब होता है।',
  },
  {
    en: '/services/urologist-in-purnia', path: '/hi/services/urologist-in-purnia',
    title: 'पूर्णिया में यूरोलॉजिस्ट: पथरी, पेशाब और प्रोस्टेट',
    description: 'पूर्णिया में यूरोलॉजिस्ट डॉ. मो. तक़दीस नूरी, लाइन बाज़ार। पथरी, प्रोस्टेट और पेशाब की तकलीफ़ में कब दिखाएँ और क्या साथ लाएँ। OPD सुबह 10 से शाम 4 बजे।',
  },
  {
    en: '/contact', path: '/hi/contact',
    title: 'पता, फ़ोन और रास्ता | ग्लिसन अकबरी हॉस्पिटल, पूर्णिया',
    description: 'ग्लिसन अकबरी हॉस्पिटल, धर्मशाला रोड, लाइन बाज़ार, पूर्णिया 854301। कॉल या WhatsApp 9234606330। OPD का समय और Google Maps पर रास्ता।',
  },
];

const clean = (path: string) => path.replace(/\/+$/, '') || '/';

/** Exact Hindi pages only: an unknown /hi/... address gets the normal "page not found". */
export function isHindiPage(path: string) {
  return HINDI_PAGES.some((page) => page.path === clean(path));
}

export function pageLanguage(path: string): Language {
  if (isHindiPage(path)) return 'hi';
  return PUBLISHED_BLOG_POSTS.find((post) => blogPath(post.slug) === clean(path))?.language ?? 'en';
}

/** The same page in each language it exists in, itself included. Undefined when there is only one version. */
export function translationsOf(path: string): Partial<Record<Language, string>> | undefined {
  const route = clean(path);
  const page = HINDI_PAGES.find((item) => item.en === route || item.path === route);
  if (page) return { en: page.en, hi: page.path };

  const post = PUBLISHED_BLOG_POSTS.find((item) => blogPath(item.slug) === route);
  const original = post && PUBLISHED_BLOG_POSTS.find((item) => !item.language && item.slug === (post.translationOf ?? post.slug));
  if (!original) return undefined;
  const found: Partial<Record<Language, string>> = { en: blogPath(original.slug) };
  for (const item of PUBLISHED_BLOG_POSTS) {
    if (item.language && item.translationOf === original.slug) found[item.language] ??= blogPath(item.slug);
  }
  // A second translation in the same language is not part of the pair.
  return Object.keys(found).length > 1 && Object.values(found).includes(route) ? found : undefined;
}

/** hreflang values for a page's <head>: every version, plus English for everyone else. */
export function hreflangLinks(path: string): { lang: string; path: string }[] {
  const versions = translationsOf(path);
  if (!versions) return [];
  return [
    ...Object.entries(versions).map(([lang, to]) => ({ lang, path: to })),
    { lang: 'x-default', path: versions.en! },
  ];
}
