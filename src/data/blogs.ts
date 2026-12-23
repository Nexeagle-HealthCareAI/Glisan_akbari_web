import { CARE_DEPARTMENTS } from './careDepartments';
import { BLOG_CONTENT, type BlogContent } from './content';

export type BlogPost = BlogContent;

export const BLOG_CATEGORIES = CARE_DEPARTMENTS.map(({ id, label }) => ({
  id,
  label: id === 'ent' ? 'ENT' : label,
}));

/** Dr Noori however his name is written ("Dr Md…", "Dr. Md…", with or without his degrees): the CRM uses his login's name. */
export function isDrNoori(name: string) {
  return name.replace(/\./g, '').toLowerCase().startsWith('dr md taquedis noori');
}

/** The reviewer to name on an article: only a doctor. The CRM records whoever pressed Approve, who may not be one. */
export function medicalReviewer(post: BlogPost) {
  return post.reviewedBy && /^dr\.?\s/i.test(post.reviewedBy) ? post.reviewedBy : undefined;
}

// Articles live in content/blog.json (written by the CRM's Website page, or by hand).
// Drafts have no public page or sitemap entry. See BLOG_PUBLISHING.md.
export const BLOG_POSTS: BlogPost[] = BLOG_CONTENT;

export const PUBLISHED_BLOG_POSTS = BLOG_POSTS
  .filter((post) => post.status === 'published')
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

// Keep future published article images from silently losing their descriptions.
PUBLISHED_BLOG_POSTS.forEach((post) => {
  if (post.image && !post.image.alt?.trim()) {
    throw new Error(`Blog image for "${post.slug}" needs descriptive alt text before publication.`);
  }
});

export const BLOG_TOPICS = [
  { departmentId: 'urology', title: 'Understanding kidney & urinary health', description: 'Simple guides to urology topics and questions for your next consultation.' },
  { departmentId: 'ent', title: 'Ear, nose & throat care, explained', description: 'Upcoming articles about hearing, sinus and throat concerns.' },
  { departmentId: 'general-medicine', title: 'A clearer guide to everyday health', description: 'Upcoming articles about general health, checkups and ongoing care.' },
  { departmentId: 'anesthesiology', title: 'Before your procedure: questions to ask', description: 'Upcoming guides to anaesthesia consultations and preparing for your visit.' },
  { departmentId: 'neurology', title: 'Understanding brain & nerve health', description: 'Upcoming articles to help you prepare questions for your neurologist.' },
];

export function blogPath(slug: string) {
  return `/blogs/${slug}`;
}

export function blogCategoryLabel(departmentId: string) {
  return BLOG_CATEGORIES.find((category) => category.id === departmentId)?.label || 'Health';
}

const BLOG_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Article text split into plain text and links written as [words](/path) or [words](https://…). */
export function blogTextParts(value: string): ({ text: string } | { text: string; href: string })[] {
  const parts: ({ text: string } | { text: string; href: string })[] = [];
  let last = 0;
  for (const match of value.matchAll(BLOG_LINK)) {
    if (match.index! > last) parts.push({ text: value.slice(last, match.index) });
    parts.push({ text: match[1], href: match[2] });
    last = match.index! + match[0].length;
  }
  if (last < value.length) parts.push({ text: value.slice(last) });
  return parts;
}

/** Article text without link markup, for schema and word counts. */
export function blogPlainText(value: string) {
  return value.replace(BLOG_LINK, '$1');
}

/** The id a section heading gets, for the table of contents. */
export function blogSectionId(heading: string) {
  // Keep letters of every script, so Hindi headings get their own link instead of all sharing one.
  return heading.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
}

/** Every site path an article links to, in its text and its related links. */
export function blogLinkedPaths(post: BlogPost) {
  const texts = [...(post.intro || []), ...post.sections.flatMap((s) => [...s.paragraphs, ...(s.points || []), ...(s.closing || [])]), ...(post.faqs || []).map((f) => f.answer)];
  const inText = texts.flatMap((t) => [...t.matchAll(BLOG_LINK)].map((m) => m[2]));
  return new Set([...inText, ...(post.related || []).map((r) => r.href)].filter((href) => href.startsWith('/')).map((href) => href.split('#')[0]));
}

/** Published articles that link to a page, so the page can link back to them. */
export function blogPostsLinkingTo(path: string) {
  return PUBLISHED_BLOG_POSTS.filter((post) => blogLinkedPaths(post).has(path));
}

export function blogReadingMinutes(post: BlogPost) {
  const words = [...(post.intro || []), ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.points || []), ...(section.closing || [])]), ...(post.faqs || []).flatMap((f) => [f.question, f.answer])].map(blogPlainText).join(' ').split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function blogDate(date: string) {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(date + 'T00:00:00Z'));
}
