import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_TOPICS, PUBLISHED_BLOG_POSTS, blogCategoryLabel, blogDate, blogReadingMinutes, blogSectionId, blogTextParts, isDrNoori, medicalReviewer, type BlogPost } from '../data/blogs';
import { careDepartmentPath } from '../data/careDepartments';
import { BlogCard, BlogTopicCard } from '../components/BlogSection';
import { NotFoundPage } from './NotFoundPage';
import { MemoCharacter } from '../components/MemoCharacter';
import { BookLink } from '../components/SiteDesign';
import { MEDICAL_DISCLAIMER } from '../data/config';
import { DOCTOR_PORTRAIT_IMAGE } from '../data/pageImages';
import { ResponsiveCareImage } from '../components/ResponsiveCareImage';
import './Blogs.css';

export function BlogsPage() {
  const [category, setCategory] = useState('all');
  const posts = PUBLISHED_BLOG_POSTS.filter((post) => category === 'all' || post.departmentId === category);
  const topics = BLOG_TOPICS.filter((topic) => category === 'all' || topic.departmentId === category);
  return (
    <div className="site-blogs-page">
      <section className="site-blog-hero mm-wrap" aria-labelledby="blog-title">
        <nav className="site-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Blogs</span></nav>
        <div className="site-blog-hero-inner">
          <div><p className="mm-kicker">THE HEALTH JOURNAL</p><h1 id="blog-title">A little knowledge.{' '}<br /><em>A clearer next step.</em></h1><p className="site-lead">Explore articles about our departments, services and everyday health, written to help you ask better questions about your care.</p></div>
          <div className="site-blog-hero-note site-blog-memo-note"><MemoCharacter pose="thinking" /><span>READ. UNDERSTAND. ASK.</span><p>Good questions make<br />a better conversation.</p></div>
        </div>
      </section>
      <section className="site-blog-library mm-wrap" aria-labelledby="blog-library-title">
        <h2 id="blog-library-title">Explore the journal</h2>
        <div className="site-blog-filters" role="group" aria-label="Filter blogs by department">
          {[{ id: 'all', label: 'All topics' }, ...BLOG_CATEGORIES].map((item) => <button key={item.id} type="button" aria-pressed={category === item.id} aria-controls="blog-results" onClick={() => setCategory(item.id)}>{item.label}</button>)}
        </div>
        <div id="blog-results" aria-live="polite" aria-atomic="true">
          <p className="site-blog-result-note">{posts.length > 0 ? `${posts.length} ${posts.length === 1 ? 'article' : 'articles'}` : 'Our first articles are coming soon. Explore the topics below.'}</p>
          <div className="site-blog-grid">{posts.length > 0 ? posts.map((post) => <BlogCard key={post.slug} post={post} />) : topics.map((topic) => <BlogTopicCard key={topic.departmentId} topic={topic} />)}</div>
        </div>
      </section>
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const post = PUBLISHED_BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) return <NotFoundPage />;
  return <BlogArticle post={post} />;
}

/** Article text with its [words](/path) links: site pages open in the app, other sites in a new tab. */
function BlogText({ value }: { value: string }) {
  return <>{blogTextParts(value).map((part, i) => !('href' in part) ? <React.Fragment key={i}>{part.text}</React.Fragment>
    : part.href.startsWith('/') ? <Link key={i} to={part.href}>{part.text}</Link>
    : <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>)}</>;
}

