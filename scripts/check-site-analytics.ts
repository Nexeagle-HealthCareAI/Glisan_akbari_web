import assert from 'node:assert/strict';
import { HOSPITAL_PROFILE } from '../src/data/config';
import { getRouteRedirect } from '../src/data/routes';
import { recordSiteRouteView, startSiteContactTracking } from '../src/lib/siteAnalytics';

class LinkTarget {
  constructor(readonly link: { protocol: string; href: string; closest: () => unknown }) {}
  closest(selector: string) {
    assert.equal(selector, 'a[href]');
    return this.link;
  }
}

const origin = 'https://glisanhospitalpurnia.in';
const dataLayer: Array<Record<string, unknown>> = [{ event: 'gtm.js' }];
const location = { origin, pathname: '/' };
const handlers = new Set<(event: { target: LinkTarget }) => void>();
Object.assign(globalThis, {
  Element: LinkTarget,
  window: { location, dataLayer },
  document: {
    addEventListener(event: string, handler: (event: { target: LinkTarget }) => void, options: { capture: boolean }) {
      assert.equal(event, 'click');
      assert.equal(options.capture, true);
      handlers.add(handler);
    },
  },
});

startSiteContactTracking();
const pressLink = (href: string, section?: string) => {
  const { protocol } = new URL(href);
  const target = new LinkTarget({ protocol, href, closest: () => ({ dataset: { contactLocation: section } }) });
  for (const handle of handlers) handle({ target });
};

pressLink('tel:+910000000000', 'mobile_bar');
pressLink(HOSPITAL_PROFILE.googleMapsUrl, 'footer');
pressLink(HOSPITAL_PROFILE.googleMapsUrl, 'unrecognised_location');
pressLink('https://wa.me/910000000000?text=synthetic-test');
pressLink('https://www.google.com/maps/search/?api=1&query=synthetic-test');
pressLink('https://example.test/');

location.pathname = '/preview';
pressLink('tel:+910000000000');
assert.deepEqual(dataLayer.splice(0), [
  { event: 'gtm.js' },
  { event: 'phone_click', cta_location: 'mobile_bar' }, { cta_location: null },
  { event: 'directions_click', cta_location: 'footer' }, { cta_location: null },
  { event: 'directions_click', cta_location: 'page_content' }, { cta_location: null },
]);

recordSiteRouteView('/', '/');
recordSiteRouteView('/doctors', '/doctors/');
recordSiteRouteView('/', '/preview');
recordSiteRouteView('/', '/services/private-input-placeholder');
recordSiteRouteView('/', '/doctors');
recordSiteRouteView('/doctors', '/');
recordSiteRouteView('/', '/doctors');
assert.deepEqual(dataLayer.map(hit => [hit.event, hit.route_location, hit.route_referrer]), [
  ['site_route_view', origin + '/doctors', origin + '/'],
  ['site_route_view', origin + '/', origin + '/doctors'],
  ['site_route_view', origin + '/doctors', origin + '/'],
]);
assert.ok(dataLayer.every(hit => typeof hit.route_title === 'string' && hit.route_title.length > 0));

const campaign = '?utm_source=tracking_qa&utm_medium=qa&utm_campaign=verification_20261201&utm_content=preview';
assert.equal(getRouteRedirect('/hospital', campaign), '/contact' + campaign);
assert.equal(getRouteRedirect('/services', '?department=neurology&' + campaign.slice(1)), '/services/neurology' + campaign);
console.log('Passed: one event per phone and directions tap, privacy exclusions, route deduplication, Back/Forward and UTM redirects.');
