import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileCode2 } from 'lucide-react';
import { PageHero } from '../components/SiteDesign';
import { CARE_DEPARTMENTS, careDepartmentPath } from '../data/careDepartments';
import { UROLOGY_SERVICES } from '../data/config';
import { ADDITIONAL_CARE_TOPICS, additionalTopicPath } from '../data/additionalCareTopics';
import { PUBLISHED_BLOG_POSTS, blogPath } from '../data/blogs';
import { NEUROLOGY_TOPICS, neurologyTopicPath } from '../data/neurology';
import { LOCATION_CONTENT } from '../data/content';
import { HINDI_PAGES, isHindiPage } from '../data/languages';

const groups = [
  { title: 'Plan your visit', links: [
    { to: '/', label: 'Home' }, { to: '/explore-care', label: 'Explore care & hospital stays' },
    { to: '/doctors', label: 'Our doctors' }, { to: '/doctors/dr-md-taquedis-noori', label: 'Dr. Md Taquedis Noori' },
    { to: '/contact', label: 'Contact & directions' }, { to: '/faqs', label: 'Frequently asked questions' },
  ] },
  ...CARE_DEPARTMENTS.map((department) => ({ title: department.label, links: [
    { to: careDepartmentPath(department.id), label: department.label + ' overview' },
    ...(department.id === 'urology' ? UROLOGY_SERVICES.map((service) => ({ to: '/services/' + service.slug, label: service.title })) : []),
    ...(department.id === 'neurology' ? NEUROLOGY_TOPICS.map((topic) => ({ to: neurologyTopicPath(topic), label: topic.title })) : []),
    ...ADDITIONAL_CARE_TOPICS.filter(topic => topic.departmentId === department.id).map(topic => ({to: additionalTopicPath(topic), label: topic.title})),
  ] })),
  ...(LOCATION_CONTENT.length > 0 ? [{ title: 'Areas we serve', links: [
    { to: '/areas', label: 'All areas we serve' },
    ...LOCATION_CONTENT.map((area) => ({ to: '/areas/' + area.slug, label: 'Urologist for patients from ' + area.town })),
  ] }] : []),
  { title: 'Health journal', links: [{ to: '/blogs', label: 'Health blog' }, ...PUBLISHED_BLOG_POSTS.map((post) => ({ to: blogPath(post.slug), label: post.title }))] },
  { title: 'हिंदी पेज', links: HINDI_PAGES.map((page) => ({ to: page.path, label: page.title })) },
  { title: 'Website information', links: [
    { to: '/privacy-policy', label: 'Privacy policy' }, { to: '/terms', label: 'Terms & conditions' }, { to: '/sitemap', label: 'HTML sitemap' },
  ] },
];

export function SitemapPage() {
  const xmlSitemap = typeof window !== 'undefined' && window.location.protocol === 'file:' ? './dist/sitemap.xml' : '/sitemap.xml';
  return <>
    <PageHero label="Sitemap" title="Find your way." accent="Every page, in one place."
      description="Browse our departments, urology services, doctors and practical information for your visit."
      action="faq" message="Choose the page you need.">
      <a href={xmlSitemap} className="mm-text-link"><FileCode2 size={17} /> View XML sitemap</a>
    </PageHero>
    <div className="site-sitemap-grid mm-wrap">{groups.map((group) => <section key={group.title}>
      <h2>{group.title}</h2>
      <ul>{group.links.map(({ to, label }) => <li key={to}><Link to={to} reloadDocument={isHindiPage(to)}>{label}<ArrowUpRight size={15} aria-hidden="true" /></Link></li>)}</ul>
    </section>)}</div>
  </>;
}