/** One article, as the website shows it. Also used by the CRM's preview. */
export function BlogArticle({ post }: { post: BlogPost }) {
  const reviewer = medicalReviewer(post);
  const faqHeading = post.language === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently asked questions';
  const contents = [...post.sections.map((section) => ({ id: blogSectionId(section.heading), heading: section.heading })), ...(post.faqs?.length ? [{ id: 'faqs', heading: faqHeading }] : [])];
  return (
    <article className="site-blog-article mm-wrap" lang={post.language ?? undefined}>
      <nav className="site-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/blogs">Blogs</Link><span aria-hidden="true">/</span><span aria-current="page">Article</span></nav>
      <header>
        <p className="mm-kicker">{blogCategoryLabel(post.departmentId).toUpperCase()}</p>
        <h1>{post.title}</h1><p className="site-lead">{post.excerpt}</p>
        <div className="site-blog-meta"><span>By {post.author}</span><time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time><span>{blogReadingMinutes(post)} min read</span></div>
        {reviewer && (isDrNoori(reviewer)
          ? <div className="site-blog-reviewer site-blog-reviewer-doctor">
              <span className="site-blog-reviewer-photo"><ResponsiveCareImage image={{ ...DOCTOR_PORTRAIT_IMAGE, alt: 'Dr. Md Taquedis Noori, Urologist, Glisan Akbari Hospital, Purnia, medical reviewer' }} eager sizes="48px" /></span>
              <p>Medically reviewed by <Link to="/doctors/dr-md-taquedis-noori">{reviewer}</Link>{post.reviewedOn && <> on <time dateTime={post.reviewedOn}>{blogDate(post.reviewedOn)}</time></>}</p>
            </div>
          : <p className="site-blog-reviewer">Medically reviewed by {reviewer}{post.reviewedOn && <> on <time dateTime={post.reviewedOn}>{blogDate(post.reviewedOn)}</time></>}</p>)}
        {post.translationOf && <p className="site-blog-reviewer" lang="en"><Link to={`/blogs/${post.translationOf}`}>Read this in English</Link></p>}
        {post.image && <img className="site-blog-article-cover" src={post.image.src} alt={post.image.alt} width="1080" height="720" />}
      </header>
      {contents.length >= 3 && <nav className="site-blog-toc" aria-labelledby="blog-toc-title"><h2 id="blog-toc-title">{post.language === 'hi' ? 'इस लेख में' : 'In this article'}</h2><ol>{contents.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.heading}</a></li>)}</ol></nav>}
      <div className="site-blog-body">
        {post.intro?.map((paragraph, i) => <p key={i} className="site-blog-intro-text"><BlogText value={paragraph} /></p>)}
        {post.sections.map((section, index) => <section key={index} id={blogSectionId(section.heading)}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, i) => <p key={i}><BlogText value={paragraph} /></p>)}{section.points && <ul>{section.points.map((point, i) => <li key={i}><BlogText value={point} /></li>)}</ul>}{section.closing?.map((paragraph, i) => <p key={i}><BlogText value={paragraph} /></p>)}</section>)}
        <aside className="site-blog-cta" aria-labelledby="blog-cta-title" lang="en"><h2 id="blog-cta-title">Questions about your own symptoms?</h2><p>Send your reports on WhatsApp or book a consultation with our {blogCategoryLabel(post.departmentId).toLowerCase()} team.</p><BookLink ctaLocation="blog_article" label="Book a consultation" /></aside>
        {post.faqs && post.faqs.length > 0 && <section id="faqs" className="site-blog-faqs"><h2>{faqHeading}</h2>{post.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p><BlogText value={faq.answer} /></p></div>)}</section>}
        {post.related && post.related.length > 0 && <section lang="en"><h2>Related reading</h2><ul>{post.related.map((r) => <li key={r.href}><Link to={r.href}>{r.label}</Link></li>)}</ul></section>}
        {post.references && post.references.length > 0 && <section><h2>Sources & further reading</h2><ul>{post.references.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></section>}
        <p className="site-blog-disclaimer" lang="en">{MEDICAL_DISCLAIMER}</p>
      </div>
      <div className="site-blog-article-footer"><Link to="/blogs" className="mm-text-link"><ArrowLeft size={17} /> All articles</Link><Link to={careDepartmentPath(post.departmentId)} className="mm-text-link">Explore {blogCategoryLabel(post.departmentId)} <ArrowUpRight size={17} /></Link></div>
    </article>
  );
}
