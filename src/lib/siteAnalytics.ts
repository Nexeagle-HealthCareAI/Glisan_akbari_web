import { HOSPITAL_PROFILE } from '../data/config';
import { ROUTES_SEO } from '../data/seo';

type ContactClick = {
  event: 'phone_click' | 'directions_click';
  cta_location: 'header' | 'footer' | 'mobile_bar' | 'homepage_hero' | 'homepage_visit' | 'page_content';
};

type RouteView = {
  event: 'site_route_view';
  route_location: string;
  route_referrer: string;
  route_title: string;
};

function analyticsDataLayer() {
  const browser = window as Window & { dataLayer?: unknown[] };
  return browser.dataLayer ??= [];
}

function publicRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path !== '/preview' && path !== '/404' && Object.hasOwn(ROUTES_SEO, path)) {
    return ROUTES_SEO[path];
  }
}

function recordContactClick(click: MouseEvent) {
  const link = click.target instanceof Element ? click.target.closest<HTMLAnchorElement>('a[href]') : null;
  if (!link || !publicRoute(window.location.pathname)) return;

  const event = link.protocol === 'tel:'
    ? 'phone_click'
    : link.href === HOSPITAL_PROFILE.googleMapsUrl ? 'directions_click' : undefined;
  if (!event) return;

  const section = link.closest<HTMLElement>('[data-contact-location]')?.dataset.contactLocation;
  const ctaLocation = section === 'header' || section === 'footer' || section === 'mobile_bar'
    || section === 'homepage_hero' || section === 'homepage_visit' ? section : 'page_content';
  const payload: ContactClick = { event, cta_location: ctaLocation };
  const dataLayer = analyticsDataLayer();
  dataLayer.push(payload);
  dataLayer.push({ cta_location: null });
}

export function startSiteContactTracking() {
  document.addEventListener('click', recordContactClick, { capture: true });
}

export function recordSiteRouteView(previousPath: string, nextPath: string) {
  const previous = publicRoute(previousPath);
  const next = publicRoute(nextPath);
  if (!next || previous?.path === next.path) return;

  const origin = window.location.origin;
  const payload: RouteView = {
    event: 'site_route_view',
    route_location: origin + next.path,
    route_referrer: previous ? origin + previous.path : '',
    route_title: next.title,
  };
  analyticsDataLayer().push(payload);
}
