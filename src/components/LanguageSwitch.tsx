import { useLocation } from 'react-router-dom';
import { pageLanguage, translationsOf } from '../data/languages';

/**
 * English | हिंदी. Opens the same page in the other language, or that language's home page when there is no translation yet.
 * Plain links on purpose: each language's text is a separate download, and the visitor always chooses (never by location).
 */
export function LanguageSwitch() {
  const { pathname } = useLocation();
  const current = pageLanguage(pathname);
  const versions = translationsOf(pathname);
  const options = [
    { lang: 'en', label: 'English', href: versions?.en ?? '/' },
    { lang: 'hi', label: 'हिंदी', href: versions?.hi ?? '/hi' },
  ];
  return (
    <nav className="site-language" aria-label="Language / भाषा">
      {options.map(({ lang, label, href }) => lang === current
        ? <span key={lang} lang={lang} aria-current="true">{label}</span>
        : <a key={lang} lang={lang} hrefLang={lang} href={href}>{label}</a>)}
    </nav>
  );
}
