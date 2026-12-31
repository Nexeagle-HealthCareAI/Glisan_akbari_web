import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { isHindiPage } from '../data/languages';

const SEEN_KEY = 'site_tracking_notice_seen';

/** Small notice about website statistics and advert cookies. Closing it hides it on later visits too. */
export function TrackingNotice() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Decided after load, so the prerendered page never flashes it for people who closed it before.
    const t = setTimeout(() => {
      let seen = false;
      try { seen = localStorage.getItem(SEEN_KEY) === '1'; } catch { /* storage blocked: show it */ }
      setOpen(!seen);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  if (!open || pathname.startsWith('/preview')) return null;

  const close = () => {
    try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked: hide for this visit */ }
    setOpen(false);
  };

  return (
    <aside className="site-tracking-notice" aria-label="Cookies on this website">
      {isHindiPage(pathname) ? <p>
        इस वेबसाइट पर Google, Microsoft और Meta की कुकीज़ हैं। इनसे हमें पता चलता है कि कितने लोग आए और किस विज्ञापन से आए।
        हम उन्हें आपका नाम, फ़ोन नंबर या बीमारी की जानकारी कभी नहीं भेजते। <Link to="/privacy-policy#analytics">Privacy notice (English में)</Link>
      </p> : <p>
        We use cookies from Google, Microsoft and Meta to count visits and to see which adverts help people reach us.
        We never send them your name, phone number or health details. <Link to="/privacy-policy#analytics">Privacy notice</Link>
      </p>}
      <button type="button" onClick={close}>OK</button>
    </aside>
  );
}
